import User from '@/models/User';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import jwt from 'jsonwebtoken';

export async function POST(req) {
  await connectDB();
  
  try {
    const { username, email, password } = await req.json();
    const loginField = username || email;
    if (!loginField || !password) {
      return NextResponse.json({ error: 'Email/Username and password required' }, { status: 400 });
    }
    
    const user = await User.findOne({ 
      $or: [{ email: loginField }, { username: loginField }] 
    });
    
    if (!user || !(await user.comparePassword(password))) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
    
    const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    user.refreshToken = refreshToken;
    await user.save();
    
    return NextResponse.json({ 
      accessToken,
      refreshToken,
      user: { id: user._id, username: user.username, email: user.email, balance: user.balance }
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}