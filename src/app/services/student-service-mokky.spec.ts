import { TestBed } from '@angular/core/testing';
import { StudentServiceMokky } from './student-service-mokky';

describe('StudentServiceMokky', () => {
  let service: StudentServiceMokky;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentServiceMokky);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
