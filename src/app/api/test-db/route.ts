import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import mongoose from 'mongoose';
import { User, Bus, Order, Contact } from '@/lib/models';

export async function GET() {
    try {
        await dbConnect();

        // Check connection state
        const state = mongoose.connection.readyState;
        const stateMap: Record<number, string> = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting',
        };

        // Count documents to verify model access
        const userCount = await User.countDocuments();
        const busCount = await Bus.countDocuments();
        const orderCount = await Order.countDocuments();
        const contactCount = await Contact.countDocuments();

        return NextResponse.json({
            success: true,
            message: 'Database connection successful',
            connectionState: stateMap[state] || 'unknown',
            counts: {
                users: userCount,
                buses: busCount,
                orders: orderCount,
                contacts: contactCount
            }
        });
    } catch (error: any) {
        return NextResponse.json({
            success: false,
            message: 'Database connection failed',
            error: error.message
        }, { status: 500 });
    }
}
