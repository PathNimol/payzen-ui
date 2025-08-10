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
import { AttendanceTable } from "@/components/attendance/attendance-table";
import { AttendanceResponse } from "@/lib/types";
import { AttendanceController, EmployeeController } from "@/lib/api";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyAttendancePage() {
  const { isAuthenticated, user } = useAuth();
  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceResponse[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [employeeId, setEmployeeId] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployeeId = async () => {
      if (!isAuthenticated || !user) return;
      try {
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
          setEmployeeId(employee.employeeId);
        } else {
          toast("Info", {
            description:
              "No employee record found for your user account. Cannot fetch attendance.",
            action: { label: "Dismiss", onClick: () => {} },
          });
          setLoading(false);
        }
      } catch (error) {
        toast("Error", {
          description: "Failed to retrieve employee ID.",
          action: { label: "Dismiss", onClick: () => {} },
        });
        setLoading(false);
      }
    };
    fetchEmployeeId();
  }, [isAuthenticated, user]);

  useEffect(() => {
    const fetchMyAttendance = async () => {
      if (!employeeId) return;

      setLoading(true);
      try {
        const response = await AttendanceController.getAttendanceRecords(
          employeeId
        );
        if (response.success) {
          setAttendanceRecords(response.data.content);
        } else {
          toast("Error", {
            description: response.message,
            action: { label: "Dismiss", onClick: () => {} },
          });
        }
      } catch (error: any) {
        toast("Error", {
          description:
            error.message || "Failed to fetch your attendance records.",
          action: { label: "Dismiss", onClick: () => {} },
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMyAttendance();
  }, [employeeId]);

  const handleCheckIn = async (attendanceId: string): Promise<boolean> => {
    try {
      const response = await AttendanceController.checkIn(attendanceId);
      if (response.success) {
        // Update the specific record in state
        setAttendanceRecords((prev) =>
          prev.map((rec) =>
            rec.attendanceId === attendanceId ? response.data : rec
          )
        );
        return true;
      } else {
        toast("Check-in Failed", {
          description: response.message,
          action: { label: "Dismiss", onClick: () => {} },
        });
        return false;
      }
    } catch (error: any) {
      toast("Error", {
        description: error.message || "An unexpected error occurred.",
        action: { label: "Dismiss", onClick: () => {} },
      });
      return false;
    }
  };

  const handleCheckOut = async (attendanceId: string): Promise<boolean> => {
    try {
      const response = await AttendanceController.checkOut(attendanceId);
      if (response.success) {
        // Update the specific record in state
        setAttendanceRecords((prev) =>
          prev.map((rec) =>
            rec.attendanceId === attendanceId ? response.data : rec
          )
        );
        return true;
      } else {
        toast("Check-out Failed", {
          description: response.message,
          action: { label: "Dismiss", onClick: () => {} },
        });
        return false;
      }
    } catch (error: any) {
      toast("Error", {
        description: error.message || "An unexpected error occurred.",
        action: { label: "Dismiss", onClick: () => {} },
      });
      return false;
    }
  };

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
            <h1 className="font-semibold text-lg md:text-2xl">My Attendance</h1>
            <SidebarTrigger className="ml-auto" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Your Attendance Records</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">
                  Loading your attendance records...
                </div>
              ) : (
                <AttendanceTable
                  attendanceRecords={attendanceRecords}
                  onCheckIn={handleCheckIn}
                  onCheckOut={handleCheckOut}
                  isAdminView={false}
                />
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
