import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-update-professor-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './update-professor-dialog.html',
  styleUrl: './update-professor-dialog.css'
})
export class UpdateProfessorDialog {
  constructor(
    public dialogRef: MatDialogRef<UpdateProfessorDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ok(): void { this.dialogRef.close(this.data); }
  cancel(): void { this.dialogRef.close(); }
}