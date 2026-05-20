-- ==========================================
-- SENSE Premium: Supabase Database Schema
-- ==========================================

-- 1. Users Table
CREATE TABLE users (
    telegram_id BIGINT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    username VARCHAR(255),
    balance_coins INT DEFAULT 0 CHECK (balance_coins >= 0),
    pro_status_until TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Profiles Table
CREATE TABLE profiles (
    user_id BIGINT PRIMARY KEY REFERENCES users(telegram_id) ON DELETE CASCADE,
    bio TEXT,
    photos TEXT[] DEFAULT '{}',
    message_price INT DEFAULT 100 CHECK (message_price >= 0),
    is_hidden BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Transactions Table (Append-only Log)
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id BIGINT REFERENCES users(telegram_id),
    amount INT NOT NULL, -- positive for deposit, negative for spend
    type VARCHAR(50) NOT NULL, -- 'deposit_stars', 'vip_message_sent', 'vip_message_received', 'unlock_photo'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Swipes Table
CREATE TABLE swipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    swiper_id BIGINT REFERENCES users(telegram_id),
    target_id BIGINT REFERENCES users(telegram_id),
    action VARCHAR(20) NOT NULL, -- 'like' or 'pass'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(swiper_id, target_id)
);

-- 5. Chats & Messages
CREATE TABLE chats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id BIGINT REFERENCES users(telegram_id),
    user2_id BIGINT REFERENCES users(telegram_id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + interval '24 hours'),
    UNIQUE(user1_id, user2_id)
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    sender_id BIGINT REFERENCES users(telegram_id),
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- RLS (Row Level Security) Policies
-- ==========================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE swipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Note: Since the backend (Next.js API routes) uses the Service Role key 
-- to perform actions on behalf of validated Telegram users, 
-- we can bypass RLS for server operations. 
-- If accessing from the frontend directly, specific policies would be needed here.

-- ==========================================
-- Pessimistic Locking RPC for VIP Messages
-- ==========================================
CREATE OR REPLACE FUNCTION send_vip_message(
    p_sender_id BIGINT, 
    p_receiver_id BIGINT, 
    p_price INT
) RETURNS BOOLEAN AS $$
DECLARE
    sender_balance INT;
BEGIN
    -- 1. Lock the sender's row to prevent race conditions
    SELECT balance_coins INTO sender_balance 
    FROM users 
    WHERE telegram_id = p_sender_id 
    FOR UPDATE;

    -- 2. Check balance
    IF sender_balance < p_price THEN
        RETURN FALSE;
    END IF;

    -- 3. Deduct from sender
    UPDATE users 
    SET balance_coins = balance_coins - p_price 
    WHERE telegram_id = p_sender_id;

    -- 4. Add to receiver (50% commission)
    UPDATE users 
    SET balance_coins = balance_coins + (p_price / 2) 
    WHERE telegram_id = p_receiver_id;

    -- 5. Log transactions
    INSERT INTO transactions (user_id, amount, type) 
    VALUES (p_sender_id, -p_price, 'vip_message_sent');

    INSERT INTO transactions (user_id, amount, type) 
    VALUES (p_receiver_id, p_price / 2, 'vip_message_received');

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
