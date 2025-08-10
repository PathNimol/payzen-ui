"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AuthController } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useToastMessage } from "@/lib/utils/toast-utils";
import { useAuth } from "@/hook/use-auth";

interface VerifyEmailFormProps {
  email: string;
}

export function VerifyEmailForm({ email }: VerifyEmailFormProps) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showToast } = useToastMessage();
  const { login } = useAuth();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await AuthController.verify(email, otp);

      if (response.success) {
        // ✅ Success toast
        showToast("Verification Successful", {
          description: response.message,
          type: "success",
        });

        // Attempt to log in after verification
        const loginSuccess = await login({ email, password: "password" }); // Mock password
        if (loginSuccess) {
          router.push("/dashboard");
        } else {
          router.push("/login");
        }
      } else {
        // ✅ Failure
        showToast("Verification Failed", {
          description: response.message,
          type: "error",
        });
      }
    } catch (error: any) {
      showToast("Error", {
        description: error.message || "An unexpected error occurred.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      const response = await AuthController.resend(email);
      if (response.success) {
        showToast("OTP Resent", {
          description: response.message,
          type: "success",
        });
      } else {
        showToast("Resend Failed", {
          description: response.message,
          type: "error",
        });
      }
    } catch (error: any) {
      showToast("Error", {
        description: error.message || "An unexpected error occurred.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Verify Your Email</CardTitle>
        <CardDescription>
          An OTP has been sent to <span className="font-medium">{email}</span>.
          Please enter it below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleVerify} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="otp">OTP Code</Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : "Verify Email"}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Didn&apos;t receive the OTP?{" "}
          <Button
            variant="link"
            onClick={handleResend}
            disabled={loading}
            className="p-0 h-auto font-normal"
          >
            Resend
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
