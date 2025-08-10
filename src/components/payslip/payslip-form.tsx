"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PayslipRequest, EmployeeResponse } from "@/lib/types";
import { EmployeeController } from "@/lib/api";
import { toast } from "sonner"; // ✅ From sonner@2.x

interface PayslipFormProps {
  onSubmit: (data: PayslipRequest) => Promise<boolean>;
  isSubmitting: boolean;
}

export function PayslipForm({ onSubmit, isSubmitting }: PayslipFormProps) {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [formData, setFormData] = useState<PayslipRequest>({
    employeeId: "",
    payPeriodStart: "",
    payPeriodEnd: "",
    baseSalary: 0,
    overtimeHours: 0,
    overtimeRate: 0,
    allowances: 0,
    deductions: 0,
    taxDeduction: 0,
  });
  const [selectedEmployee, setSelectedEmployee] =
    useState<EmployeeResponse | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      const response = await EmployeeController.getAllEmployees();
      if (response.success) {
        setEmployees(response.data.content);
      } else {
        // ✅ Fixed: Use valid sonner@2.x syntax
        toast("Error", {
          description: "Failed to load employees.",
          className: "bg-red-600 text-white border-red-700",
        });
      }
    };
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (selectedEmployee) {
      setFormData((prev) => ({
        ...prev,
        employeeId: selectedEmployee.employeeId,
        baseSalary: selectedEmployee.baseSalary,
      }));
    }
  }, [selectedEmployee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]:
        id.includes("Salary") ||
        id.includes("Hours") ||
        id.includes("Rate") ||
        id.includes("allowances") ||
        id.includes("deductions") ||
        id.includes("taxDeduction")
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleEmployeeSelect = (employeeId: string) => {
    const employee = employees.find((emp) => emp.employeeId === employeeId);
    setSelectedEmployee(employee || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.employeeId) {
      // ✅ Validation toast
      toast("Validation Error", {
        description: "Please select an employee.",
        className: "bg-red-600 text-white border-red-700",
      });
      return;
    }
    const success = await onSubmit(formData);
    if (success) {
      setFormData({
        employeeId: "",
        payPeriodStart: "",
        payPeriodEnd: "",
        baseSalary: 0,
        overtimeHours: 0,
        overtimeRate: 0,
        allowances: 0,
        deductions: 0,
        taxDeduction: 0,
      });
      setSelectedEmployee(null);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Generate Payslip</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2 col-span-2">
            <Label htmlFor="employeeId">Employee</Label>
            <Select
              value={formData.employeeId}
              onValueChange={handleEmployeeSelect}
            >
              <SelectTrigger id="employeeId">
                <SelectValue placeholder="Select an employee" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((employee) => (
                  <SelectItem
                    key={employee.employeeId}
                    value={employee.employeeId}
                  >
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeCode})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="payPeriodStart">Pay Period Start</Label>
            <Input
              id="payPeriodStart"
              type="datetime-local"
              value={formData.payPeriodStart}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="payPeriodEnd">Pay Period End</Label>
            <Input
              id="payPeriodEnd"
              type="datetime-local"
              value={formData.payPeriodEnd}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="baseSalary">Base Salary</Label>
            <Input
              id="baseSalary"
              type="number"
              value={formData.baseSalary}
              onChange={handleChange}
              required
              disabled
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="overtimeHours">Overtime Hours</Label>
            <Input
              id="overtimeHours"
              type="number"
              value={formData.overtimeHours}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="overtimeRate">Overtime Rate</Label>
            <Input
              id="overtimeRate"
              type="number"
              value={formData.overtimeRate}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="allowances">Allowances</Label>
            <Input
              id="allowances"
              type="number"
              value={formData.allowances}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="deductions">Deductions</Label>
            <Input
              id="deductions"
              type="number"
              value={formData.deductions}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="taxDeduction">Tax Deduction</Label>
            <Input
              id="taxDeduction"
              type="number"
              value={formData.taxDeduction}
              onChange={handleChange}
            />
          </div>
          <div className="col-span-2">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Generating..." : "Generate Payslip"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
