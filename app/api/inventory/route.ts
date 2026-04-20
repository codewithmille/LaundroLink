import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Inventory from '@/models/Inventory';

export async function GET() {
  try {
    await dbConnect();
    const items = await Inventory.find({}).sort({ name: 1 });
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const item = await Inventory.create({
      name: body.name,
      quantity: parseFloat(body.quantity),
      unit: body.unit,
      minStock: parseFloat(body.minStock),
      category: body.category,
      lastRestocked: body.lastRestocked || new Date(),
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('Inventory Error:', error);
    return NextResponse.json({ error: 'Failed to create inventory item' }, { status: 500 });
  }
}
