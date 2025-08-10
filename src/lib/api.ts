import {
  type AuthRequest,
  type AuthResponse,
  type ApiResponse,
  type AppUserResponse,
  type AppUserRequest,
  type ResetRequest,
  type EmployeeRequest,
  type EmployeeResponse,
  type Page,
  type PayslipResponse,
  PayslipStatus,
  type AttendanceRequest,
  type AttendanceResponse,
  AttendanceStatus,
  type DashboardStats,
  EmployeeStatus,
  UserRole,
  Gender,
} from "./types";
import { v4 as uuidv4 } from "uuid";

// --- Mock Data Storage (localStorage) ---
const MOCK_USERS_KEY = "payzen_mock_users";
const MOCK_EMPLOYEES_KEY = "payzen_mock_employees";
const MOCK_PAYSLIPS_KEY = "payzen_mock_payslips";
const MOCK_ATTENDANCE_KEY = "payzen_mock_attendance";
const MOCK_AUTH_TOKEN_KEY = "payzen_auth_token";
const MOCK_CURRENT_USER_KEY = "payzen_current_user";
const MOCK_OTPS_KEY = "payzen_mock_otps";

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
}

function storeOtp(email: string, otp: string) {
  if (typeof window !== "undefined") {
    const otps = JSON.parse(localStorage.getItem(MOCK_OTPS_KEY) || "{}");
    otps[email] = otp;
    localStorage.setItem(MOCK_OTPS_KEY, JSON.stringify(otps));
  }
}

function getStoredOtp(email: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  const otps = JSON.parse(localStorage.getItem(MOCK_OTPS_KEY) || "{}");
  return otps[email];
}

function clearStoredOtp(email: string) {
  if (typeof window !== "undefined") {
    const otps = JSON.parse(localStorage.getItem(MOCK_OTPS_KEY) || "{}");
    delete otps[email];
    localStorage.setItem(MOCK_OTPS_KEY, JSON.stringify(otps));
  }
}

