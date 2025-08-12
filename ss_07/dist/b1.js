"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Name: ${this.name} \nCompany: ${this.company} \nPhone: ${this.phone}`);
    }
}
class Manager extends Employee {
    teamSize;
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        super.printInfo();
        console.log(`Size: ${this.teamSize}`);
    }
}
let mana = new Employee("Nguyễn Văn A", "ABC Corp", "0123456789");
mana.printInfo();
console.log("-------------");
let emp = new Manager("Trần Thị B", "XYZ Corp", "0987654321", 5);
emp.printInfo();
