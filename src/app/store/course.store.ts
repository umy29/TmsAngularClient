import { inject } from '@angular/core';
import {
  signalStore,
  withMethods,
  withState,
  patchState,
} from '@ngrx/signals';
import {
  withEntities,
  setAllEntities,
  removeEntity,
} from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, concatMap, tap, catchError, EMPTY } from 'rxjs';
import { CourseService } from '../services/course';
import { Course } from '../models/course.model';

export const CourseStore = signalStore(
  { providedIn: 'root' },
  withState({ isLoading: false, error: null as string | null }),
  withEntities<Course>(),
  withMethods((store, svc = inject(CourseService)) => ({
    loadCourses: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        concatMap(() =>
          svc.getAll().pipe(
            tap((courses) =>
              patchState(store, setAllEntities(courses), { isLoading: false }),
            ),
            catchError((err) => {
              patchState(store, { isLoading: false, error: err.message });
              return EMPTY;
            }),
          ),
        ),
      ),
    ),
    deleteCourse(id: number) {
      // 1. Snapshot BEFORE mutation
      const previousSnapshot = store.entities();

      // 2. Instant visual feedback
      patchState(store, removeEntity(id));

      // 3. Dispatch to backend
      svc.delete(id).pipe(
        catchError(() => {
          // 4. Rollback on server rejection
          patchState(store, setAllEntities(previousSnapshot));
          patchState(store, {
            error: 'Cannot delete course: active student enrollments exist.',
          });
          return EMPTY;
        }),
      ).subscribe();
    },
  })),
);
