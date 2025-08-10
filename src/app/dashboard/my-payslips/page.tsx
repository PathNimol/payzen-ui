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
import { PayslipResponse } from "@/lib/types";
import { PayslipController, EmployeeController } from "@/lib/api";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyPayslipsPage() {
  const { isAuthenticated, user } = useAuth();
  const [payslips, setPayslips] = useState<PayslipResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyPayslips = async () => {
      if (!isAuthenticated || !user) return;

      setLoading(true);
      try {
        // First, find the employee associated with the current user's email
        const employeeResponse = await EmployeeController.getAllEmployees(
          user.firstName,
          user.lastName,
          undefined,
          0,
          1,
          "createdAt",
          "asc"
        );
        const employee = employeeResponse.success
          ? employeeResponse.data.content.find(
              (emp) => emp.email === user.email
            )
          : null;

        if (employee) {
          const response = await PayslipController.getEmployeePayslips(
            employee.employeeId
          );
          if (response.success) {
            setPayslips(response.data);
          } else {
            toast("Error", {
              description: response.message,
              action: { label: "Dismiss", onClick: () => {} },
            });
          }
        } else {
          toast("Info", {
            description: "No employee record found for your user account.",
            action: { label: "Dismiss", onClick: () => {} },
          });
          setPayslips([]);
        }
      } catch (error: any) {
        toast("Error", {
          description: error.message || "Failed to fetch your payslips.",
          action: { label: "Dismiss", onClick: () => {} },
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMyPayslips();
  }, [isAuthenticated, user]);

  if (!isAuthenticated) {
    return null; // Redirect handled by root page
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
          <div className="flex items-center">
            <h1 className="font-semibold text-lg md:text-2xl">My Payslips</h1>
            <SidebarTrigger className="ml-auto" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Your Payslip History</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">Loading your payslips...</div>
              ) : (
                <PayslipTable payslips={payslips} isAdminView={false} />
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
