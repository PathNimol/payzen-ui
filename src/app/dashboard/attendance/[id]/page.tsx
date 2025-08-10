"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/hook/use-auth";
import { PageHeader, PageContent } from "@/components/layout/page-layout";
import { AttendanceForm } from "@/components/attendance/attendance-form";
import type { AttendanceRequest, AttendanceResponse } from "@/lib/types";
import { AttendanceController } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EditAttendancePage() {
  const { id } = useParams();
  const attendanceId = Array.isArray(id) ? id[0] : id;
  const { isAuthenticated, isAdmin } = useAuth();
  const [attendanceRecord, setAttendanceRecord] =
    useState<AttendanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    console.log("EditAttendancePage: Current ID from URL params:", id);
    console.log("EditAttendancePage: Processed attendanceId:", attendanceId);

    if (!isAuthenticated || !isAdmin) {
      console.log(
        "EditAttendancePage: User not authenticated or not admin. Redirecting."
      );
      // Optionally redirect to login or access denied page
      // router.push("/login");
      setLoading(false);
      return;
    }

    if (!attendanceId) {
      console.log(
        "EditAttendancePage: Attendance ID is undefined or null, setting loading to false and returning."
      );
      setLoading(false);
      return;
    }

    const fetchAttendanceRecord = async () => {
      setLoading(true);
      try {
        const response = await AttendanceController.getAttendanceById(
          attendanceId
        );
        console.log(
          "EditAttendancePage: API Response for getAttendanceById:",
          response
        );

        if (response.success && response.data) {
          setAttendanceRecord(response.data);
          console.log(
            "EditAttendancePage: Successfully fetched attendance record:",
            response.data
          );
        } else {
          console.error(
            "EditAttendancePage: Failed to fetch attendance record, message:",
            response.message
          );
          toast.error(response.message || "Failed to fetch attendance record.");
          router.push("/dashboard/attendance"); // Redirect if not found
        }
      } catch (error: any) {
        console.error(
          "EditAttendancePage: Error fetching attendance record:",
          error
        );
        toast.error(error.message || "An unexpected error occurred.");
        router.push("/dashboard/attendance");
      } finally {
        setLoading(false);
        console.log("EditAttendancePage: Loading finished.");
      }
    };
    fetchAttendanceRecord();
  }, [isAuthenticated, isAdmin, attendanceId, router, id]);

  const handleUpdateAttendance = async (
    data: AttendanceRequest
  ): Promise<boolean> => {
    if (!attendanceId) return false;
    setIsSubmitting(true);
    try {
      const response = await AttendanceController.updateAttendance(
        attendanceId,
        data
      );
      if (response.success) {
        toast.success("Attendance Updated", {
          description: "Attendance record has been successfully updated.",
        });
        router.push("/dashboard/attendance");
        return true;
      } else {
        toast.error("Update Failed", {
          description: response.message,
        });
        return false;
      }
    } catch (error: any) {
      toast.error("Error", {
        description:
          error.message || "An unexpected error occurred during update.",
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

  if (loading) {
    return (
      <>
        <PageHeader>
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-96" />
        </PageHeader>
        <PageContent>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
              <Skeleton className="h-10 w-32 mt-6" />
            </CardContent>
          </Card>
        </PageContent>
      </>
    );
  }

  if (!attendanceRecord) {
    console.log(
      "EditAttendancePage: Attendance record is null after loading. Displaying 'Not Found' message."
    );
    return (
      <>
        <PageHeader>
          <h1 className="text-3xl font-bold tracking-tight">
            Attendance Record Not Found
          </h1>
          <p className="text-muted-foreground">
            The attendance record you are looking for does not exist.
          </p>
        </PageHeader>
        <PageContent>
          <Card>
            <CardContent className="p-6 text-center">
              <p>Could not load attendance record details.</p>
            </CardContent>
          </Card>
        </PageContent>
      </>
    );
  }

  return (
    <>
      <PageHeader>
        <div className="flex items-center">
          <Button
            variant="outline"
            size="icon"
            className="mr-4 bg-transparent"
            asChild
          >
            <Link href="/dashboard/attendance">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Attendance</span>
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Edit Attendance Record
            </h1>
            <p className="text-muted-foreground">
              Update the attendance details for{" "}
              {attendanceRecord.employee.firstName}{" "}
              {attendanceRecord.employee.lastName} on{" "}
              {attendanceRecord.attendanceDate}.
            </p>
          </div>
        </div>
      </PageHeader>
      <PageContent>
        <Card>
          <CardHeader>
            <CardTitle>Attendance Details</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceForm
              initialData={{
                employeeId: attendanceRecord.employee.employeeId,
                attendanceDate: attendanceRecord.attendanceDate,
                checkInTime: attendanceRecord.checkInTime ?? "",
                checkOutTime: attendanceRecord.checkOutTime ?? "",
                breakDurationMinutes: attendanceRecord.breakDurationMinutes,
                totalHoursWorked: attendanceRecord.totalHoursWorked ?? 0,
                status: attendanceRecord.status,
                notes: attendanceRecord.notes ?? "",
              }}
              onSubmit={handleUpdateAttendance}
              isSubmitting={isSubmitting}
            />
          </CardContent>
        </Card>
      </PageContent>
    </>
  );
}
