import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ProfessorService } from '../../../services/professor-service';

@Component({
  selector: 'app-professor-groups-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './professor-groups-dialog.html',
  styleUrl: './professor-groups-dialog.css'
})
export class ProfessorGroupsDialog implements OnInit {
  groups: any[] = [];
  changed = false;

  constructor(
    public dialogRef: MatDialogRef<ProfessorGroupsDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { professorId: number, fio: string },
    private professorService: ProfessorService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups(): void {
    this.professorService.getGroups(this.data.professorId).subscribe({
      next: list => {
        this.groups = list;
        this.cdr.detectChanges();
      },
      error: err => console.error('GROUPS ERR:', err)
    });
  }

  unassign(groupId: number): void {
    this.professorService.unassignFromGroup(this.data.professorId, groupId)
      .subscribe(() => {
        this.changed = true;
        this.loadGroups();
      });
  }

  close(): void {
    this.dialogRef.close(this.changed);
  }
}