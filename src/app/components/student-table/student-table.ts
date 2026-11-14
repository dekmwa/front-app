import { StudentService } from './../../services/student-service';
import { Component, inject, signal, computed, Signal } from '@angular/core';
import { Student } from '../../objects/Student'
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddStudentDialog } from '../dialogues/add-student-dialog/add-student-dialog';
import { UpdateStudentDialog } from '../dialogues/update-student-dialog/update-student-dialog';

@Component({
  imports: [FormsModule, MatDialogModule],
  selector: 'app-student-table',
  styleUrl: './student-table.css',
  templateUrl: './student-table.html',
})
export class StudentTable {
  studentsService: StudentService;
  students = signal<Student[]>([]);
  editingStudent: Student = { id: 1, name: '', surname: '' };
  readonly dialog = inject(MatDialog);
  displayedColumns: string[] = ['id', 'fio', 'age', 'controls'];

  constructor(private studentService: StudentService) {
    this.students.set(studentService.getAllStudents());
    this.studentsService = studentService;
  }

  refreshTable(): void {
    this.students.set(this.studentsService.getAllStudents());
    console.log(this.students);
  }

  addStudent(student: Student): void {
    this.studentsService.addStudent(this.editingStudent);
    this.refreshTable();
  }

  removeStudent(id: number): void {
    // console.log(id);
    this.studentsService.removeStudent(id);
    this.refreshTable();
  }

  updateStudent(student: Student): void {
    this.studentsService.updateStudent(this.editingStudent);
    this.refreshTable();
  }

  openAddStudentDialog(): void {
    let dialogRef = this.dialog.open(AddStudentDialog, {
      data: this.editingStudent,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(res => {
      console.log(res);
      if (res !== undefined) {
        this.studentsService.addStudent(res);
        this.refreshTable();
      }
    });
  }

  openUpdateStudentDialog(student: Student): void {
    let dialogRef = this.dialog.open(UpdateStudentDialog, {
      data: student,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(res => {
      console.log(res);
      if (res !== undefined) {
        this.studentsService.updateStudent(res);
        this.refreshTable();
      }
    });
  }
}
