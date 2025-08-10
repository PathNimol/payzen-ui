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
import {
  AttendanceRequest,
  AttendanceStatus,
  EmployeeResponse,
} from "@/lib/types";
import { EmployeeController } from "@/lib/api";
import { toast } from "sonner"; // ✅ From sonner@2.x
import { Textarea } from "@/components/ui/textarea";

interface AttendanceFormProps {
  initialData?: AttendanceRequest;
  onSubmit: (data: AttendanceRequest) => Promise<boolean>;
  isSubmitting: boolean;
}

export function AttendanceForm({
  initialData,
  onSubmit,
  isSubmitting,
}: AttendanceFormProps) {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [formData, setFormData] = useState<AttendanceRequest>({
    employeeId: "",
    attendanceDate: new Date().toISOString().split("T")[0],
    checkInTime: "",
    checkOutTime: "",
    breakDurationMinutes: 0,
    totalHoursWorked: 0,
    status: AttendanceStatus.PRESENT,
    notes: "",
  });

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
    if (initialData) {
      setFormData({
        employeeId: initialData.employeeId,
        attendanceDate: initialData.attendanceDate,
        checkInTime: initialData.checkInTime || "",
        checkOutTime: initialData.checkOutTime || "",
        breakDurationMinutes: initialData.breakDurationMinutes || 0,
        totalHoursWorked: initialData.totalHoursWorked || 0,
        status: initialData.status || AttendanceStatus.PRESENT,
        notes: initialData.notes || "",
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]:
        id === "breakDurationMinutes" || id === "totalHoursWorked"
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSelectChange = (id: keyof AttendanceRequest, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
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
    if (success && !initialData) {
      setFormData({
        employeeId: "",
        attendanceDate: new Date().toISOString().split("T")[0],
        checkInTime: "",
        checkOutTime: "",
        breakDurationMinutes: 0,
        totalHoursWorked: 0,
        status: AttendanceStatus.PRESENT,
        notes: "",
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>
          {initialData ? "Edit Attendance Record" : "Record New Attendance"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2 col-span-2">
            <Label htmlFor="employeeId">Employee</Label>
            <Select
              value={formData.employeeId}
              onValueChange={(value: string) =>
                handleSelectChange("employeeId", value)
              }
              disabled={!!initialData}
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
            <Label htmlFor="attendanceDate">Attendance Date</Label>
            <Input
              id="attendanceDate"
              type="date"
              value={formData.attendanceDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="checkInTime">Check-in Time</Label>
            <Input
              id="checkInTime"
              type="time"
              value={formData.checkInTime}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="checkOutTime">Check-out Time</Label>
            <Input
              id="checkOutTime"
              type="time"
              value={formData.checkOutTime}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="breakDurationMinutes">
              Break Duration (minutes)
            </Label>
            <Input
              id="breakDurationMinutes"
              type="number"
              value={formData.breakDurationMinutes}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="totalHoursWorked">Total Hours Worked</Label>
            <Input
              id="totalHoursWorked"
              type="number"
              step="0.01"
              value={formData.totalHoursWorked}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: AttendanceStatus) =>
                handleSelectChange("status", value)
              }
            >
              <SelectTrigger id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(AttendanceStatus).map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2 col-span-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
            />
          </div>
          <div className="col-span-2">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving..."
                : initialData
                ? "Update Record"
                : "Record Attendance"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
