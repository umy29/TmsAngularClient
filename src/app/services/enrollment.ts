import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

const MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: '1',
    studentId: 1,
    studentName: 'Liya Kebede',
    courseId: 7,
    courseName: 'Advanced Web API Patterns',
    status: 'Pending',
    enrolledAt: new Date().toISOString(),
  },
  {
    id: '2',
    studentId: 2,
    studentName: 'Dawit Bekele',
    courseId: 4,
    courseName: 'ASP.NET Core Fundamentals',
    status: 'Pending',
    enrolledAt: new Date().toISOString(),
  },
  {
    id: '3',
    studentId: 3,
    studentName: 'Sara Haile',
    courseId: 9,
    courseName: 'Angular Advanced',
    status: 'Approved',
    enrolledAt: new Date().toISOString(),
  },
];

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private enrollments: Enrollment[] = [...MOCK_ENROLLMENTS.map(e => ({ ...e }))];

  getAll(): Observable<Enrollment[]> {
    return of([...this.enrollments]);
  }

  approve(id: string): Observable<void> {
    const enrollment = this.enrollments.find((e) => e.id === id);
    if (enrollment) enrollment.status = 'Approved';
    return of(void 0);
  }
}
