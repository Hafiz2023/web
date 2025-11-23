import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/lib/models';

export async function POST(request: Request) {
    await dbConnect();
    try {
        const { email, password } = await request.json();
        const user = await User.findOne({ email });

        if (!user || user.password !== password) { // In real app, use bcrypt
            return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
        }

        // In a real app, set a cookie or return a JWT
        return NextResponse.json({ success: true, data: { email: user.email, role: user.role } });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Login failed' }, { status: 500 });
    }
}
