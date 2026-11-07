import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpdateStudentDialog } from './update-student-dialog';

describe('UpdateStudentDialog', () => {
  let component: UpdateStudentDialog;
  let fixture: ComponentFixture<UpdateStudentDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateStudentDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateStudentDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
