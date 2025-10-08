import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import { connectDB } from '@/lib/db';
import { generateToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, username, email, password } = await req.json();

    const existingUserByEmail = await User.findOne({ email });
    if (existingUserByEmail) {
      return NextResponse.json(
        { msg: 'Email already exists' },
        { status: 400 }
      );
    }

    const existingUserByUsername = await User.findOne({ username });
    if (existingUserByUsername) {
      return NextResponse.json(
        { msg: 'Username already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      username,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    const token = generateToken({
      userId: newUser._id,
      username: newUser.username,
      email: newUser.email,
    });

    // Create response with token cookie
    const response = NextResponse.json(
      {
        msg: 'Signup successful',
        user: {
          id: newUser._id,
          name: newUser.name,
          username: newUser.username,
          email: newUser.email,
        },
      },
      { status: 201 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ msg: 'Internal server error' }, { status: 500 });
  }
}
