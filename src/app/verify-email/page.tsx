"use client";

import { FormEvent, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter 6 digit OTP");
      return;
    }

    setLoading(true);

    const response = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        otp,
      }),
    });

    const data = await response.json();

    setLoading(false);

    if (data.success) {
      alert("Email verified successfully!");

      router.push("/login");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleVerify}
        className="w-full max-w-md space-y-5 p-6 border rounded-lg"
      >
        <h1 className="text-2xl font-bold text-center">
          Verify Your Email
        </h1>

        <p className="text-center text-gray-600">
          OTP has been sent to
        </p>

        <p className="text-center font-semibold">
          {email}
        </p>

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter 6 digit OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, ""))
          }
          className="w-full border p-3 rounded text-center text-xl tracking-[8px]"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-3 rounded"
        >
          {loading ? "Verifying..." : "Verify Email"}
        </button>
      </form>
    </div>
  );
}