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
  selector: 'app-delete-student-dialog',
  styleUrl: './delete-student-dialog.css',
  templateUrl: './delete-student-dialog.html',
})
export class DeleteStudentDialog implements OnInit {
  student: Student;

  constructor(public dialogRef: MatDialogRef<DeleteStudentDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Student
  ) {
    this.student = data;
  }

  ngOnInit(): void {

  }

  onOk(): void {
    this.dialogRef.close(true);
  }

  onExit(): void {
    this.dialogRef.close();
  }
}
