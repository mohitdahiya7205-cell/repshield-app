import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

const resend = new Resend(process.env.RESEND_API_KEY || '');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, customerName, customerEmail, customerPhone, comment, businessName, rating } = body;

    // SCENARIO 1: POSITIVE REVIEW REDIRECT (4-5 Stars)
    if (action === 'log_positive') {
      const { error } = await supabase.from('feedback').insert([
        {
          customer_name: 'Verified Satisfied Customer',
          customer_email: 'redirected_to_google',
          comment: `Rated ${rating || 5} Stars -> Sent to Google Reviews`,
          status: 'google_redirect',
        },
      ]);

      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Positive redirect tracked' });
    }

    // SCENARIO 2: PRIVATE FEEDBACK INTERCEPT (1-3 Stars)
    const { error: dbError } = await supabase.from('feedback').insert([
      {
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        comment: comment,
        status: 'new',
      },
    ]);

    if (dbError) throw dbError;

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: ['mohitdahiya7205@gmail.com'],
      subject: `⚠️ Urgent Private Feedback Received - ${businessName || 'RepShield'}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>⚠️ New Private Customer Feedback</h2>
          <p><strong>Customer:</strong> ${customerName}</p>
          <p><strong>Email:</strong> ${customerEmail}</p>
          <p><strong>Phone:</strong> ${customerPhone || 'N/A'}</p>
          <p><strong>Feedback:</strong> ${comment}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: 'Feedback stored and email alert sent' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}