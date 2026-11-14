import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { StudentTable } from './components/student-table/student-table'
import { StudentsMatTable } from './components/students-mat-table/students-mat-table'

@Component({
  imports: [RouterOutlet, StudentsMatTable],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
