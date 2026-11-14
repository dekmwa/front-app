import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentsMatTable } from './students-mat-table';

describe('StudentsMatTable', () => {
  let component: StudentsMatTable;
  let fixture: ComponentFixture<StudentsMatTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsMatTable],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentsMatTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
