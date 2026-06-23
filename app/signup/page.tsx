"use client";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";
export default function SignupPage() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !userName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPass.trim()
    ) {
      toast.error("All fields are required!");
      return;
    }
    if (password !== confirmPass) {
      toast.error("Passwords do not match");
      return;
    }
    if (!acceptTerms) {
      toast.error("Please accept the Terms of Service");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post("/api/auth/register", {
        userName,
        email,
        password,
        confirmPass,
      });

      const data = response.data;

      console.log(data);
      toast.success("Account created successfully");

      router.push("/login");
      setUserName("");
      setEmail("");
      setPassword("");
      setConfirm("");
    } catch (error) {
      console.log("error", error);
      toast.error("Registration failed ");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthShell
      quote="I shipped my first newsletter in a weekend. The writing experience is the closest thing to paper I've found online."
      author="Tomasz Wolski, Founder, Lighthouse"
    >
      <div className="mb-8 flex flex-col gap-1.5">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Join thousands of writers publishing on Inkwell.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="username">Username</Label>
          <Input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            id="username"
            placeholder="mayasinclair"
            autoComplete="username"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input
            value={confirmPass}
            onChange={(e) => setConfirm(e.target.value)}
            id="confirm-password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            checked={acceptTerms}
            onCheckedChange={(checked) => setAcceptTerms(checked === true)}
            id="terms"
          />
          <Label htmlFor="terms" className="text-muted-foreground">
            I agree to the Terms of Service and Privacy Policy
          </Label>
        </div>

        <Button
          disabled={loading}
          type="submit"
          size="lg"
          className="mt-2 w-full"
        >
          {loading ? "Creating..." : "Create account"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">OR CONTINUE WITH</span>
        <Separator className="flex-1" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="w-full">
          Google
        </Button>
        <Button variant="outline" className="w-full">
          GitHub
        </Button>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-foreground hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
