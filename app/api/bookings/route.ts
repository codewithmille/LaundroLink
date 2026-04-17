import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function GET() {
  try {
    await dbConnect();
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const booking = await Booking.create({
      service: body.service,
      weight: parseFloat(body.weight),
      price: body.price,
      deliveryFee: body.deliveryFee,
      discount: body.discount,
      total: body.total,
      pickupDate: body.pickupDate,
      pickupTime: body.pickupTime,
      address: body.address,
      paymentMethod: body.paymentMethod,
      receiptImage: body.receiptImage,
      promoCode: body.promoCode,
      notes: body.notes,
      status: 'Pending',
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Booking Error:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}
