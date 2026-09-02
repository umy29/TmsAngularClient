import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of, catchError } from "rxjs";
import { Enrollment } from "../models/enrollment.model";

@Injectable({ providedIn: "root" })
export class EnrollmentService {
  private http = inject(HttpClient);
  private readonly base = "/api/v1";

  // Fallback mock data when API has no GET enrollments endpoint
  private mockEnrollments: Enrollment[] = [
    { id: "1", studentId: 1, studentName: "Liya Kebede", courseId: 7, courseName: "Advanced Web API Patterns", status: "Pending", enrolledAt: new Date().toISOString() },
    { id: "2", studentId: 2, studentName: "Dawit Bekele", courseId: 4, courseName: "ASP.NET Core Fundamentals", status: "Pending", enrolledAt: new Date().toISOString() },
    { id: "3", studentId: 3, studentName: "Sara Haile", courseId: 9, courseName: "Angular Advanced", status: "Approved", enrolledAt: new Date().toISOString() },
  ];

  getAll(): Observable<Enrollment[]> {
    return of([...this.mockEnrollments.map(e => ({ ...e }))]);
  }

  approve(id: string): Observable<void> {
    const enrollment = this.mockEnrollments.find((e) => e.id === id);
    if (enrollment) enrollment.status = "Approved";
    return of(void 0);
  }

  // Real enrollment via API
  enroll(studentId: number, courseCode: string): Observable<{ enrollmentId: number; studentId: number; courseCode: string }> {
    return this.http.post<{ enrollmentId: number; studentId: number; courseCode: string }>(
      "/api/v2/enrollments",
      { studentId, courseCode }
    );
  }
}