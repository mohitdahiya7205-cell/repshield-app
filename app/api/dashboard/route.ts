import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // 1. Verify user session
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    // 2. Fetch ONLY the logged-in user's store
    const store = await prisma.store.findFirst({
      where: { userId },
      include: {
        feedbacks: { orderBy: { createdAt: 'desc' } },
        vouchers: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!store) {
      return NextResponse.json({
        success: true,
        store: null,
        stats: { totalComplaints: 0, activeVouchers: 0, totalRecoveredRevenue: 0 },
        feedbacks: [],
        vouchers: [],
      });
    }

    const totalComplaints = store.feedbacks.length;
    const activeVouchers = store.vouchers.filter((v: any) => !v.isRedeemed).length;
    const totalRecoveredRevenue = store.vouchers
      .filter((v: any) => v.isRedeemed)
      .reduce((sum: number, v: any) => sum + (v.redeemedAmount || 0), 0);

    return NextResponse.json({
      success: true,
      store: {
        id: store.id,
        name: store.name,
        slug: store.slug,
        googleMapsUrl: store.googleMapsUrl,
        whatsappNumber: store.whatsappNumber,
        discountOffer: store.discountOffer,
      },
      stats: {
        totalComplaints,
        activeVouchers,
        totalRecoveredRevenue,
      },
      feedbacks: store.feedbacks,
      vouchers: store.vouchers,
    });
  } catch (error) {
    console.error('Dashboard API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load dashboard metrics.' },
      { status: 500 }
    );
  }
}