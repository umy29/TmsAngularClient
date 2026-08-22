import { Component, signal, computed, inject, OnInit } from "@angular/core";
import { CourseCardComponent } from "../../ui/course-card/course-card";
import { DashboardSummaryComponent } from "../dashboard-summary/dashboard-summary";
import { RouterLink } from "@angular/router";
import { CourseStore } from "../../store/course.store";
import { Course } from "../../models/course.model";
import { AuthService } from "../../services/auth";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent, DashboardSummaryComponent, RouterLink],
  templateUrl: "./student-dashboard.html",
  styleUrl: "./student-dashboard.scss",
})
export class StudentDashboardComponent implements OnInit {
  private courseStore = inject(CourseStore);
  private auth = inject(AuthService);

  studentName = computed(() =>
    this.auth.currentUser()?.displayName ?? "Guest",
  );
  earnedCredits = signal(45);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress",
  );

  selectedCourse = signal<Course | null>(null);

  courses = this.courseStore.entities;
  isLoading = this.courseStore.isLoading;
  loadError = this.courseStore.error;

  ngOnInit() {
    this.courseStore.loadCourses();
  }

  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }

  handleEnroll(course: Course) {
    this.selectedCourse.set(course);
    console.log("Enrollment requested for:", course.title);
  }

  handleDelete(course: Course) {
    this.courseStore.deleteCourse(course.id);
  }
}
