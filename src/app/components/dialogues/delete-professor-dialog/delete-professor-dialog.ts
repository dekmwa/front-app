import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-delete-professor-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './delete-professor-dialog.html',
  styleUrl: './delete-professor-dialog.css'
})
export class DeleteProfessorDialog {
  constructor(
    public dialogRef: MatDialogRef<DeleteProfessorDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  confirm(): void { this.dialogRef.close(true); }
  cancel(): void { this.dialogRef.close(false); }
}