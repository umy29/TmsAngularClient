import { Component, signal, computed, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { CourseCardComponent } from "../../ui/course-card/course-card";
import { Course } from "../../models/course.model";
import { CourseService } from "../../services/course";
import { catchError, of, tap } from "rxjs";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: "./student-dashboard.html",
  styleUrl: "./student-dashboard.scss",
})
export class StudentDashboardComponent {
  private api = inject(CourseService);

  studentName = signal("Liya Kebede");
  earnedCredits = signal(45);
  isLoading = signal(true);
  loadError = signal(false);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress",
  );

  selectedCourse = signal<Course | null>(null);

  courses = toSignal(
    this.api.getAll().pipe(
      tap(() => {
        this.isLoading.set(false);
        this.loadError.set(false);
      }),
      catchError(() => {
        this.isLoading.set(false);
        this.loadError.set(true);
        return of([] as Course[]);
      }),
    ),
    { initialValue: [] as Course[] },
  );

  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }

  handleEnroll(course: Course) {
    this.selectedCourse.set(course);
    console.log("Enrollment requested for:", course.title);
  }
}
