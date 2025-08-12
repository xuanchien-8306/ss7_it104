"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
    }
}
class Student extends Person {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Id: ${this.id} - Name: ${this.name}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Name: ${this.name} - Subject: ${this.subject}`);
    }
}
let stu = new Student("Chiến", 1);
stu.displayInfo();
console.log("-----------");
let tea = new Teacher("Thắng", "Sinh viên");
tea.displayInfo();
