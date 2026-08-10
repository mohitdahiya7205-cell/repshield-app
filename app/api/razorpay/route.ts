import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: Request) {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummyKey',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummySecret',
    });

    const { amount = 2500, currency = 'INR' } = await request.json();

    const order = await razorpay.orders.create({
      amount: amount * 100, // in paise
      currency,
      receipt: `receipt_${Date.now()}`,
    });

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}