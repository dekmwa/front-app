import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-delete-student-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './delete-student-dialog.html',
  styleUrl: './delete-student-dialog.css'
})
export class DeleteStudentDialog {
  constructor(
    public dialogRef: MatDialogRef<DeleteStudentDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  confirm(): void { this.dialogRef.close(true); }
  cancel(): void { this.dialogRef.close(false); }
}