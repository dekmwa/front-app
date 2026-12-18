import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-group-to-professor-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './add-group-to-professor-dialog.html',
  styleUrl: './add-group-to-professor-dialog.css'
})
export class AddGroupToProfessorDialog {
  constructor(
    public dialogRef: MatDialogRef<AddGroupToProfessorDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ok(groupId: number): void { this.dialogRef.close(groupId); }
  cancel(): void { this.dialogRef.close(); }
}