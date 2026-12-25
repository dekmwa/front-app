import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSort, Sort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

import { StudentService } from '../../services/student-service';
import { AuthService } from '../../services/auth-service';
import { Student } from '../../objects/Student';
import { UpdateStudentDialog } from '../dialogues/update-student-dialog/update-student-dialog';

import { UserHeader } from '../user-header/user-header';

@Component({
  selector: 'app-student-page',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule,
    MatTableModule, MatSortModule, MatPaginatorModule,
    MatButtonModule, MatDialogModule, UserHeader
  ],
  templateUrl: './student-page.html',
  styleUrl: './student-page.css'
})
export class StudentPage {
  private studentService = inject(StudentService);
  private auth = inject(AuthService);
  readonly dialog = inject(MatDialog);

  displayedColumns = ['id', 'fio', 'phone', 'group', 'actions'];
  dataSource = new MatTableDataSource<Student>();

  filterText = '';
  sortRow = '';
  sortDir = '';
  page = 0;
  size = 5;
  total = 0;

  currentUsername = this.auth.getUsername();

  constructor() {
    this.refresh();
  }

  refresh(): void {
    this.studentService.getGroupmates(
      this.filterText, this.sortRow, this.sortDir, this.page, this.size
    ).subscribe(answer => {
      this.dataSource.data = answer.content;
      this.total = answer.totalElements;
    });
  }

  announceSort(sortState: Sort): void {
    this.sortRow = sortState.active;
    this.sortDir = sortState.direction || 'asc';
    this.refresh();
  }

  applyFilter(event: Event): void {
    this.filterText = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.page = 0;
    this.refresh();
  }

  onChangePage(event: PageEvent): void {
    this.page = event.pageIndex;
    this.size = event.pageSize;
    this.refresh();
  }

  isMe(student: Student): boolean {
    return student.user?.username === this.currentUsername;
  }

  openUpdateDialog(student: Student): void {
    if (!this.isMe(student)) return;

    const dialogRef = this.dialog.open(UpdateStudentDialog, {
      data: { ...student, groupId: student.group?.id },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(dto => {
      if (dto) this.studentService.updateYourself(student.id!, dto).subscribe(() => this.refresh());
    });
  }
}