function getMockUsers(): AppUserResponse[] {
  if (typeof window === "undefined") return [];
  const storedData = localStorage.getItem(MOCK_USERS_KEY);
  let users: AppUserResponse[] = [];
  if (storedData) {
    try {
      users = JSON.parse(storedData);
    } catch (e) {
      console.error("Error parsing mock users from localStorage:", e);
      users = []; // Fallback to empty array if parsing fails
    }
  }

  if (!Array.isArray(users) || users.length === 0) {
    console.log("Seeding initial mock users...");
    const initialUsers: AppUserResponse[] = [
      {
        userId: uuidv4(),
        firstName: "Admin",
        lastName: "User",
        email: "admin@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.ADMIN,
      },
      {
        userId: uuidv4(),
        firstName: "Regular",
        lastName: "User",
        email: "user@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Manager",
        lastName: "One",
        email: "manager1@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.ADMIN,
      },
      {
        userId: uuidv4(),
        firstName: "Employee",
        lastName: "A",
        email: "employeea@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Employee",
        lastName: "B",
        email: "employeeb@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Test",
        lastName: "User",
        email: "test@example.com",
        isVerified: false, // Example unverified user
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Finance",
        lastName: "Lead",
        email: "finance@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.ADMIN,
      },
      {
        userId: uuidv4(),
        firstName: "HR",
        lastName: "Assistant",
        email: "hr.assistant@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Sales",
        lastName: "Rep",
        email: "sales.rep@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
      {
        userId: uuidv4(),
        firstName: "Support",
        lastName: "Agent",
        email: "support@example.com",
        isVerified: true,
        createdAt: new Date().toISOString(),
        role: UserRole.USER,
      },
    ];
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  }
  return users;
}

function setMockUsers(users: AppUserResponse[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
  }
}

function getMockEmployees(): EmployeeResponse[] {
  if (typeof window === "undefined") return [];
  const storedData = localStorage.getItem(MOCK_EMPLOYEES_KEY);
  let employees: EmployeeResponse[] = [];
  if (storedData) {
    try {
      employees = JSON.parse(storedData);
    } catch (e) {
      console.error("Error parsing mock employees from localStorage:", e);
      employees = [];
    }
  }

  if (!Array.isArray(employees) || employees.length === 0) {
    console.log("Seeding initial mock employees...");
    const initialEmployees: EmployeeResponse[] = [
      {
        employeeId: uuidv4(),
        employeeCode: "EMP001",
        firstName: "Alice",
        lastName: "Smith",
        email: "alice.smith@example.com",
        phoneNumber: "111-222-3333",
        dateOfBirth: "1990-01-15",
        gender: Gender.FEMALE,
        address: "123 Main St, Anytown",
        hireDate: "2020-03-01",
        department: "HR",
        position: "HR Manager",
        baseSalary: 60000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2020-03-01").toISOString(),
        updatedAt: new Date("2020-03-01").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP002",
        firstName: "Bob",
        lastName: "Johnson",
        email: "bob.johnson@example.com",
        phoneNumber: "444-555-6666",
        dateOfBirth: "1985-07-20",
        gender: Gender.MALE,
        address: "456 Oak Ave, Anytown",
        hireDate: "2018-06-10",
        department: "Engineering",
        position: "Software Engineer",
        baseSalary: 80000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2018-06-10").toISOString(),
        updatedAt: new Date("2018-06-10").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP003",
        firstName: "Charlie",
        lastName: "Brown",
        email: "charlie.brown@example.com",
        phoneNumber: "777-888-9999",
        dateOfBirth: "1992-11-05",
        gender: Gender.MALE,
        address: "789 Pine Ln, Anytown",
        hireDate: "2021-01-01",
        department: "Marketing",
        position: "Marketing Specialist",
        baseSalary: 55000,
        status: EmployeeStatus.ON_LEAVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2021-01-01").toISOString(),
        updatedAt: new Date("2021-01-01").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP004",
        firstName: "Diana",
        lastName: "Prince",
        email: "diana.prince@example.com",
        phoneNumber: "222-333-4444",
        dateOfBirth: "1988-03-10",
        gender: Gender.FEMALE,
        address: "101 Amazon Way, Themyscira",
        hireDate: "2019-09-15",
        department: "Sales",
        position: "Sales Director",
        baseSalary: 95000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2019-09-15").toISOString(),
        updatedAt: new Date("2019-09-15").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP005",
        firstName: "Eve",
        lastName: "Adams",
        email: "eve.adams@example.com",
        phoneNumber: "555-666-7777",
        dateOfBirth: "1995-08-25",
        gender: Gender.FEMALE,
        address: "202 Garden Rd, Eden",
        hireDate: "2022-02-20",
        department: "HR",
        position: "HR Coordinator",
        baseSalary: 45000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2022-02-20").toISOString(),
        updatedAt: new Date("2022-02-20").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP006",
        firstName: "Frank",
        lastName: "White",
        email: "frank.white@example.com",
        phoneNumber: "888-999-0000",
        dateOfBirth: "1980-12-01",
        gender: Gender.MALE,
        address: "303 Cloud St, Skyville",
        hireDate: "2017-04-01",
        department: "Engineering",
        position: "Senior Engineer",
        baseSalary: 110000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2017-04-01").toISOString(),
        updatedAt: new Date("2017-04-01").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP007",
        firstName: "Grace",
        lastName: "Kelly",
        email: "grace.kelly@example.com",
        phoneNumber: "123-987-6543",
        dateOfBirth: "1993-06-18",
        gender: Gender.FEMALE,
        address: "404 Ocean Blvd, Seaville",
        hireDate: "2023-01-05",
        department: "Marketing",
        position: "Digital Marketer",
        baseSalary: 58000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2023-01-05").toISOString(),
        updatedAt: new Date("2023-01-05").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP008",
        firstName: "Henry",
        lastName: "Ford",
        email: "henry.ford@example.com",
        phoneNumber: "321-654-9870",
        dateOfBirth: "1975-04-22",
        gender: Gender.MALE,
        address: "505 Factory Rd, Industville",
        hireDate: "2015-11-11",
        department: "Operations",
        position: "Operations Manager",
        baseSalary: 100000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2015-11-11").toISOString(),
        updatedAt: new Date("2015-11-11").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP009",
        firstName: "Ivy",
        lastName: "Green",
        email: "ivy.green@example.com",
        phoneNumber: "654-321-0987",
        dateOfBirth: "1998-09-03",
        gender: Gender.FEMALE,
        address: "606 Forest Path, Woodside",
        hireDate: "2023-07-01",
        department: "Sales",
        position: "Sales Associate",
        baseSalary: 48000,
        status: EmployeeStatus.ACTIVE,
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2023-07-01").toISOString(),
        updatedAt: new Date("2023-07-01").toISOString(),
      },
      {
        employeeId: uuidv4(),
        employeeCode: "EMP010",
        firstName: "Jack",
        lastName: "Black",
        email: "jack.black@example.com",
        phoneNumber: "987-012-3456",
        dateOfBirth: "1982-02-29",
        gender: Gender.MALE,
        address: "707 Rock St, Music City",
        hireDate: "2016-05-01",
        department: "IT",
        position: "IT Support Specialist",
        baseSalary: 65000,
        status: EmployeeStatus.INACTIVE, // Example inactive employee
        profileImageUrl: "/placeholder?height=100&width=100",
        createdAt: new Date("2016-05-01").toISOString(),
        updatedAt: new Date("2016-05-01").toISOString(),
      },
    ];
    localStorage.setItem(MOCK_EMPLOYEES_KEY, JSON.stringify(initialEmployees));
    return initialEmployees;
  }
  return employees;
}

function setMockEmployees(employees: EmployeeResponse[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(MOCK_EMPLOYEES_KEY, JSON.stringify(employees));
  }
}

function getMockPayslips(): PayslipResponse[] {
  if (typeof window === "undefined") return [];
  const storedData = localStorage.getItem(MOCK_PAYSLIPS_KEY);
  let payslips: PayslipResponse[] = [];
  if (storedData) {
    try {
      payslips = JSON.parse(storedData);
    } catch (e) {
      console.error("Error parsing mock payslips from localStorage:", e);
      payslips = [];
    }
  }

  if (!Array.isArray(payslips) || payslips.length === 0) {
    console.log("Seeding initial mock payslips...");
    const employees = getMockEmployees(); // Ensure employees are seeded first
    const initialPayslips: PayslipResponse[] = [];

    const generateSinglePayslip = (
      employee: EmployeeResponse,
      monthOffset: number
    ): PayslipResponse => {
      const date = new Date();
      date.setMonth(date.getMonth() - monthOffset);
      const year = date.getFullYear();
      const month = date.getMonth() + 1; // getMonth() is 0-indexed
      const payPeriodStart = `${year}-${String(month).padStart(
        2,
        "0"
      )}-01T00:00:00`;
      const payPeriodEnd = `${year}-${String(month).padStart(
        2,
        "0"
      )}-28T23:59:59`; // Simplified end date

      const baseSalary = employee.baseSalary;
      const overtimeHours = Math.floor(Math.random() * 10); // Mock 0-9 hours
      const overtimeRate = baseSalary / (160 * 1.5); // 1.5x hourly rate (assuming 160 working hours/month)
      const overtimePay = Number.parseFloat(
        (overtimeHours * overtimeRate).toFixed(2)
      );
      const allowances = Number.parseFloat((baseSalary * 0.08).toFixed(2)); // Mock 8% of base salary
      const deductions = Number.parseFloat((baseSalary * 0.03).toFixed(2)); // Mock 3% of base salary
      const taxDeduction = Number.parseFloat((baseSalary * 0.12).toFixed(2)); // Mock 12% of base salary
      const grossSalary = Number.parseFloat(
        (baseSalary + overtimePay + allowances).toFixed(2)
      );
      const netSalary = Number.parseFloat(
        (grossSalary - deductions - taxDeduction).toFixed(2)
      );

      return {
        payslipId: uuidv4(),
        employee: employee,
        payPeriodStart,
        payPeriodEnd,
        baseSalary,
        overtimeHours,
        overtimeRate,
        overtimePay,
        allowances,
        deductions,
        taxDeduction,
        grossSalary,
        netSalary,
        status: PayslipStatus.GENERATED,
        createdAt: new Date().toISOString(),
      };
    };

    // Generate at least 10 payslips
    for (let i = 0; i < 10; i++) {
      const employee = employees[i % employees.length]; // Cycle through available employees
      initialPayslips.push(
        generateSinglePayslip(employee, Math.floor(i / employees.length))
      ); // Vary month
    }

    localStorage.setItem(MOCK_PAYSLIPS_KEY, JSON.stringify(initialPayslips));
    return initialPayslips;
  }
  return payslips;
}

function setMockPayslips(payslips: PayslipResponse[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(MOCK_PAYSLIPS_KEY, JSON.stringify(payslips));
  }
}

function getMockAttendance(): AttendanceResponse[] {
  if (typeof window === "undefined") return [];
  const storedData = localStorage.getItem(MOCK_ATTENDANCE_KEY);
  let attendance: AttendanceResponse[] = [];
  if (storedData) {
    try {
      attendance = JSON.parse(storedData);
    } catch (e) {
      console.error("Error parsing mock attendance from localStorage:", e);
      attendance = [];
    }
  }

  if (!Array.isArray(attendance) || attendance.length === 0) {
    console.log("Seeding initial mock attendance records...");
    const employees = getMockEmployees(); // Ensure employees are seeded first
    const initialAttendance: AttendanceResponse[] = [];

    const generateSingleAttendance = (
      employee: EmployeeResponse,
      dayOffset: number
    ): AttendanceResponse => {
      const date = new Date();
      date.setDate(date.getDate() - dayOffset);
      const attendanceDate = date.toISOString().split("T")[0];
      const checkInTime = "09:00:00";
      const checkOutTime = "17:00:00";
      const totalHoursWorked = 8.0;
      const status = AttendanceStatus.PRESENT;

      return {
        attendanceId: uuidv4(),
        employee: employee,
        attendanceDate,
        checkInTime,
        checkOutTime,
        breakDurationMinutes: 60,
        totalHoursWorked,
        status,
        notes: "Regular work day",
        createdAt: new Date().toISOString(),
      };
    };

    // Generate at least 10 attendance records
    for (let i = 0; i < 10; i++) {
      const employee = employees[i % employees.length]; // Cycle through available employees
      initialAttendance.push(generateSingleAttendance(employee, i)); // Vary day
    }

    localStorage.setItem(
      MOCK_ATTENDANCE_KEY,
      JSON.stringify(initialAttendance)
    );
    return initialAttendance;
  }
  return attendance;
}

function setMockAttendance(attendance: AttendanceResponse[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(MOCK_ATTENDANCE_KEY, JSON.stringify(attendance));
  }
}

// --- AuthController Mock ---
export const AuthController = {
  async login(request: AuthRequest): Promise<ApiResponse<AuthResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const users = getMockUsers();
    const user = users.find((u) => u.email === request.email && u.isVerified);
    if (!user) {
      return {
        success: false,
        message: "Invalid credentials or unverified email.",
        data: null as any,
      };
    }
    // Mock password check (in a real app, hash and compare)
    // For this mock, we assume a fixed password "password" for all seeded users
    if (request.password !== "password") {
      return {
        success: false,
        message: "Invalid credentials.",
        data: null as any,
      };
    }
    const token = `mock-jwt-token-${user.userId}`;
    if (typeof window !== "undefined") {
      localStorage.setItem(MOCK_AUTH_TOKEN_KEY, token);
      localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(user));
    }
    return {
      success: true,
      message: "Login successful!",
      data: { token, user },
    };
  },

  async register(
    request: AppUserRequest
  ): Promise<ApiResponse<AppUserResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const users = getMockUsers();
    if (users.some((u) => u.email === request.email)) {
      return {
        success: false,
        message: "Email already registered.",
        data: null as any,
      };
    }
    const newUser: AppUserResponse = {
      userId: uuidv4(),
      firstName: request.firstName || "New",
      lastName: request.lastName || "User",
      email: request.email,
      isVerified: false, // New users are unverified by default
      createdAt: new Date().toISOString(),
      role: request.role || UserRole.USER,
    };
    setMockUsers([...users, newUser]);
    const otp = generateOtp();
    storeOtp(newUser.email, otp);
    console.log(`Mock OTP for ${newUser.email}: ${otp}`); // Log OTP for testing
    return {
      success: true,
      message:
        "Registration successful! Please verify your email (check console for OTP).",
      data: newUser,
    };
  },

  async verify(email: string, otpCode: string): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const storedOtp = getStoredOtp(email);
    if (storedOtp === otpCode) {
      const users = getMockUsers();
      const userIndex = users.findIndex((u) => u.email === email);
      if (userIndex !== -1) {
        users[userIndex].isVerified = true;
        setMockUsers(users);
        clearStoredOtp(email);
        return {
          success: true,
          message: "Email verified successfully!",
          data: {},
        };
      }
    }
    return { success: false, message: "Invalid OTP or email.", data: {} };
  },

  async resend(email: string): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const users = getMockUsers();
    const user = users.find((u) => u.email === email);
    if (!user) {
      return { success: false, message: "User not found.", data: {} };
    }
    const otp = generateOtp();
    storeOtp(email, otp);
    console.log(`Mock OTP for ${email}: ${otp}`); // Log OTP for testing
    return {
      success: true,
      message: "New OTP sent successfully (check console).",
      data: {},
    };
  },

  async verifyEmail(email: string): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const users = getMockUsers();
    const user = users.find((u) => u.email === email);
    if (!user) {
      return { success: false, message: "User not found.", data: {} };
    }
    const otp = generateOtp();
    storeOtp(email, otp);
    console.log(`Mock OTP for ${email}: ${otp}`); // Log OTP for testing
    return {
      success: true,
      message: "Verification email sent (check console for OTP).",
      data: {},
    };
  },

  async verifyForgot(email: string, otp: string): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const storedOtp = getStoredOtp(email);
    if (storedOtp === otp) {
      clearStoredOtp(email);
      return {
        success: true,
        message: "OTP verified for password reset.",
        data: {},
      };
    }
    return { success: false, message: "Invalid OTP.", data: {} };
  },

  async resetPassword(request: ResetRequest): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    const users = getMockUsers();
    const userIndex = users.findIndex((u) => u.email === request.email);
    if (userIndex !== -1) {
      // In a real app, hash the new password
      // For mock, we just assume it's updated. AppUserResponse doesn't store password.
      setMockUsers(users);
      return {
        success: true,
        message: "Password reset successfully!",
        data: {},
      };
    }
    return { success: false, message: "User not found.", data: {} };
  },
};

