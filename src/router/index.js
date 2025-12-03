import {
  createRouter,
  createWebHistory
} from "vue-router";
import LoginPage from "../views/LoginPage.vue";
import AdminDashboard from "../views/AdminDashboard.vue";
import EmployeeDashboard from "../views/EmployeeDashboard.vue";
import CreateEmployee from "../views/CreateEmployee.vue";
import EditEmployee from "../views/EditEmployee.vue";
import AttendancePage from "../views/AttendencePage.vue";
import ForgotPassword from "../views/ForgotPassword.vue";
import ChangeEmployeePassword from "../views/ChangeEmployeePassword.vue";

import {
  useAuthStore
} from "../stores/auth";

const routes = [{
    path: "/",
    redirect: "/login"
  },

  {
    path: "/login",
    name: "LoginPage",
    component: LoginPage
  },

  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPassword,
  },
  {
    path: "/admin/change-password/:id",
    name: "ChangeEmployeePassword",
    component: ChangeEmployeePassword,
  },

  {
    path: "/admin",
    name: "AdminDashboard",
    component: AdminDashboard
  },

  {
    path: "/employee",
    name: "EmployeeDashboard",
    component: EmployeeDashboard
  },

  {
    path: "/employee-dashboard",
    component: EmployeeDashboard
  },

  {
    path: "/create-employee",
    component: CreateEmployee
  },

  {
    path: "/admin/edit-employee/:id",
    name: "edit-employee",
    component: EditEmployee,
  },

  {
    path: "/admin/attendance",
    name: "Attendance",
    component: AttendancePage,
    meta: {
      requiresAuth: true
    },
  },

  {
    path: "/employee/attendance",
    name: "EmployeeAttendance",
    component: () => import("@/views/EmployeeAttendance.vue"),
    meta: {
      requiresAuth: true
    },
  },

  {
    path: "/employee/salary-slip/:id",
    name: "SalarySlip",
    component: () => import("../views/SalarySlip.vue"),
    meta: {
      requiresAuth: true
    },
  },
  {
    path: '/admin-todo',
    name: 'AdminTodo',
    component: () => import('../views/AdminTodo.vue'),
    meta: {
      requiresAuth: true
    }
  }

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  const token = auth.token;

  if (!token && to.name !== "LoginPage" && to.name !== "ForgotPassword") {
    next({
      name: "LoginPage"
    });
  } else {
    next();
  }
});

export default router;
