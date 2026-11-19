import { StudentService } from './../../services/student-service';
import { StudentServiceMokky } from './../../services/student-service-mokky';
import { Component, inject, signal, computed, Signal, ViewChild } from '@angular/core';
import { Student } from '../../objects/Student'
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddStudentDialog } from '../dialogues/add-student-dialog/add-student-dialog';
import { DeleteStudentDialog } from '../dialogues/delete-student-dialog/delete-student-dialog';
import { UpdateStudentDialog } from '../dialogues/update-student-dialog/update-student-dialog';
import {MatSort, Sort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatPaginator, MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';


@Component({
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule],
  selector: 'app-students-mat-table',
  styleUrl: './students-mat-table.css',
  templateUrl: './students-mat-table.html',
})
export class StudentsMatTable {
  displayedColumns: string[] = ['id', 'name', 'surname', 'actions'];
  studentsService: StudentService;
  studentsServiceMokky: StudentServiceMokky = inject(StudentServiceMokky);
  students: Student[] = [];
  editingStudent: Student = { id: 1, name: '', surname: '' };
  readonly dialog = inject(MatDialog);
  dataSource: MatTableDataSource<Student>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  filterText: string = '';
  sortRow: string = '';
  sortDir: string = '';
  pagPage: number = 1;
  pagSize: number = 5;

  constructor(private studentService: StudentService) {
    this.studentsService = studentService;

    this.dataSource = new MatTableDataSource();

    this.refreshTable();

    // console.log(`mat-students-table:`);
    // this.dataSource.data.forEach((element, index, array) => {
    //   console.log(element);
    // });
  }

  refreshTable(): void {
      this.studentsServiceMokky.getAllStudents(this.filterText, this.sortRow, this.sortDir, this.pagPage, this.pagSize)
      .subscribe(answer => {
        this.dataSource.data = answer.items;
        this.paginator.length = answer.meta.total_items;
      });
      // debugger

      // console.log(this.students);
  }

  announceSortChange(sortState: Sort): void {
    // console.log(`${sortState.active} ${sortState.direction}`);
    this.sortRow = sortState.active;
    this.sortDir = sortState.direction;
    this.refreshTable();
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.filterText = filterValue;
    // console.log(filterValue);

    // if (this.dataSource.paginator) {
    //   this.dataSource.paginator.firstPage();
    // }

    this.refreshTable();
  }

  onChangePage(event: PageEvent): void {
    this.pagPage = event.pageIndex + 1;
    this.pagSize = event.pageSize;
    this.refreshTable();
  }

  removeStudent(id: number): void {
    // console.log(id);
    this.studentsServiceMokky.removeStudent(id).subscribe(res => {
      this.refreshTable();
    });
  }

  openAddStudentDialog(): void {
    let dialogRef = this.dialog.open(AddStudentDialog, {
      data: this.editingStudent,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(student => {
      if (student !== undefined) {
        this.studentsServiceMokky.addStudent(student).subscribe(res => {
          this.refreshTable();
        });
      }
    });
  }

  openDeleteStudentDialog(student: Student): void {
    let dialogRef = this.dialog.open(DeleteStudentDialog, {
      data: student,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) {
        this.studentsServiceMokky.removeStudent(student.id).subscribe(res => {
          this.refreshTable();
        });
      }
    });
  }

  openUpdateStudentDialog(student: Student): void {
    let dialogRef = this.dialog.open(UpdateStudentDialog, {
      data: student,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe(student => {
      if (student !== undefined) {
        this.studentsServiceMokky.updateStudent(student).subscribe(res => {
          this.refreshTable();
        });
      }
    });
  }
}
