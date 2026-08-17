import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { sendOTPEmail } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered",
        },
        { status: 400 }
      );
    }

    // Password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // OTP expires after 5 minutes
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

   const user = await User.create({
  name,
  email,
  password: hashedPassword,
  isVerified: false,
  otp,
  otpExpiry,
});

await sendOTPEmail(email, otp);

return NextResponse.json(
  {
    success: true,
    message: "Registration successful. OTP sent to your email.",
    userId: user._id,
  },
  { status: 201 }
);

    console.log("OTP:", otp);

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful. OTP generated.",
        userId: user._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}