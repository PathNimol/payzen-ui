"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hook/use-auth";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardStats } from "@/lib/types";
import { DashboardController } from "@/lib/api";
import { toast } from "sonner";
import { DollarSign, Users, FileText, CalendarCheck } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  const { isAuthenticated, isAdmin, user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      const fetchStats = async () => {
        setLoading(true);
        try {
          const response = await DashboardController.getDashboardStats();
          if (response.success) {
            setStats(response.data);
          } else {
            toast.error(response.message || "Failed to fetch dashboard stats.");
          }
        } catch (error: any) {
          toast.error(error.message || "Failed to fetch dashboard stats.");
        } finally {
          setLoading(false);
        }
      };
      fetchStats();
    } else if (isAuthenticated && !isAdmin) {
      setLoading(false); // No specific stats for regular users yet
    }
  }, [isAuthenticated, isAdmin]);

  if (!isAuthenticated) {
    return null; // Redirect handled by root page
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
          <div className="flex items-center">
            <h1 className="font-semibold text-lg md:text-2xl">Dashboard</h1>
            <SidebarTrigger className="ml-auto" />
          </div>

          {loading && isAdmin ? (
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div className="h-4 w-24 rounded bg-gray-200"></div>
                    <div className="h-4 w-4 rounded-full bg-gray-200"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-8 w-3/4 rounded bg-gray-200 mb-2"></div>
                    <div className="h-3 w-1/2 rounded bg-gray-200"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : isAdmin && stats ? (
            <>
              <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Employees
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {stats.totalEmployees}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {stats.activeEmployees} Active, {stats.onLeaveEmployees}{" "}
                      On Leave
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Payslips Generated
                    </CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {stats.totalPayslipsGenerated}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Avg. ${stats.averagePayslipAmount.toFixed(2)} per payslip
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Net Salary Paid
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${stats.totalNetSalaryPaid.toFixed(2)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Across all generated payslips
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Today's Attendance
                    </CardTitle>
                    <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {stats.presentToday} Present
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {stats.absentToday} Absent
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Additional cards or content */}
            </>
          ) : (
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Welcome, {user?.firstName}!</CardTitle>
                <CardDescription>
                  This is your personal dashboard. Use the sidebar to navigate
                  to your payslips and attendance records.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  As a regular user, you have limited access to management
                  functions.
                </p>
                <Separator className="my-4" />
                <div className="grid gap-2">
                  <p className="font-medium">Quick Links:</p>
                  <ul className="list-disc list-inside text-sm">
                    <li>
                      <a
                        href="/dashboard/my-payslips"
                        className="underline text-blue-600 hover:text-blue-800"
                      >
                        View My Payslips
                      </a>
                    </li>
                    <li>
                      <a
                        href="/dashboard/my-attendance"
                        className="underline text-blue-600 hover:text-blue-800"
                      >
                        Manage My Attendance
                      </a>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
