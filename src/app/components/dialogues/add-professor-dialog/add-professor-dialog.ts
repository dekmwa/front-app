import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-professor-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './add-professor-dialog.html',
  styleUrl: './add-professor-dialog.css'
})
export class AddProfessorDialog {
  constructor(
    public dialogRef: MatDialogRef<AddProfessorDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ok(): void { this.dialogRef.close(this.data); }
  cancel(): void { this.dialogRef.close(); }
}