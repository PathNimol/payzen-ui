"use client";

import { useEffect, useState } from "react";
import { PageHeader, PageContent } from "@/components/layout/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendanceController } from "@/lib/api";
import type { AttendanceResponse } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceResponse[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch all attendance records without filters for simplicity initially
        const response = await AttendanceController.getAttendanceRecords();
        console.log("Attendance API Response:", response); // Log the response

        if (response.success && response.data) {
          setAttendanceRecords(response.data.content);
        } else {
          setError(response.message || "Failed to fetch attendance records.");
          toast.error(
            response.message || "Failed to fetch attendance records."
          );
        }
      } catch (err: any) {
        console.error("Error fetching attendance records:", err); // Log any errors
        setError(
          err.message ||
            "An unexpected error occurred while fetching attendance records."
        );
        toast.error(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <>
      <PageHeader>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
            <p className="text-muted-foreground">
              View and manage employee attendance records.
            </p>
          </div>
          {/* You might want a button to add new attendance records here */}
          {/* <Button asChild>
            <Link href="/dashboard/attendance/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Record Attendance
            </Link>
          </Button> */}
        </div>
      </PageHeader>
      <PageContent>
        <Card>
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : error ? (
              <div className="text-center text-red-500">
                <p>{error}</p>
                <p>Please check your browser console for more details.</p>
              </div>
            ) : attendanceRecords.length === 0 ? (
              <div className="text-center text-muted-foreground">
                No attendance records found.
              </div>
            ) : (
              <div className="grid gap-4">
                {attendanceRecords.map((record) => (
                  <Link
                    key={record.attendanceId}
                    href={`/dashboard/attendance/${record.attendanceId}`}
                  >
                    <Card className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">
                            {record.employee.firstName}{" "}
                            {record.employee.lastName} (
                            {record.employee.employeeCode})
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Date: {record.attendanceDate}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Check-in: {record.checkInTime || "N/A"} | Check-out:{" "}
                            {record.checkOutTime || "N/A"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Status: {record.status}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </PageContent>
    </>
  );
}
