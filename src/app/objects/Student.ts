export class Student {
  id: number;
  fio: string;
  age: number;

  constructor(id: number, fio: string, age: number) {
    this.id = Number(id);
    this.fio = fio;
    this.age = age;
  }

  static copy(student: Student) {
    return new Student(student.id, student.fio, student.age);
  }
}
