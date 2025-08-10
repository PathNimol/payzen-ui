"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/hook/use-auth";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PayslipDetail } from "@/components/payslip/payslip-detail";
import { PayslipResponse } from "@/lib/types";
import { PayslipController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PayslipDetailPage() {
  const { id } = useParams();
  const payslipId = Array.isArray(id) ? id[0] : id;
  const { isAuthenticated, user } = useAuth();
  const [payslip, setPayslip] = useState<PayslipResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && payslipId) {
      const fetchPayslip = async () => {
        setLoading(true);
        try {
          const response = await PayslipController.getPayslipById(payslipId);
          if (response.success) {
            // Ensure user can only view their own payslips if not admin
            // if (
            //   !user?.isAdmin &&
            //   response.data.employee.email !== user?.email
            // ) {
            //   toast("Access Denied", {
            //     description: "You can only view your own payslips.",
            //     action: { label: "Dismiss", onClick: () => {} },
            //   });
            //   router.push("/dashboard/my-payslips");
            //   return;
            // }
            if (
              user?.role !== "ADMIN" &&
              response.data.employee.email !== user?.email
            ) {
              toast("Access Denied", {
                description: "You can only view your own payslips.",
                action: { label: "Dismiss", onClick: () => {} },
              });
              router.push("/dashboard/my-payslips");
              return;
            }

            setPayslip(response.data);
          } else {
            toast("Error", {
              description: response.message,
              action: { label: "Dismiss", onClick: () => {} },
            });
            router.back(); // Go back if not found
          }
        } catch (error: any) {
          toast("Error", {
            description: error.message || "Failed to fetch payslip details.",
            action: { label: "Dismiss", onClick: () => {} },
          });
          router.back();
        } finally {
          setLoading(false);
        }
      };
      fetchPayslip();
    }
  }, [isAuthenticated, payslipId, router, user]);

  if (!isAuthenticated) {
    return null; // Redirect handled by root page
  }

  if (loading) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <AppHeader />
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="flex items-center">
              <h1 className="font-semibold text-lg md:text-2xl">
                Loading Payslip...
              </h1>
              <SidebarTrigger className="ml-auto" />
            </div>
            <div className="text-center py-8">Loading payslip data...</div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }

  if (!payslip) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <AppHeader />
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="flex items-center">
              <h1 className="font-semibold text-lg md:text-2xl">
                Payslip Not Found
              </h1>
              <SidebarTrigger className="ml-auto" />
            </div>
            <div className="text-center py-8 text-red-500">
              The requested payslip could not be found.
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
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
              <Link
                href={
                  user?.role === "ADMIN"
                    ? "/dashboard/payslips"
                    : "/dashboard/my-payslips"
                }
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Payslips</span>
              </Link>
            </Button>
            <h1 className="font-semibold text-lg md:text-2xl">
              Payslip Details
            </h1>
            <SidebarTrigger className="ml-auto" />
          </div>
          <PayslipDetail payslip={payslip} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
