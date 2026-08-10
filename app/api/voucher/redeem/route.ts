import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { voucherCode, billAmount } = await request.json();

    if (!voucherCode || !billAmount) {
      return NextResponse.json(
        { success: false, message: 'Voucher code and bill amount are required.' },
        { status: 400 }
      );
    }

    const cleanCode = voucherCode.trim().toUpperCase();

    // 1. Fetch Voucher from DB
    const voucher = await prisma.voucher.findUnique({
      where: { code: cleanCode },
    });

    if (!voucher) {
      return NextResponse.json(
        { success: false, message: 'Voucher code not found.' },
        { status: 404 }
      );
    }

    if (voucher.isRedeemed) {
      return NextResponse.json(
        { success: false, message: 'This voucher has already been redeemed!' },
        { status: 400 }
      );
    }

    if (new Date() > voucher.expiresAt) {
      return NextResponse.json(
        { success: false, message: 'This voucher has expired.' },
        { status: 400 }
      );
    }

    // 2. Mark Voucher as Redeemed
    const updatedVoucher = await prisma.voucher.update({
      where: { id: voucher.id },
      data: {
        isRedeemed: true,
        redeemedAmount: parseFloat(billAmount),
        redeemedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: `Voucher ${cleanCode} redeemed successfully!`,
      recoveredAmount: updatedVoucher.redeemedAmount,
    });
  } catch (error) {
    console.error('Voucher Redemption Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to process redemption.' },
      { status: 500 }
    );
  }
}