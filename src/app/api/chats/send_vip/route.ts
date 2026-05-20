import { NextResponse } from 'next/server';
import { extractTelegramUser } from '@/lib/telegram-auth';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const initData = authHeader.split('Bearer ')[1];
    const user = extractTelegramUser(initData);

    if (!user) {
      return NextResponse.json({ error: 'Invalid Telegram Signature' }, { status: 403 });
    }

    const { targetUserId, messageContent, price } = await req.json();

    if (!targetUserId || !messageContent || !price) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    // 1. Call the Postgres RPC function for pessimistic locking & transaction
    const { data: success, error: rpcError } = await supabaseAdmin.rpc('send_vip_message', {
      p_sender_id: user.id,
      p_receiver_id: targetUserId,
      p_price: price
    });

    if (rpcError || !success) {
      return NextResponse.json({ error: 'Insufficient balance or transaction failed' }, { status: 400 });
    }

    // 2. Create the Chat if it doesn't exist
    // Check if chat exists
    const { data: existingChats } = await supabaseAdmin
      .from('chats')
      .select('id')
      .or(`and(user1_id.eq.${user.id},user2_id.eq.${targetUserId}),and(user1_id.eq.${targetUserId},user2_id.eq.${user.id})`)
      .single();

    let chatId = existingChats?.id;

    if (!chatId) {
      const { data: newChat, error: chatError } = await supabaseAdmin
        .from('chats')
        .insert([{ user1_id: user.id, user2_id: targetUserId }])
        .select('id')
        .single();

      if (chatError) throw chatError;
      chatId = newChat.id;
    }

    // 3. Send the message
    const { data: message, error: messageError } = await supabaseAdmin
      .from('messages')
      .insert([{ chat_id: chatId, sender_id: user.id, content: messageContent }])
      .select()
      .single();

    if (messageError) throw messageError;

    return NextResponse.json({ success: true, message });
  } catch (error: any) {
    console.error('Send VIP Message Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
