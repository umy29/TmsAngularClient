import { Component, input, signal, inject, effect } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CourseService } from "../../services/course";
import { CourseDetail } from "../../models/course.model";

@Component({
  selector: "app-course-detail",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./course-detail.html",
})
export class CourseDetailComponent {
  id = input.required<string>();
  private courseService = inject(CourseService);

  course = signal<CourseDetail | null>(null);
  isLoading = signal(true);
  error = signal("");

  constructor() {
    effect(() => {
      const courseId = this.id();
      this.isLoading.set(true);
      this.error.set("");
      this.courseService.getById(courseId).subscribe({
        next: (data) => {
          this.course.set(data);
          this.isLoading.set(false);
        },
        error: () => {
          this.error.set("Could not load course details.");
          this.isLoading.set(false);
        }
      });
    });
  }
}