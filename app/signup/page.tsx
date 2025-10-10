"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spotlight } from "@/components/ui/spotlight-new";
import { signup } from "../signin/actions";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    try {
      const result = await signup(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.sessionCreated) {
        setSuccess("Account created! Redirecting to your dashboard...");
        router.push("/");
      } else {
        setSuccess(
          "Account created. Please check your email to confirm your account before signing in."
        );
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0A0A] px-4">
      <Spotlight
        gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(217, 91%, 60%, .12) 0, hsla(217, 91%, 55%, .04) 50%, hsla(217, 91%, 45%, 0) 80%)"
        gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(217, 91%, 60%, .08) 0, hsla(217, 91%, 55%, .03) 80%, transparent 100%)"
        gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(217, 91%, 60%, .06) 0, hsla(217, 91%, 45%, .02) 80%, transparent 100%)"
        translateY={-300}
        width={600}
        height={1400}
        smallWidth={280}
        duration={8}
        xOffset={120}
      />

      <div className="relative z-10 w-full max-w-md space-y-8">
        {/* Logo and Header */}
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <Image 
              src="/logo-aip.png" 
              alt="The AI Partner Logo" 
              width={56} 
              height={56}
              className="rounded-xl"
              priority
            />
          </div>
          <h1 className="text-3xl font-bold text-white drop-shadow-sm">Get started</h1>
          <p className="mt-2 text-white/50">Create your account</p>
        </div>

        {/* Sign Up Form - Frosted Glass Card */}
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-xl backdrop-blur-2xl backdrop-saturate-150">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 backdrop-blur-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-3 text-sm text-green-400 backdrop-blur-sm">
                {success}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="border-white/[0.08] bg-white/[0.05] text-white placeholder:text-white/30 focus:border-white/20 focus:ring-white/20 backdrop-blur-xl h-11"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="border-white/[0.08] bg-white/[0.05] text-white placeholder:text-white/30 focus:border-white/20 focus:ring-white/20 backdrop-blur-xl h-11"
              />
              <p className="mt-1.5 text-xs text-white/40">Must be at least 6 characters</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/80 mb-2">
                Confirm Password
              </label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="border-white/[0.08] bg-white/[0.05] text-white placeholder:text-white/30 focus:border-white/20 focus:ring-white/20 backdrop-blur-xl h-11"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-50 h-11 font-medium rounded-lg shadow-lg transition-all"
            >
              {isLoading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-white/50">Already have an account? </span>
            <Link href="/signin" className="font-medium text-white hover:text-white/80 transition-colors">
              Sign in
            </Link>
          </div>
        </div>

        {/* Back to Landing */}
        <div className="text-center">
          <Link href="/landing" className="text-sm text-white/40 hover:text-white/60 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
