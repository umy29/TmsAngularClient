import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "login",
    loadComponent: () =>
      import("./features/login/login").then((m) => m.LoginComponent),
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard").then(
        (m) => m.StudentDashboardComponent,
      ),
  },
  {
    path: "instructor",
    loadComponent: () =>
      import("./features/instructor-dashboard/instructor-dashboard").then(
        (m) => m.InstructorDashboardComponent,
      ),
  },
  {
    path: "courses/:id",
    loadComponent: () =>
      import("./features/course-detail/course-detail").then(
        (m) => m.CourseDetailComponent,
      ),
  },
  {
    path: "enroll",
    loadComponent: () =>
      import("./features/enrollment-form/enrollment-form").then(
        (m) => m.EnrollmentFormComponent,
      ),
  },
  {
    path: "enrollments",
    loadComponent: () =>
      import("./features/enrollment-list/enrollment-list").then(
        (m) => m.EnrollmentListComponent,
      ),
  },
  {
    path: "grade-submission",
    loadComponent: () =>
      import("./features/grade-submission/grade-submission").then(
        (m) => m.GradeSubmissionComponent,
      ),
  },
  { path: "", redirectTo: "login", pathMatch: "full" },
];
