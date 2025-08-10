"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hook/use-auth";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PayslipForm } from "@/components/payslip/payslip-form";
import { PayslipRequest } from "@/lib/types";
import { PayslipController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function GeneratePayslipPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleGeneratePayslip = async (
    data: PayslipRequest
  ): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      const response = await PayslipController.generatePayslip(
        data.employeeId,
        data.payPeriodStart,
        data.payPeriodEnd
      );
      if (response.success) {
        toast("Payslip Generated", {
          description: "Payslip has been successfully generated.",
          action: { label: "Dismiss", onClick: () => {} },
        });
        router.push("/dashboard/payslips");
        return true;
      } else {
        toast("Generation Failed", {
          description: response.message,
          action: { label: "Dismiss", onClick: () => {} },
        });
        return false;
      }
    } catch (error: any) {
      toast("Error", {
        description:
          error.message || "An unexpected error occurred during generation.",
        action: { label: "Dismiss", onClick: () => {} },
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-red-500">Access Denied. Admins only.</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
          <div className="flex items-center">
            <Button variant="outline" size="icon" className="mr-4" asChild>
              <Link href="/dashboard/payslips">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Payslips</span>
              </Link>
            </Button>
            <h1 className="font-semibold text-lg md:text-2xl">
              Generate Single Payslip
            </h1>
            <SidebarTrigger className="ml-auto" />
          </div>
          <PayslipForm
            onSubmit={handleGeneratePayslip}
            isSubmitting={isSubmitting}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
