import { Routes } from "@angular/router";
import { authGuard, roleGuard } from "./guards/auth.guard";

export const routes: Routes = [
  {
    path: "login",
    loadComponent: () =>
      import("./features/login/login").then((m) => m.LoginComponent),
  },
  {
    path: "unauthorized",
    loadComponent: () =>
      import("./features/unauthorized/unauthorized").then(
        (m) => m.Unauthorized,
      ),
  },
  {
    path: "dashboard",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard").then(
        (m) => m.StudentDashboardComponent,
      ),
  },
  {
    path: "instructor",
    canActivate: [roleGuard("Instructor")],
    loadComponent: () =>
      import("./features/instructor-dashboard/instructor-dashboard").then(
        (m) => m.InstructorDashboardComponent,
      ),
  },
  {
    path: "courses/:id",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./features/course-detail/course-detail").then(
        (m) => m.CourseDetailComponent,
      ),
  },
  {
    path: "enroll",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./features/enrollment-form/enrollment-form").then(
        (m) => m.EnrollmentFormComponent,
      ),
  },
  {
    path: "enrollments",
    canActivate: [roleGuard("Instructor")],
    loadComponent: () =>
      import("./features/enrollment-list/enrollment-list").then(
        (m) => m.EnrollmentListComponent,
      ),
  },
  {
    path: "grade-submission",
    canActivate: [roleGuard("Instructor")],
    loadComponent: () =>
      import("./features/grade-submission/grade-submission").then(
        (m) => m.GradeSubmissionComponent,
      ),
  },
  { path: "", redirectTo: "login", pathMatch: "full" },
];

