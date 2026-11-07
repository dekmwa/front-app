import { Component, inject, Inject, OnInit } from '@angular/core';
import { Student } from '../../../objects/Student'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';

@Component({
  imports: [FormsModule, MatInputModule, MatFormFieldModule,
    MatButtonModule],
  selector: 'app-update-student-dialog',
  styleUrl: './update-student-dialog.css',
  templateUrl: './update-student-dialog.html',
})
export class UpdateStudentDialog implements OnInit {
  student: Student;

  constructor(public dialogRef: MatDialogRef<UpdateStudentDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Student
  ) {
    this.student = data;
  }

  ngOnInit(): void {

  }

  onOk(): void {
    this.dialogRef.close(this.student);
  }

  onExit(): void {
    this.dialogRef.close();
  }
}
