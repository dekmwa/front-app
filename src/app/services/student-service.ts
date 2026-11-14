import { Service, signal } from '@angular/core';
import { Student } from '../objects/Student'

@Service()
export class StudentService {
  #students: Student[] = [
    { id: 1, name: 'student1', surname: 'surname' },
    { id: 2, name: 'student1dddddddddddddd', surname: 'surname' },
    { id: 3, name: 'student1', surname: 'surname' },
    { id: 4, name: 'student35', surname: 'surname' },
    { id: 5, name: 'student2', surname: 'surname' },
    { id: 6, name: 'student424', surname: 'surname' },
    { id: 7, name: 'student242', surname: 'surname' },
  ];

  getAllStudents(): Student[] {
    console.log("вызвалось");
    return this.#students.slice();
  }

  addStudent(student: Student): void {
    let newId = this.#students.length > 0 ?
      this.#students[this.#students.length - 1].id + 1 : 1;

    this.#students.push(new Student(newId, student.name, student.surname));

    console.log(this.#students);
  }

  removeStudent(id: number): void {
    let index = -1;
    index = this.#students.findIndex((item) => {
      console.log(`${item.id} ${id} ${id === item.id}`);
      return id === item.id;
    })
    if (index != -1) {
      this.#students.splice(index, 1);
      console.log("удалили");
    }
  }

  updateStudent(student: Student): void {
    for (let stud of this.#students) {
      if (stud.id == student.id) {
        stud.name = student.name;
        stud.surname = student.surname;
      }
    }
  }
}
