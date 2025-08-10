export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

export enum PayslipStatus {
  DRAFT = "DRAFT",
  GENERATED = "GENERATED",
  APPROVED = "APPROVED",
  PAID = "PAID",
  REJECTED = "REJECTED",
}

export enum EmployeeStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  ON_LEAVE = "ON_LEAVE",
  TERMINATED = "TERMINATED",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

export enum AttendanceStatus {
  PRESENT = "PRESENT",
  ABSENT = "ABSENT",
  ON_LEAVE = "ON_LEAVE",
  LATE = "LATE",
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: AppUserResponse;
}

export interface AppUserRequest {
  firstName?: string;
  lastName?: string;
  email: string;
  password?: string;
  role?: UserRole;
}

export interface AppUserResponse {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
  role: UserRole;
}

export interface ResetRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface EmployeeRequest {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth?: string; // LocalDate
  gender?: Gender;
  address?: string;
  hireDate: string; // LocalDate
  department: string;
  position: string;
  baseSalary: number;
  status?: EmployeeStatus;
  profileImageUrl?: string;
}

export interface EmployeeResponse {
  employeeId: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: Gender;
  address?: string;
  hireDate: string;
  department: string;
  position: string;
  baseSalary: number;
  status: EmployeeStatus;
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PayslipRequest {
  employeeId: string;
  payPeriodStart: string; // LocalDateTime
  payPeriodEnd: string; // LocalDateTime
  baseSalary: number;
  overtimeHours?: number;
  overtimeRate?: number;
  allowances?: number;
  deductions?: number;
  taxDeduction?: number;
  grossSalary?: number;
  netSalary?: number;
  status?: PayslipStatus;
}

export interface PayslipResponse {
  payslipId: string;
  employee: EmployeeResponse;
  payPeriodStart: string;
  payPeriodEnd: string;
  baseSalary: number;
  overtimeHours: number;
  overtimeRate: number;
  overtimePay: number;
  allowances: number;
  deductions: number;
  taxDeduction: number;
  grossSalary: number;
  netSalary: number;
  status: PayslipStatus;
  createdAt: string;
}

export interface AttendanceRequest {
  employeeId: string;
  attendanceDate: string; // LocalDate
  checkInTime?: string; // LocalTime
  checkOutTime?: string; // LocalTime
  breakDurationMinutes?: number;
  totalHoursWorked?: number;
  status?: AttendanceStatus;
  notes?: string;
}

export interface AttendanceResponse {
  attendanceId: string;
  employee: EmployeeResponse;
  attendanceDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  breakDurationMinutes: number;
  totalHoursWorked?: number;
  status: AttendanceStatus;
  notes?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveEmployees: number;
  terminatedEmployees: number;
  totalPayslipsGenerated: number;
  totalNetSalaryPaid: number;
  averagePayslipAmount: number;
  totalAttendanceRecords: number;
  presentToday: number;
  absentToday: number;
  recentActivities: {
    id: string;
    type: string;
    description: string;
    timestamp: string;
  }[];
}
