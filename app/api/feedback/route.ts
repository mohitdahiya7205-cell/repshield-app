import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { storeSlug, rating, category, message, customerName, customerPhone } = body;

    // 1. Fetch Store Profile
    const store = await prisma.store.findUnique({
      where: { slug: storeSlug },
    });

    if (!store) {
      return NextResponse.json({ success: false, error: 'Store not found' }, { status: 404 });
    }

    // 2. Generate Voucher Details
    const voucherCode = `RECOVER-${Math.floor(1000 + Math.random() * 9000)}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + store.voucherExpiryDays);

    // 3. Save Feedback & Voucher
    // Update this line:
const result = await prisma.$transaction(async (tx: any) => {
      const feedback = await tx.feedback.create({
        data: {
          storeId: store.id,
          rating,
          category: category || 'General Feedback',
          message: message || 'No details provided.',
          customerName,
          customerPhone,
        },
      });

      const voucher = await tx.voucher.create({
        data: {
          code: voucherCode,
          discount: store.voucherDiscount,
          storeId: store.id,
          feedbackId: feedback.id,
          expiresAt,
        },
      });

      return { feedback, voucher };
    });

    return NextResponse.json({
      success: true,
      voucherCode: result.voucher.code,
    });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to log feedback' },
      { status: 500 }
    );
  }
}