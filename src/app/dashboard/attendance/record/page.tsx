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
import { AttendanceForm } from "@/components/attendance/attendance-form";
import { AttendanceRequest } from "@/lib/types";
import { AttendanceController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RecordAttendancePage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleRecordAttendance = async (
    data: AttendanceRequest
  ): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      const response = await AttendanceController.recordAttendance(data);
      if (response.success) {
        toast.success("New attendance record has been successfully created.");
        router.push("/dashboard/attendance");
        return true;
      } else {
        toast.error(response.message || "Failed to record attendance.");
        return false;
      }
    } catch (error: any) {
      toast.error(
        error.message || "An unexpected error occurred during recording."
      );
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
              <Link href="/dashboard/attendance">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Attendance</span>
              </Link>
            </Button>
            <h1 className="font-semibold text-lg md:text-2xl">
              Record Attendance
            </h1>
            <SidebarTrigger className="ml-auto" />
          </div>
          <AttendanceForm
            onSubmit={handleRecordAttendance}
            isSubmitting={isSubmitting}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
