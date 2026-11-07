import { Service, signal } from '@angular/core';
import { Student } from '../objects/Student'

@Service()
export class StudentService {
  #students: Student[] = [
    { id: 1, fio: 'student1', age: 22 },
    { id: 2, fio: 'student1dddddddddddddd', age: 22 },
    { id: 3, fio: 'student1', age: 24 },
    { id: 4, fio: 'student35', age: 233 },
    { id: 5, fio: 'student2', age: 25 },
    { id: 6, fio: 'student424', age: 66 },
    { id: 7, fio: 'student242', age: 235 },
  ];

  getAllStudents(): Student[] {
    console.log("вызвалось");
    return this.#students.slice();
  }

  addStudent(student: Student): void {
    let newId = this.#students.length > 0 ?
      this.#students[this.#students.length - 1].id + 1 : 1;

    this.#students.push(new Student(newId, student.fio, student.age));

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
        stud.fio = student.fio;
        stud.age = student.age;
      }
    }
  }
}