// --- EmployeeController (Uses Mock Data) ---
export const EmployeeController = {
  async createEmployee(
    request: EmployeeRequest
  ): Promise<ApiResponse<EmployeeResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    if (
      employees.some(
        (e) =>
          e.email === request.email || e.employeeCode === request.employeeCode
      )
    ) {
      return {
        success: false,
        message: "Employee with this email or code already exists.",
        data: null as any,
      };
    }
    const newEmployee: EmployeeResponse = {
      employeeId: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: EmployeeStatus.ACTIVE,
      profileImageUrl: "/placeholder?height=100&width=100",
      ...request,
      baseSalary: Number(request.baseSalary), // Ensure number type
    };
    setMockEmployees([...employees, newEmployee]);
    return {
      success: true,
      message: "Employee created successfully!",
      data: newEmployee,
    };
  },

  async getEmployeeById(
    employeeId: string
  ): Promise<ApiResponse<EmployeeResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const employee = employees.find((e) => e.employeeId === employeeId);
    if (!employee) {
      return {
        success: false,
        message: "Employee not found.",
        data: null as any,
      };
    }
    return { success: true, message: "Employee found.", data: employee };
  },

  async updateEmployee(
    employeeId: string,
    request: EmployeeRequest
  ): Promise<ApiResponse<EmployeeResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const index = employees.findIndex((e) => e.employeeId === employeeId);
    if (index === -1) {
      return {
        success: false,
        message: "Employee not found.",
        data: null as any,
      };
    }
    const updatedEmployee: EmployeeResponse = {
      ...employees[index],
      ...request,
      baseSalary: Number(request.baseSalary), // Ensure number type
      updatedAt: new Date().toISOString(),
    };
    employees[index] = updatedEmployee;
    setMockEmployees(employees);
    return {
      success: true,
      message: "Employee updated successfully!",
      data: updatedEmployee,
    };
  },

  async deleteEmployee(employeeId: string): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const newEmployees = employees.filter((e) => e.employeeId !== employeeId);
    if (newEmployees.length === employees.length) {
      return { success: false, message: "Employee not found.", data: {} };
    }
    setMockEmployees(newEmployees);
    return {
      success: true,
      message: "Employee deleted successfully!",
      data: {},
    };
  },

  async getAllEmployees(
    name?: string,
    department?: string,
    status?: EmployeeStatus,
    page = 0,
    size = 10,
    sortBy = "createdAt",
    sortDir = "desc"
  ): Promise<ApiResponse<Page<EmployeeResponse>>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let employees = getMockEmployees();
    // Apply filters
    if (name) {
      employees = employees.filter(
        (e) =>
          e.firstName.toLowerCase().includes(name.toLowerCase()) ||
          e.lastName.toLowerCase().includes(name.toLowerCase())
      );
    }
    if (department) {
      employees = employees.filter((e) => e.department === department);
    }
    if (status) {
      employees = employees.filter((e) => e.status === status);
    }
    // Apply sorting (basic mock)
    employees.sort((a, b) => {
      const valA = (a as any)[sortBy];
      const valB = (b as any)[sortBy];
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    // Apply pagination
    const start = page * size;
    const end = start + size;
    const content = employees.slice(start, end);
    const totalElements = employees.length;
    const totalPages = Math.ceil(totalElements / size);
    return {
      success: true,
      message: "Employees retrieved successfully.",
      data: {
        content,
        pageable: {
          pageNumber: page,
          pageSize: size,
          sort: { empty: false, sorted: true, unsorted: false },
          offset: start,
          paged: true,
          unpaged: false,
        },
        last: page >= totalPages - 1,
        totalPages,
        totalElements,
        size,
        number: page,
        sort: { empty: false, sorted: true, unsorted: false },
        first: page === 0,
        numberOfElements: content.length,
        empty: content.length === 0,
      },
    };
  },

  async getEmployeeCountByStatus(): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const counts = employees.reduce((acc, emp) => {
      acc[emp.status] = (acc[emp.status] || 0) + 1;
      return acc;
    }, {} as Record<EmployeeStatus, number>);
    return {
      success: true,
      message: "Employee counts by status.",
      data: counts,
    };
  },

  async updateEmployeeStatus(
    employeeId: string,
    status: EmployeeStatus
  ): Promise<ApiResponse<EmployeeResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const index = employees.findIndex((e) => e.employeeId === employeeId);
    if (index === -1) {
      return {
        success: false,
        message: "Employee not found.",
        data: null as any,
      };
    }
    employees[index].status = status;
    employees[index].updatedAt = new Date().toISOString();
    setMockEmployees(employees);
    return {
      success: true,
      message: "Employee status updated.",
      data: employees[index],
    };
  },
};

