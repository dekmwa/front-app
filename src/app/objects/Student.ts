export class Student {
  id: number;
  name: string;
  surname: string;

  constructor(id: number, name: string, surname: string) {
    this.id = Number(id);
    this.name = name;
    this.surname = surname;
  }

  static copy(student: Student) {
    return new Student(student.id, student.name, student.surname);
  }
}
