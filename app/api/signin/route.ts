import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import { connectDB } from '@/lib/db';
import { generateToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ msg: 'Invalid credentials' }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ msg: 'Invalid credentials' }, { status: 400 });
    }

    const token = generateToken({ id: user._id, email: user.email });

    const response = NextResponse.json({ msg: 'Signin successful' });
    response.cookies.set('token', token, { httpOnly: true });
    return response;
  } catch (error) {
    return NextResponse.json({ msg: 'Error', error }, { status: 500 });
  }
}
