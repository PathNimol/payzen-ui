"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EmployeeStatus,
  Gender,
  type EmployeeRequest,
  type EmployeeResponse,
} from "@/lib/types";
import { Textarea } from "@/components/ui/textarea";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface EmployeeFormProps {
  initialData?: EmployeeResponse | null;
  onSubmit: (data: EmployeeRequest) => Promise<boolean>;
  isSubmitting: boolean;
}

export function EmployeeForm({
  initialData,
  onSubmit,
  isSubmitting,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeRequest>({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: undefined,
    address: "",
    hireDate: "",
    department: "",
    position: "",
    baseSalary: 0,
    status: EmployeeStatus.ACTIVE,
    profileImageUrl: "",
  });

  // Track Date objects for date pickers
  const [dobDate, setDobDate] = useState<Date | null>(null);
  const [hireDateDate, setHireDateDate] = useState<Date | null>(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        employeeCode: initialData.employeeCode || "",
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        phoneNumber: initialData.phoneNumber || "",
        dateOfBirth: initialData.dateOfBirth || "",
        gender: initialData.gender || undefined,
        address: initialData.address || "",
        hireDate: initialData.hireDate || "",
        department: initialData.department || "",
        position: initialData.position || "",
        baseSalary: initialData.baseSalary || 0,
        status: initialData.status || EmployeeStatus.ACTIVE,
        profileImageUrl: initialData.profileImageUrl || "",
      });
      setDobDate(
        initialData.dateOfBirth ? new Date(initialData.dateOfBirth) : null
      );
      setHireDateDate(
        initialData.hireDate ? new Date(initialData.hireDate) : null
      );
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: id === "baseSalary" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSelectChange = (id: keyof EmployeeRequest, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // When a date is picked, update date state and ISO string in form data
  const handleDateChange = (
    id: "dateOfBirth" | "hireDate",
    date: Date | null
  ) => {
    if (id === "dateOfBirth") {
      setDobDate(date);
      setFormData((prev) => ({
        ...prev,
        dateOfBirth: date ? date.toISOString().split("T")[0] : "",
      }));
    } else {
      setHireDateDate(date);
      setFormData((prev) => ({
        ...prev,
        hireDate: date ? date.toISOString().split("T")[0] : "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Employee Code */}
        <div className="grid gap-2">
          <Label htmlFor="employeeCode">Employee Code</Label>
          <Input
            id="employeeCode"
            value={formData.employeeCode}
            onChange={handleChange}
            placeholder="EMP001"
            required
          />
        </div>

        {/* First Name */}
        <div className="grid gap-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
            required
          />
        </div>

        {/* Last Name */}
        <div className="grid gap-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Doe"
            required
          />
        </div>

        {/* Email */}
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john.doe@example.com"
            required
          />
        </div>

        {/* Phone Number */}
        <div className="grid gap-2">
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input
            id="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="123-456-7890"
          />
        </div>

        {/* Date of Birth */}
        <div className="grid gap-2">
          <Label htmlFor="dateOfBirth">Date of Birth</Label>
          <DatePicker
            selected={dobDate}
            onChange={(date) => handleDateChange("dateOfBirth", date)}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select Date of Birth"
            className="input" // you can apply your input styling class here
            id="dateOfBirth"
            maxDate={new Date()}
            isClearable
            showYearDropdown
            scrollableYearDropdown
          />
        </div>

        {/* Gender */}
        <div className="grid gap-2">
          <Label htmlFor="gender">Gender</Label>
          <Select
            value={formData.gender}
            onValueChange={(value) => handleSelectChange("gender", value)}
          >
            <SelectTrigger id="gender">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={Gender.MALE}>Male</SelectItem>
              <SelectItem value={Gender.FEMALE}>Female</SelectItem>
              <SelectItem value={Gender.OTHER}>Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Department */}
        <div className="grid gap-2">
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Engineering"
            required
          />
        </div>

        {/* Position */}
        <div className="grid gap-2">
          <Label htmlFor="position">Position</Label>
          <Input
            id="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="Software Engineer"
            required
          />
        </div>

        {/* Base Salary */}
        <div className="grid gap-2">
          <Label htmlFor="baseSalary">Base Salary</Label>
          <Input
            id="baseSalary"
            type="number"
            value={formData.baseSalary}
            onChange={handleChange}
            placeholder="60000"
            required
          />
        </div>

        {/* Hire Date */}
        <div className="grid gap-2">
          <Label htmlFor="hireDate">Hire Date</Label>
          <DatePicker
            selected={hireDateDate}
            onChange={(date) => handleDateChange("hireDate", date)}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select Hire Date"
            className="input"
            id="hireDate"
            maxDate={new Date()}
            isClearable
            showYearDropdown
            scrollableYearDropdown
          />
        </div>

        {/* Status */}
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={formData.status}
            onValueChange={(value) => handleSelectChange("status", value)}
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={EmployeeStatus.ACTIVE}>Active</SelectItem>
              <SelectItem value={EmployeeStatus.INACTIVE}>Inactive</SelectItem>
              <SelectItem value={EmployeeStatus.ON_LEAVE}>On Leave</SelectItem>
              <SelectItem value={EmployeeStatus.TERMINATED}>
                Terminated
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Address */}
      <div className="grid gap-2">
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="123 Main St, Anytown, USA"
        />
      </div>

      {/* Profile Image URL */}
      <div className="grid gap-2">
        <Label htmlFor="profileImageUrl">Profile Image URL</Label>
        <Input
          id="profileImageUrl"
          value={formData.profileImageUrl}
          onChange={handleChange}
          placeholder="/placeholder?height=100&width=100"
        />
      </div>

      {/* Submit Button */}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}
