"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/employee/employee-form";
import { PageHeader, PageContent } from "@/components/layout/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { EmployeeController } from "@/lib/api";
import type { EmployeeRequest, EmployeeResponse } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditEmployeePage() {
  const { id } = useParams();
  const employeeId = Array.isArray(id) ? id[0] : id;
  const router = useRouter();
  const [employee, setEmployee] = useState<EmployeeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      console.log("EditEmployeePage: Current ID from URL params:", id); // Log the raw ID
      console.log("EditEmployeePage: Processed employeeId:", employeeId); // Log the processed ID

      if (!employeeId) {
        console.log(
          "EditEmployeePage: Employee ID is undefined or null, setting loading to false and returning."
        );
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const response = await EmployeeController.getEmployeeById(employeeId);
        console.log(
          "EditEmployeePage: API Response for getEmployeeById:",
          response
        ); // Log the full API response

        if (response.success && response.data) {
          setEmployee(response.data);
          console.log(
            "EditEmployeePage: Successfully fetched employee:",
            response.data
          ); // Log the fetched employee data
        } else {
          console.error(
            "EditEmployeePage: Failed to fetch employee, message:",
            response.message
          );
          toast.error(response.message || "Failed to fetch employee.");
          router.push("/dashboard/employee");
        }
      } catch (error: any) {
        console.error("EditEmployeePage: Error fetching employee:", error);
        toast.error(error.message || "An unexpected error occurred.");
        router.push("/dashboard/employees");
      } finally {
        setLoading(false);
        console.log("EditEmployeePage: Loading finished.");
      }
    };
    fetchEmployee();
  }, [employeeId, router, id]); // Add 'id' to dependencies for completeness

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
                {Array.from({ length: 10 }).map((_, i) => (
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
  if (!employee) {
    console.log(
      "EditEmployeePage: Employee data is null after loading. Displaying 'Not Found' message."
    );
    return (
      <>
        <PageHeader>
          <h1 className="text-3xl font-bold tracking-tight">
            Employee Not Found
          </h1>
          <p className="text-muted-foreground">
            The employee you are looking for does not exist.
          </p>
        </PageHeader>
        <PageContent>
          <Card>
            <CardContent className="p-6 text-center">
              <p>Could not load employee details.</p>
            </CardContent>
          </Card>
        </PageContent>
      </>
    );
  }
  const handleUpdateEmployee = async (
    data: EmployeeRequest
  ): Promise<boolean> => {
    toast.success("Employee update simulated successfully.");
    router.push("/dashboard/employees");
    return true;
  };
  return (
    <>
      <PageHeader>
        <h1 className="text-3xl font-bold tracking-tight">Edit Employee</h1>
        <p className="text-muted-foreground">
          Update the details for {employee.firstName} {employee.lastName}.
        </p>
      </PageHeader>
      <PageContent>
        <Card>
          <CardHeader>
            <CardTitle>Employee Details</CardTitle>
          </CardHeader>
          <CardContent>
            <EmployeeForm
              initialData={employee}
              onSubmit={handleUpdateEmployee}
              isSubmitting={false}
            />
          </CardContent>
        </Card>
      </PageContent>
    </>
  );
}