// --- PayslipController (Uses Mock Data) ---
export const PayslipController = {
  async generatePayslip(
    employeeId: string,
    payPeriodStart: string,
    payPeriodEnd: string
  ): Promise<ApiResponse<PayslipResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const employee = employees.find((e) => e.employeeId === employeeId);
    if (!employee) {
      return {
        success: false,
        message: "Employee not found.",
        data: null as any,
      };
    }
    const baseSalary = employee.baseSalary;
    const overtimeHours = Math.floor(Math.random() * 20); // Mock 0-19 hours
    const overtimeRate = baseSalary / (160 * 1.5); // 1.5x hourly rate (assuming 160 working hours/month)
    const overtimePay = overtimeHours * overtimeRate;
    const allowances = baseSalary * 0.1; // Mock 10% of base salary
    const deductions = baseSalary * 0.05; // Mock 5% of base salary
    const taxDeduction = baseSalary * 0.15; // Mock 15% of base salary
    const grossSalary = baseSalary + overtimePay + allowances;
    const netSalary = grossSalary - deductions - taxDeduction;
    const newPayslip: PayslipResponse = {
      payslipId: uuidv4(),
      employee: employee,
      payPeriodStart,
      payPeriodEnd,
      baseSalary,
      overtimeHours,
      overtimeRate,
      overtimePay,
      allowances,
      deductions,
      taxDeduction,
      grossSalary,
      netSalary,
      status: PayslipStatus.GENERATED,
      createdAt: new Date().toISOString(),
    };
    const payslips = getMockPayslips();
    setMockPayslips([...payslips, newPayslip]);
    return {
      success: true,
      message: "Payslip generated successfully!",
      data: newPayslip,
    };
  },

  async getPayslipById(
    payslipId: string
  ): Promise<ApiResponse<PayslipResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const payslips = getMockPayslips();
    const payslip = payslips.find((p) => p.payslipId === payslipId);
    if (!payslip) {
      return {
        success: false,
        message: "Payslip not found.",
        data: null as any,
      };
    }
    return { success: true, message: "Payslip found.", data: payslip };
  },

  async getPayslips(
    employeeId?: string,
    startDate?: string,
    endDate?: string,
    status?: PayslipStatus,
    page = 0,
    size = 10,
    sortBy = "createdAt",
    sortDir = "desc"
  ): Promise<ApiResponse<Page<PayslipResponse>>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let payslips = getMockPayslips();
    // Apply filters
    if (employeeId) {
      payslips = payslips.filter((p) => p.employee.employeeId === employeeId);
    }
    if (startDate) {
      payslips = payslips.filter(
        (p) => new Date(p.payPeriodStart) >= new Date(startDate)
      );
    }
    if (endDate) {
      payslips = payslips.filter(
        (p) => new Date(p.payPeriodEnd) <= new Date(endDate)
      );
    }
    if (status) {
      payslips = payslips.filter((p) => p.status === status);
    }
    // Apply sorting (basic mock)
    payslips.sort((a, b) => {
      const valA = (a as any)[sortBy];
      const valB = (b as any)[sortBy];
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    // Apply pagination
    const start = page * size;
    const end = start + size;
    const content = payslips.slice(start, end);
    const totalElements = payslips.length;
    const totalPages = Math.ceil(totalElements / size);
    return {
      success: true,
      message: "Payslips retrieved successfully.",
      data: {
        content,
        pageable: {
          pageNumber: page,
          pageSize: size,
          sort: { empty: false, sorted: true, unsorted: false },
          offset: start,
          paged: true,
          unpaged: false,
        },
        last: page >= totalPages - 1,
        totalPages,
        totalElements,
        size,
        number: page,
        sort: { empty: false, sorted: true, unsorted: false },
        first: page === 0,
        numberOfElements: content.length,
        empty: content.length === 0,
      },
    };
  },

  async getEmployeePayslips(
    employeeId: string
  ): Promise<ApiResponse<PayslipResponse[]>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const payslips = getMockPayslips().filter(
      (p) => p.employee.employeeId === employeeId
    );
    return {
      success: true,
      message: "Employee payslips retrieved.",
      data: payslips,
    };
  },

  async updatePayslipStatus(
    payslipId: string,
    status: PayslipStatus
  ): Promise<ApiResponse<PayslipResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const payslips = getMockPayslips();
    const index = payslips.findIndex((p) => p.payslipId === payslipId);
    if (index === -1) {
      return {
        success: false,
        message: "Payslip not found.",
        data: null as any,
      };
    }
    payslips[index].status = status;
    setMockPayslips(payslips);
    return {
      success: true,
      message: "Payslip status updated.",
      data: payslips[index],
    };
  },

  async generateBulkPayslips(
    payPeriodStart: string,
    payPeriodEnd: string,
    department?: string
  ): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Longer for bulk
    let employees = getMockEmployees();
    if (department) {
      employees = employees.filter((e) => e.department === department);
    }
    const newPayslips: PayslipResponse[] = [];
    for (const employee of employees) {
      const baseSalary = employee.baseSalary;
      const overtimeHours = Math.floor(Math.random() * 20); // Mock 0-19 hours
      const overtimeRate = baseSalary / (160 * 1.5); // 1.5x hourly rate (assuming 160 working hours/month)
      const overtimePay = overtimeHours * overtimeRate;
      const allowances = baseSalary * 0.1; // Mock 10% of base salary
      const deductions = baseSalary * 0.05; // Mock 5% of base salary
      const taxDeduction = baseSalary * 0.15; // Mock 15% of base salary
      const grossSalary = baseSalary + overtimePay + allowances;
      const netSalary = grossSalary - deductions - taxDeduction;
      newPayslips.push({
        payslipId: uuidv4(),
        employee: employee,
        payPeriodStart,
        payPeriodEnd,
        baseSalary,
        overtimeHours,
        overtimeRate,
        overtimePay,
        allowances,
        deductions,
        taxDeduction,
        grossSalary,
        netSalary,
        status: PayslipStatus.GENERATED,
        createdAt: new Date().toISOString(),
      });
    }
    const currentPayslips = getMockPayslips();
    setMockPayslips([...currentPayslips, ...newPayslips]);
    return {
      success: true,
      message: `${newPayslips.length} payslips generated successfully!`,
      data: {},
    };
  },

  async getPayslipSummary(
    startDate?: string,
    endDate?: string
  ): Promise<ApiResponse<Object>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let payslips = getMockPayslips();
    if (startDate) {
      payslips = payslips.filter(
        (p) => new Date(p.payPeriodStart) >= new Date(startDate)
      );
    }
    if (endDate) {
      payslips = payslips.filter(
        (p) => new Date(p.payPeriodEnd) <= new Date(endDate)
      );
    }
    const totalNetSalary = payslips.reduce((sum, p) => sum + p.netSalary, 0);
    const totalGrossSalary = payslips.reduce(
      (sum, p) => sum + p.grossSalary,
      0
    );
    const totalTaxDeduction = payslips.reduce(
      (sum, p) => sum + p.taxDeduction,
      0
    );
    const totalPayslips = payslips.length;
    return {
      success: true,
      message: "Payslip summary retrieved.",
      data: {
        totalNetSalary,
        totalGrossSalary,
        totalTaxDeduction,
        totalPayslips,
      },
    };
  },
};

