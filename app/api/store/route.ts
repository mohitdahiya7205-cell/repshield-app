import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const { name, slug, googleMapsUrl, whatsappNumber, discountOffer } = body;

    if (!name || !slug || !googleMapsUrl) {
      return NextResponse.json(
        { message: 'Store Name, Slug, and Google Maps Link are required.' },
        { status: 400 }
      );
    }

    // Upsert store for this specific user
    const existingStore = await prisma.store.findFirst({
      where: { userId },
    });

    let store;
    if (existingStore) {
      store = await prisma.store.update({
        where: { id: existingStore.id },
        data: { name, slug, googleMapsUrl, whatsappNumber, discountOffer },
      });
    } else {
      store = await prisma.store.create({
        data: {
          name,
          slug,
          googleMapsUrl,
          whatsappNumber,
          discountOffer,
          userId,
        },
      });
    }

    return NextResponse.json({ success: true, store }, { status: 200 });
  } catch (error: any) {
    console.error('Store Onboarding Error:', error);
    return NextResponse.json(
      { message: error?.message || 'Failed to save store configuration.' },
      { status: 500 }
    );
  }
}