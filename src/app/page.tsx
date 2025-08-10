"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hook/use-auth";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }, [isAuthenticated, router, user]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <p>Loading application...</p>
    </div>
  );
}
