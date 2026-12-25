import { Component, ViewChild, inject, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSort, Sort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

import { StudentService } from '../../services/student-service';
import { ProfessorService } from '../../services/professor-service';
import { GroupService } from '../../services/group-service';

import { Student } from '../../objects/Student';
import { Professor } from '../../objects/Professor';
import { Group } from '../../objects/Group';

import { AddStudentDialog } from '../dialogues/add-student-dialog/add-student-dialog';
import { UpdateStudentDialog } from '../dialogues/update-student-dialog/update-student-dialog';
import { DeleteStudentDialog } from '../dialogues/delete-student-dialog/delete-student-dialog';
import { AddProfessorDialog } from '../dialogues/add-professor-dialog/add-professor-dialog';
import { UpdateProfessorDialog } from '../dialogues/update-professor-dialog/update-professor-dialog';
import { DeleteProfessorDialog } from '../dialogues/delete-professor-dialog/delete-professor-dialog';
import { AddGroupToProfessorDialog } from '../dialogues/add-group-to-professor-dialog/add-group-to-professor-dialog';
import { ProfessorGroupsDialog } from '../dialogues/professor-groups-dialog/professor-groups-dialog';

import { UserHeader } from '../user-header/user-header';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule,
    MatTableModule, MatSortModule, MatPaginatorModule,
    MatButtonModule, MatDialogModule, UserHeader
  ],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.css'
})
export class AdminPage implements AfterViewInit {
  private studentService = inject(StudentService);
  private professorService = inject(ProfessorService);
  private groupService = inject(GroupService);
  readonly dialog = inject(MatDialog);

  studentColumns = ['id', 'fio', 'phone', 'group', 'actions'];
  studentsDataSource = new MatTableDataSource<Student>();
  @ViewChild('studentSort', { read: MatSort }) studentSort!: MatSort;
  @ViewChild('studentPaginator', { read: MatPaginator }) studentPaginator!: MatPaginator;
  studentFilterText = '';
  studentSortRow = '';
  studentSortDir = '';
  studentPage = 0;
  studentSize = 5;

  professorColumns = ['id', 'fio', 'phone', 'username', 'groups', 'actions'];
  professorsDataSource = new MatTableDataSource<Professor>();
  @ViewChild('professorSort', { read: MatSort }) professorSort!: MatSort;
  @ViewChild('professorPaginator', { read: MatPaginator }) professorPaginator!: MatPaginator;
  professorFilterText = '';
  professorSortRow = '';
  professorSortDir = '';
  professorPage = 0;
  professorSize = 5;

  groupColumns = ['id', 'name', 'actions'];
  groupsDataSource = new MatTableDataSource<Group>();
  @ViewChild('groupSort', { read: MatSort }) groupSort!: MatSort;
  @ViewChild('groupPaginator', { read: MatPaginator }) groupPaginator!: MatPaginator;
  groupFilterText = '';
  groupSortRow = '';
  groupSortDir = '';
  groupPage = 0;
  groupSize = 5;

  constructor() {
    this.refreshStudents();
    this.refreshProfessors();
    this.refreshGroups();
  }

  ngAfterViewInit(): void {
  }

  refreshStudents(): void {
    this.studentService.getAll(
      this.studentFilterText, this.studentSortRow, this.studentSortDir,
      this.studentPage, this.studentSize
    ).subscribe(answer => {
      this.studentsDataSource.data = answer.content;
      if (this.studentPaginator) this.studentPaginator.length = answer.totalElements;
    });
  }

  announceStudentSort(sortState: Sort): void {
    this.studentSortRow = sortState.active;
    this.studentSortDir = sortState.direction || 'asc';
    this.refreshStudents();
  }

  applyStudentFilter(event: Event): void {
    this.studentFilterText = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.studentPaginator.firstPage();
    this.studentPage = 0;
    this.refreshStudents();
  }

  onStudentPage(event: PageEvent): void {
    this.studentPage = event.pageIndex;
    this.studentSize = event.pageSize;
    this.refreshStudents();
  }

