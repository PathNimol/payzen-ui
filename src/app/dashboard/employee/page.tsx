"use client";

import { useEffect, useState } from "react";
import { PageHeader, PageContent } from "@/components/layout/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmployeeController } from "@/lib/api";
import type { EmployeeResponse } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch all employees without filters for simplicity initially
        const response = await EmployeeController.getAllEmployees();
        console.log("Employees API Response:", response); // Log the response

        if (response.success && response.data) {
          setEmployees(response.data.content);
        } else {
          setError(response.message || "Failed to fetch employees.");
          toast.error(response.message || "Failed to fetch employees.");
        }
      } catch (err: any) {
        console.error("Error fetching employees:", err); // Log any errors
        setError(
          err.message ||
            "An unexpected error occurred while fetching employees."
        );
        toast.error(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <>
      <PageHeader>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
            <p className="text-muted-foreground">
              Manage your company's employee records.
            </p>
          </div>
          <Button asChild>
            <Link href="/dashboard/employee/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Employee
            </Link>
          </Button>
        </div>
      </PageHeader>
      <PageContent>
        <Card>
          <CardHeader>
            <CardTitle>Employee List</CardTitle>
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
            ) : employees.length === 0 ? (
              <div className="text-center text-muted-foreground">
                No employees found.
              </div>
            ) : (
              <div className="grid gap-4">
                {employees.map((employee) => (
                  <Link
                    key={employee.employeeId}
                    href={`/dashboard/employee/edit/${employee.employeeId}`}
                  >
                    <Card className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">
                            {employee.firstName} {employee.lastName} (
                            {employee.employeeCode})
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {employee.position} - {employee.department}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Status: {employee.status}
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