// --- AttendanceController (Uses Mock Data) ---
export const AttendanceController = {
  async recordAttendance(
    request: AttendanceRequest
  ): Promise<ApiResponse<AttendanceResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const employees = getMockEmployees();
    const employee = employees.find((e) => e.employeeId === request.employeeId);
    if (!employee) {
      return {
        success: false,
        message: "Employee not found.",
        data: null as any,
      };
    }
    const newAttendance: AttendanceResponse = {
      attendanceId: uuidv4(),
      employee: employee,
      createdAt: new Date().toISOString(),
      status: AttendanceStatus.PRESENT,
      breakDurationMinutes: request.breakDurationMinutes || 0,
      ...request,
    };
    const attendanceRecords = getMockAttendance();
    setMockAttendance([...attendanceRecords, newAttendance]);
    return {
      success: true,
      message: "Attendance recorded successfully!",
      data: newAttendance,
    };
  },

  async getAttendanceById(
    attendanceId: string
  ): Promise<ApiResponse<AttendanceResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const attendanceRecords = getMockAttendance();
    const record = attendanceRecords.find(
      (a) => a.attendanceId === attendanceId
    );
    if (!record) {
      return {
        success: false,
        message: "Attendance record not found.",
        data: null as any,
      };
    }
    return { success: true, message: "Attendance record found.", data: record };
  },

  async updateAttendance(
    attendanceId: string,
    request: AttendanceRequest
  ): Promise<ApiResponse<AttendanceResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const attendanceRecords = getMockAttendance();
    const index = attendanceRecords.findIndex(
      (a) => a.attendanceId === attendanceId
    );
    if (index === -1) {
      return {
        success: false,
        message: "Attendance record not found.",
        data: null as any,
      };
    }
    const updatedRecord: AttendanceResponse = {
      ...attendanceRecords[index],
      ...request,
      employee: attendanceRecords[index].employee, // Ensure employee object is retained
    };
    attendanceRecords[index] = updatedRecord;
    setMockAttendance(attendanceRecords);
    return {
      success: true,
      message: "Attendance record updated successfully!",
      data: updatedRecord,
    };
  },

  async getAttendanceRecords(
    employeeId?: string,
    startDate?: string,
    endDate?: string,
    status?: AttendanceStatus,
    page = 0,
    size = 10,
    sortBy = "attendanceDate",
    sortDir = "desc"
  ): Promise<ApiResponse<Page<AttendanceResponse>>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let records = getMockAttendance();
    // Apply filters
    if (employeeId) {
      records = records.filter((r) => r.employee.employeeId === employeeId);
    }
    if (startDate) {
      records = records.filter(
        (r) => new Date(r.attendanceDate) >= new Date(startDate)
      );
    }
    if (endDate) {
      records = records.filter(
        (r) => new Date(r.attendanceDate) <= new Date(endDate)
      );
    }
    if (status) {
      records = records.filter((r) => r.status === status);
    }
    // Apply sorting (basic mock)
    records.sort((a, b) => {
      const valA = (a as any)[sortBy];
      const valB = (b as any)[sortBy];
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    // Apply pagination
    const start = page * size;
    const end = start + size;
    const content = records.slice(start, end);
    const totalElements = records.length;
    const totalPages = Math.ceil(totalElements / size);
    return {
      success: true,
      message: "Attendance records retrieved successfully.",
      data: {
        content,
        pageable: {
          pageNumber: page,
          pageSize: size,
          sort: { empty: false, sorted: true, unsorted: false },
          offset: start,
          paged: true,
          unpaged: false,
        },
        last: page >= totalPages - 1,
        totalPages,
        totalElements,
        size,
        number: page,
        sort: { empty: false, sorted: true, unsorted: false },
        first: page === 0,
        numberOfElements: content.length,
        empty: content.length === 0,
      },
    };
  },

  async checkIn(
    attendanceId: string
  ): Promise<ApiResponse<AttendanceResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const attendanceRecords = getMockAttendance();
    const index = attendanceRecords.findIndex(
      (a) => a.attendanceId === attendanceId
    );
    if (index === -1) {
      return {
        success: false,
        message: "Attendance record not found.",
        data: null as any,
      };
    }
    attendanceRecords[index].checkInTime = new Date().toLocaleTimeString(
      "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }
    );
    attendanceRecords[index].status = AttendanceStatus.PRESENT;
    setMockAttendance(attendanceRecords);
    return {
      success: true,
      message: "Checked in successfully!",
      data: attendanceRecords[index],
    };
  },

  async checkOut(
    attendanceId: string
  ): Promise<ApiResponse<AttendanceResponse>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const attendanceRecords = getMockAttendance();
    const index = attendanceRecords.findIndex(
      (a) => a.attendanceId === attendanceId
    );
    if (index === -1) {
      return {
        success: false,
        message: "Attendance record not found.",
        data: null as any,
      };
    }
    attendanceRecords[index].checkOutTime = new Date().toLocaleTimeString(
      "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }
    );
    // Calculate total hours worked (mock)
    if (
      attendanceRecords[index].checkInTime &&
      attendanceRecords[index].checkOutTime
    ) {
      const checkIn = new Date(
        `2000/01/01 ${attendanceRecords[index].checkInTime}`
      );
      const checkOut = new Date(
        `2000/01/01 ${attendanceRecords[index].checkOutTime}`
      );
      const diffMs = checkOut.getTime() - checkIn.getTime();
      const hours = diffMs / (1000 * 60 * 60);
      attendanceRecords[index].totalHoursWorked = Number.parseFloat(
        hours.toFixed(2)
      );
    }
    setMockAttendance(attendanceRecords);
    return {
      success: true,
      message: "Checked out successfully!",
      data: attendanceRecords[index],
    };
  },

  async getTodayAttendance(
    status?: AttendanceStatus,
    page = 0,
    size = 20
  ): Promise<ApiResponse<Page<AttendanceResponse>>> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const today = new Date().toISOString().split("T")[0];
    let records = getMockAttendance().filter((r) => r.attendanceDate === today);
    if (status) {
      records = records.filter((r) => r.status === status);
    }
    const start = page * size;
    const end = start + size;
    const content = records.slice(start, end);
    const totalElements = records.length;
    const totalPages = Math.ceil(totalElements / size);
    return {
      success: true,
      message: "Today's attendance records retrieved.",
      data: {
        content,
        pageable: {
          pageNumber: page,
          pageSize: size,
          sort: { empty: false, sorted: true, unsorted: false },
          offset: start,
          paged: true,
          unpaged: false,
        },
        last: page >= totalPages - 1,
        totalPages,
        totalElements,
        size,
        number: page,
        sort: { empty: false, sorted: true, unsorted: false },
        first: page === 0,
        numberOfElements: content.length,
        empty: content.length === 0,
      },
    };
  },
};

