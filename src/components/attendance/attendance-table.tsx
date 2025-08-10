"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { AttendanceResponse, AttendanceStatus } from "@/lib/types";
import { Edit, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner"; // ✅ From sonner@2.x

interface AttendanceTableProps {
  attendanceRecords: AttendanceResponse[];
  onCheckIn?: (attendanceId: string) => Promise<boolean>;
  onCheckOut?: (attendanceId: string) => Promise<boolean>;
  isAdminView?: boolean;
}

export function AttendanceTable({
  attendanceRecords,
  onCheckIn,
  onCheckOut,
  isAdminView = false,
}: AttendanceTableProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckIn = async (id: string) => {
    if (onCheckIn) {
      setIsProcessing(true);
      const success = await onCheckIn(id);
      if (success) {
        // ✅ Success toast — sonner@2.x syntax
        toast("Checked In", {
          description: "Successfully checked in.",
          className: "bg-green-600 text-white border-green-700",
        });
      } else {
        // ✅ Error toast
        toast("Check-in Failed", {
          description: "Could not check in.",
          className: "bg-red-600 text-white border-red-700",
        });
      }
      setIsProcessing(false);
    }
  };

  const handleCheckOut = async (id: string) => {
    if (onCheckOut) {
      setIsProcessing(true);
      const success = await onCheckOut(id);
      if (success) {
        toast("Checked Out", {
          description: "Successfully checked out.",
          className: "bg-green-600 text-white border-green-700",
        });
      } else {
        toast("Check-out Failed", {
          description: "Could not check out.",
          className: "bg-red-600 text-white border-red-700",
        });
      }
      setIsProcessing(false);
    }
  };

  const getStatusBadgeClass = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT:
        return "bg-green-100 text-green-800";
      case AttendanceStatus.ABSENT:
        return "bg-red-100 text-red-800";
      case AttendanceStatus.ON_LEAVE:
        return "bg-yellow-100 text-yellow-800";
      case AttendanceStatus.LATE:
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {isAdminView && <TableHead>Employee</TableHead>}
          <TableHead>Date</TableHead>
          <TableHead>Check-in</TableHead>
          <TableHead>Check-out</TableHead>
          <TableHead>Hours Worked</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {attendanceRecords.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={isAdminView ? 7 : 6}
              className="text-center py-4 text-muted-foreground"
            >
              No attendance records found.
            </TableCell>
          </TableRow>
        ) : (
          attendanceRecords.map((record) => (
            <TableRow key={record.attendanceId}>
              {isAdminView && (
                <TableCell className="font-medium">
                  {record.employee.firstName} {record.employee.lastName} (
                  {record.employee.employeeCode})
                </TableCell>
              )}
              <TableCell>
                {new Date(record.attendanceDate).toLocaleDateString()}
              </TableCell>
              <TableCell>{record.checkInTime || "N/A"}</TableCell>
              <TableCell>{record.checkOutTime || "N/A"}</TableCell>
              <TableCell>
                {record.totalHoursWorked?.toFixed(2) || "N/A"}
              </TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(
                    record.status
                  )}`}
                >
                  {record.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  {isAdminView && (
                    <Button asChild variant="outline" size="icon">
                      <Link
                        href={`/dashboard/attendance/${record.attendanceId}`}
                      >
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Link>
                    </Button>
                  )}
                  {!isAdminView && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCheckIn(record.attendanceId)}
                        disabled={!!record.checkInTime || isProcessing}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" /> Check In
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCheckOut(record.attendanceId)}
                        disabled={
                          !record.checkInTime ||
                          !!record.checkOutTime ||
                          isProcessing
                        }
                      >
                        <XCircle className="h-4 w-4 mr-1" /> Check Out
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
