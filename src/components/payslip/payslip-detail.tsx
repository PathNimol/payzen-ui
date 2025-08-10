"use client";

import { PayslipResponse, PayslipStatus } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@radix-ui/react-select";

interface PayslipDetailProps {
  payslip: PayslipResponse;
}

export function PayslipDetail({ payslip }: PayslipDetailProps) {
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
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>
          Payslip for {payslip.employee.firstName} {payslip.employee.lastName}
        </CardTitle>
        <CardDescription>
          Pay Period: {new Date(payslip.payPeriodStart).toLocaleDateString()} -{" "}
          {new Date(payslip.payPeriodEnd).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-lg mb-2">Employee Details</h3>
            <p>
              <strong>Employee Code:</strong> {payslip.employee.employeeCode}
            </p>
            <p>
              <strong>Email:</strong> {payslip.employee.email}
            </p>
            <p>
              <strong>Department:</strong> {payslip.employee.department}
            </p>
            <p>
              <strong>Position:</strong> {payslip.employee.position}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Payslip Summary</h3>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`px-2 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(
                  payslip.status
                )}`}
              >
                {payslip.status}
              </span>
            </p>
            <p>
              <strong>Generated On:</strong>{" "}
              {new Date(payslip.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-lg mb-2">Earnings</h3>
            <p className="flex justify-between">
              <span>Base Salary:</span>{" "}
              <span>${payslip.baseSalary.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Overtime Hours:</span>{" "}
              <span>{payslip.overtimeHours.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Overtime Pay:</span>{" "}
              <span>${payslip.overtimePay.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Allowances:</span>{" "}
              <span>${payslip.allowances.toFixed(2)}</span>
            </p>
            <p className="flex justify-between font-bold text-lg mt-2">
              <span>Gross Salary:</span>{" "}
              <span>${payslip.grossSalary.toFixed(2)}</span>
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Deductions</h3>
            <p className="flex justify-between">
              <span>Deductions:</span>{" "}
              <span>${payslip.deductions.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Tax Deduction:</span>{" "}
              <span>${payslip.taxDeduction.toFixed(2)}</span>
            </p>
            <p className="flex justify-between font-bold text-lg mt-2">
              <span>Net Salary:</span>{" "}
              <span>${payslip.netSalary.toFixed(2)}</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
