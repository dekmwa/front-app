import { Component, inject } from '@angular/core';
import { Student } from '../../../objects/Student'
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [FormsModule, MatInputModule, MatFormFieldModule,
    MatButtonModule],
  selector: 'app-add-student-dialog',
  styleUrl: './add-student-dialog.css',
  templateUrl: './add-student-dialog.html',
})
export class AddStudentDialog {
  dialogRef = inject(MatDialogRef<AddStudentDialog>);
  student: Student = new Student(-1, '', '');

  onOk(): void {
    this.dialogRef.close(this.student);
  }

  onExit(): void {
    this.dialogRef.close();
  }
}
