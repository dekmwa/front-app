import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentTable } from './components/student-table/student-table'

@Component({
  imports: [RouterOutlet, StudentTable],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
