import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteStudentDialog } from './delete-student-dialog';

describe('DeleteStudentDialog', () => {
  let component: DeleteStudentDialog;
  let fixture: ComponentFixture<DeleteStudentDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteStudentDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteStudentDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
