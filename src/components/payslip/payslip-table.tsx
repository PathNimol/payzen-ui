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
import { PayslipResponse, PayslipStatus } from "@/lib/types";
import { Eye } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner"; // ✅ From sonner@2.x

interface PayslipTableProps {
  payslips: PayslipResponse[];
  onUpdateStatus?: (
    payslipId: string,
    status: PayslipStatus
  ) => Promise<boolean>;
  isAdminView?: boolean;
}

export function PayslipTable({
  payslips,
  onUpdateStatus,
  isAdminView = false,
}: PayslipTableProps) {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const handleStatusUpdate = async (
    payslipId: string,
    status: PayslipStatus
  ) => {
    if (onUpdateStatus) {
      setIsUpdatingStatus(true);
      const success = await onUpdateStatus(payslipId, status);
      if (success) {
        // ✅ Success toast — sonner@2.x syntax
        toast("Payslip Status Updated", {
          description: `Payslip status changed to ${status}.`,
          className: "bg-green-600 text-white border-green-700",
        });
      } else {
        // ✅ Error toast
        toast("Status Update Failed", {
          description: "Could not update payslip status.",
          className: "bg-red-600 text-white border-red-700",
        });
      }
      setIsUpdatingStatus(false);
    }
  };

  const getStatusBadgeClass = (status: PayslipStatus) => {
    switch (status) {
      case PayslipStatus.DRAFT:
        return "bg-gray-100 text-gray-800";
      case PayslipStatus.GENERATED:
        return "bg-blue-100 text-blue-800";
      case PayslipStatus.APPROVED:
        return "bg-green-100 text-green-800";
      case PayslipStatus.PAID:
        return "bg-purple-100 text-purple-800";
      case PayslipStatus.REJECTED:
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {isAdminView && <TableHead>Employee</TableHead>}
          <TableHead>Pay Period</TableHead>
          <TableHead>Gross Salary</TableHead>
          <TableHead>Net Salary</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {payslips.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={isAdminView ? 6 : 5}
              className="text-center py-4 text-muted-foreground"
            >
              No payslips found.
            </TableCell>
          </TableRow>
        ) : (
          payslips.map((payslip) => (
            <TableRow key={payslip.payslipId}>
              {isAdminView && (
                <TableCell className="font-medium">
                  {payslip.employee.firstName} {payslip.employee.lastName} (
                  {payslip.employee.employeeCode})
                </TableCell>
              )}
              <TableCell>
                {new Date(payslip.payPeriodStart).toLocaleDateString()} -{" "}
                {new Date(payslip.payPeriodEnd).toLocaleDateString()}
              </TableCell>
              <TableCell>${payslip.grossSalary.toFixed(2)}</TableCell>
              <TableCell>${payslip.netSalary.toFixed(2)}</TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(
                    payslip.status
                  )}`}
                >
                  {payslip.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button asChild variant="outline" size="icon">
                    <Link href={`/dashboard/payslips/${payslip.payslipId}`}>
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">View</span>
                    </Link>
                  </Button>
                  {isAdminView && onUpdateStatus && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={isUpdatingStatus}
                        >
                          Update Status
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {Object.values(PayslipStatus).map((status) => (
                          <DropdownMenuItem
                            key={status}
                            onClick={() =>
                              handleStatusUpdate(payslip.payslipId, status)
                            }
                            disabled={
                              payslip.status === status || isUpdatingStatus
                            }
                          >
                            {status}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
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