  openAddStudentDialog(): void {
    const dialogRef = this.dialog.open(AddStudentDialog, {
      data: { username: '', email: '', password: '', fio: '', phone: '', groupId: 1 },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(dto => {
      if (dto) this.studentService.create(dto).subscribe(() => this.refreshStudents());
    });
  }

  openUpdateStudentDialog(student: Student): void {
    const dialogRef = this.dialog.open(UpdateStudentDialog, {
      data: { ...student, groupId: student.group?.id },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(dto => {
      if (dto) this.studentService.update(student.id!, dto).subscribe(() => this.refreshStudents());
    });
  }

  openDeleteStudentDialog(student: Student): void {
    const dialogRef = this.dialog.open(DeleteStudentDialog, {
      data: student, width: '400px'
    });
    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) this.studentService.delete(student.id!).subscribe(() => this.refreshStudents());
    });
  }

  refreshProfessors(): void {
    this.professorService.getAll(
      this.professorFilterText, this.professorSortRow, this.professorSortDir,
      this.professorPage, this.professorSize
    ).subscribe(answer => {
      this.professorsDataSource.data = answer.content;
      if (this.professorPaginator) this.professorPaginator.length = answer.totalElements;
    });
  }

  announceProfessorSort(sortState: Sort): void {
    this.professorSortRow = sortState.active;
    this.professorSortDir = sortState.direction || 'asc';
    this.refreshProfessors();
  }

  applyProfessorFilter(event: Event): void {
    this.professorFilterText = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.professorPaginator.firstPage();
    this.professorPage = 0;
    this.refreshProfessors();
  }

  onProfessorPage(event: PageEvent): void {
    this.professorPage = event.pageIndex;
    this.professorSize = event.pageSize;
    this.refreshProfessors();
  }

  openAddProfessorDialog(): void {
    const dialogRef = this.dialog.open(AddProfessorDialog, {
      data: { username: '', email: '', password: '', fio: '', phone: '' },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(dto => {
      if (dto) this.professorService.create(dto).subscribe(() => this.refreshProfessors());
    });
  }

  openUpdateProfessorDialog(professor: Professor): void {
    const dialogRef = this.dialog.open(UpdateProfessorDialog, {
      data: { ...professor }, width: '400px'
    });
    dialogRef.afterClosed().subscribe(dto => {
      if (dto) this.professorService.update(professor.id!, dto).subscribe(() => this.refreshProfessors());
    });
  }

  openDeleteProfessorDialog(professor: Professor): void {
    const dialogRef = this.dialog.open(DeleteProfessorDialog, {
      data: professor, width: '400px'
    });
    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) this.professorService.delete(professor.id!).subscribe(() => this.refreshProfessors());
    });
  }

  openAddGroupToProfessor(professor: Professor): void {
    const dialogRef = this.dialog.open(AddGroupToProfessorDialog, {
      data: { professorId: professor.id },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(groupId => {
      if (groupId) {
        this.professorService.assignToGroup(professor.id!, groupId)
          .subscribe(() => this.refreshProfessors());
      }
    });
  }

  openProfessorGroupsDialog(professor: Professor): void {
    const dialogRef = this.dialog.open(ProfessorGroupsDialog, {
      data: { professorId: professor.id, fio: professor.fio },
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(changed => {
      if (changed) this.refreshProfessors();
    });
  }

  refreshGroups(): void {
    this.groupService.getAll(
      this.groupFilterText, this.groupSortRow, this.groupSortDir,
      this.groupPage, this.groupSize
    ).subscribe(answer => {
      this.groupsDataSource.data = answer.content;
      if (this.groupPaginator) this.groupPaginator.length = answer.totalElements;
    });
  }

  announceGroupSort(sortState: Sort): void {
    this.groupSortRow = sortState.active;
    this.groupSortDir = sortState.direction || 'asc';
    this.refreshGroups();
  }

  applyGroupFilter(event: Event): void {
    this.groupFilterText = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.groupPaginator.firstPage();
    this.groupPage = 0;
    this.refreshGroups();
  }

  onGroupPage(event: PageEvent): void {
    this.groupPage = event.pageIndex;
    this.groupSize = event.pageSize;
    this.refreshGroups();
  }

  openAddGroupDialog(): void {
    const name = prompt('Название группы')?.trim();
    if (name) this.groupService.create(name).subscribe(() => this.refreshGroups());
  }

  openRenameGroupDialog(group: Group): void {
    const name = prompt('Новое название', group.name)?.trim();
    if (name) this.groupService.update(group.id!, name).subscribe(() => this.refreshGroups());
  }

  openDeleteGroupDialog(group: Group): void {
    if (confirm(`Удалить группу ${group.name}?`)) {
      this.groupService.delete(group.id!).subscribe(() => this.refreshGroups());
    }
  }
}