import { TestBed } from "@angular/core/testing";
import { firstValueFrom } from "rxjs";
import { EnrollmentService } from "./enrollment";

describe("EnrollmentService", () => {
  let service: EnrollmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnrollmentService);
  });

  it("getAll() returns an observable with enrollments", async () => {
    const enrollments = await firstValueFrom(service.getAll());
    expect(enrollments.length).toBeGreaterThan(0);
    expect(enrollments[0].courseName).toBeTruthy();
  });

  it("getAll() returns Pending enrollments", async () => {
    const enrollments = await firstValueFrom(service.getAll());
    const pending = enrollments.filter((e) => e.status === "Pending");
    expect(pending.length).toBeGreaterThan(0);
  });

  it("approve(id) marks enrollment as Approved", async () => {
    await firstValueFrom(service.approve("1"));
    const enrollments = await firstValueFrom(service.getAll());
    const approved = enrollments.find((e) => e.id === "1");
    expect(approved?.status).toBe("Approved");
  });
});