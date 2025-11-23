import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Bus } from '@/lib/models';

export async function GET() {
    await dbConnect();
    try {
        const buses = await Bus.find({});
        return NextResponse.json({ success: true, data: buses });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch buses' }, { status: 400 });
    }
}

export async function POST(request: Request) {
    await dbConnect();
    try {
        const body = await request.json();
        const bus = await Bus.create(body);
        return NextResponse.json({ success: true, data: bus }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to create bus' }, { status: 400 });
    }
}

export async function DELETE(request: Request) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) return NextResponse.json({ success: false, error: 'ID required' }, { status: 400 });

        await Bus.findByIdAndDelete(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to delete bus' }, { status: 400 });
    }
}
