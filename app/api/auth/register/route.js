import User from '@/models/User';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import jwt from 'jsonwebtoken';

export async function POST(req) {
  await connectDB();
  
  try {
    const body = await req.json();
    console.log('Signup body:', body); // DEBUG - check what frontend sends
    
    const { username, email, password } = body;
    
    // ✅ Fix: Check ALL 3 fields (matches frontend)
    if (!username || !email || !password) {
      return NextResponse.json({ 
        error: `Missing fields: ${!username ? 'username ' : ''}${!email ? 'email ' : ''}${!password ? 'password' : ''}` 
      }, { status: 400 });
    }
    
    // Check existing user
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    if (existingUser) {
      return NextResponse.json({ error: 'Username or email already exists' }, { status: 400 });
    }
    
    const newUser = new User({ username, email, password });
    await newUser.save();
    
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    return NextResponse.json({ 
      token, 
      user: { 
        id: newUser._id, 
        username: newUser.username,
        email: newUser.email, 
        balance: newUser.balance 
      } 
    });
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}