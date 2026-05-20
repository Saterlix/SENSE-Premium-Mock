import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Telegram Bot Webhook endpoint for Stars Checkout
export async function POST(req: Request) {
  try {
    const update = await req.json();

    // 1. Handle PreCheckoutQuery
    // Telegram sends this to check if the goods are still available
    if (update.pre_checkout_query) {
      // In a real app, you might verify the payload payload string (e.g. "deposit_500")
      // For now, we always answer OK.
      const response = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerPreCheckoutQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pre_checkout_query_id: update.pre_checkout_query.id,
          ok: true,
        }),
      });

      return NextResponse.json({ ok: true });
    }

    // 2. Handle Successful Payment
    if (update.message && update.message.successful_payment) {
      const payment = update.message.successful_payment;
      const telegramId = update.message.from.id;
      
      // Parse payload to get amount or package details
      // Let's assume payload is "deposit_500" where 500 is the amount of Stars
      const payload = payment.invoice_payload;
      const amount = parseInt(payload.replace('deposit_', '')) || payment.total_amount;

      // Ensure transaction is logged and balance updated
      // We'll use a transaction via Supabase (since we don't have a specific RPC for deposit, 
      // we'll do it sequentially, or ideally add a `deposit_stars` RPC).
      
      // Let's create an RPC or do it carefully:
      // In production, an RPC function should be used to guarantee atomicity.
      
      // Get current balance
      const { data: user, error: fetchError } = await supabaseAdmin
        .from('users')
        .select('balance_coins')
        .eq('telegram_id', telegramId)
        .single();

      if (!user) {
         // Create user if doesn't exist
         await supabaseAdmin.from('users').insert([{ 
           telegram_id: telegramId, 
           first_name: update.message.from.first_name,
           username: update.message.from.username,
           balance_coins: amount
         }]);
      } else {
         // Update balance
         await supabaseAdmin
           .from('users')
           .update({ balance_coins: user.balance_coins + amount })
           .eq('telegram_id', telegramId);
      }

      // Record transaction
      await supabaseAdmin.from('transactions').insert([{
        user_id: telegramId,
        amount: amount,
        type: 'deposit_stars'
      }]);

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error('Telegram Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
