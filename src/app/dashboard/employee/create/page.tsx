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
import { EmployeeForm } from "@/components/employee/employee-form";
import { EmployeeRequest } from "@/lib/types";
import { EmployeeController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreateEmployeePage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleCreateEmployee = async (
    data: EmployeeRequest
  ): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      const response = await EmployeeController.createEmployee(data);
      if (response.success) {
        toast("Employee Created", {
          description: "New employee record has been successfully created.",
          action: { label: "Dismiss", onClick: () => {} },
        });
        router.push("/dashboard/employee");
        return true;
      } else {
        toast("Creation Failed", {
          description: response.message,
          action: { label: "Dismiss", onClick: () => {} },
        });
        return false;
      }
    } catch (error: any) {
      toast("Error", {
        description:
          error.message || "An unexpected error occurred during creation.",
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
              <Link href="/dashboard/employee">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Employees</span>
              </Link>
            </Button>
            <h1 className="font-semibold text-lg md:text-2xl">
              Create Employee
            </h1>
            <SidebarTrigger className="ml-auto" />
          </div>
          <EmployeeForm
            onSubmit={handleCreateEmployee}
            isSubmitting={isSubmitting}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