// --- DashboardController (Uses Mock Data) ---
export const DashboardController = {
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const employees = getMockEmployees();
    const payslips = getMockPayslips();
    const attendance = getMockAttendance();
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(
      (e) => e.status === EmployeeStatus.ACTIVE
    ).length;
    const onLeaveEmployees = employees.filter(
      (e) => e.status === EmployeeStatus.ON_LEAVE
    ).length;
    const terminatedEmployees = employees.filter(
      (e) => e.status === EmployeeStatus.TERMINATED
    ).length;
    const totalPayslipsGenerated = payslips.length;
    const totalNetSalaryPaid = payslips.reduce(
      (sum, p) => sum + p.netSalary,
      0
    );
    const averagePayslipAmount =
      totalPayslipsGenerated > 0
        ? totalNetSalaryPaid / totalPayslipsGenerated
        : 0;
    const totalAttendanceRecords = attendance.length;
    const today = new Date().toISOString().split("T")[0];
    const presentToday = attendance.filter(
      (a) => a.attendanceDate === today && a.status === AttendanceStatus.PRESENT
    ).length;
    const absentToday = attendance.filter(
      (a) => a.attendanceDate === today && a.status === AttendanceStatus.ABSENT
    ).length;
    const recentActivities = [
      {
        id: uuidv4(),
        type: "Employee",
        description: "New employee Alice Smith added.",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: uuidv4(),
        type: "Payslip",
        description: "Payslip generated for Bob Johnson.",
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: uuidv4(),
        type: "Attendance",
        description: "Charlie Brown checked in.",
        timestamp: new Date(Date.now() - 10800000).toISOString(),
      },
    ];
    return {
      success: true,
      message: "Dashboard stats retrieved.",
      data: {
        totalEmployees,
        activeEmployees,
        onLeaveEmployees,
        terminatedEmployees,
        totalPayslipsGenerated,
        totalNetSalaryPaid,
        averagePayslipAmount,
        totalAttendanceRecords,
        presentToday,
        absentToday,
        recentActivities,
      },
    };
  },
};
