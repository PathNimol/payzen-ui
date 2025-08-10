"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hook/use-auth";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PayslipTable } from "@/components/payslip/payslip-table";
import { PayslipResponse, PayslipStatus } from "@/lib/types";
import { PayslipController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PayslipsPage() {
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.role === "ADMIN";

  const [payslips, setPayslips] = useState<PayslipResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPayslips = async () => {
    setLoading(true);
    try {
      const response = await PayslipController.getPayslips();
      if (response.success) {
        setPayslips(response.data.content);
      } else {
        toast.error(response.message || "Failed to fetch payslips.");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch payslips.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      fetchPayslips();
    }
  }, [isAuthenticated, isAdmin]);

  const handleUpdatePayslipStatus = async (
    payslipId: string,
    status: PayslipStatus
  ): Promise<boolean> => {
    try {
      const response = await PayslipController.updatePayslipStatus(
        payslipId,
        status
      );
      if (response.success) {
        fetchPayslips(); // Re-fetch payslips after status update
        toast.success("Status updated successfully.");
        return true;
      } else {
        toast.error(response.message || "Status update failed.");
        return false;
      }
    } catch (error: any) {
      toast.error(
        error.message || "An unexpected error occurred during status update."
      );
      return false;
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
            <h1 className="font-semibold text-lg md:text-2xl">Payslips</h1>
            <SidebarTrigger className="ml-auto" />
            <Button asChild className="ml-4">
              <Link href="/dashboard/payslips/generate">
                <PlusCircle className="h-4 w-4 mr-2" />
                Generate Payslip
              </Link>
            </Button>
            <Button
              className="ml-2"
              onClick={async () => {
                const start = new Date();
                start.setDate(1); // First day of current month
                start.setHours(0, 0, 0, 0);
                const end = new Date();
                end.setMonth(end.getMonth() + 1);
                end.setDate(0); // Last day of current month
                end.setHours(23, 59, 59, 999);

                toast("Generating bulk payslips, please wait...");
                const response = await PayslipController.generateBulkPayslips(
                  start.toISOString(),
                  end.toISOString()
                );
                if (response.success) {
                  toast.success(
                    response.message || "Bulk generation complete."
                  );
                  fetchPayslips();
                } else {
                  toast.error(response.message || "Bulk generation failed.");
                }
              }}
            >
              Generate Bulk
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Payslips</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">Loading payslips...</div>
              ) : (
                <PayslipTable
                  payslips={payslips}
                  onUpdateStatus={handleUpdatePayslipStatus}
                  isAdminView
                />
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
