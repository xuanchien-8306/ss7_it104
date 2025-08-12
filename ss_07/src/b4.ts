abstract class Person{
    name: string;
    constructor(name:string){
        this.name = name;
    }

    displayInfo(): void{
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person{
    id: number;
    constructor(name:string, id:number){
        super(name);
        this.id = id;
    }

    displayInfo(): void {
        console.log(`Id: ${this.id} - Name: ${this.name}`);
    }
}

class Teacher extends Person{
    subject: string;
    constructor(name:string, subject: string){
        super(name);
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(`Name: ${this.name} - Subject: ${this.subject}`);
    }
}

let stu:Person = new Student("Chiến", 1);
stu.displayInfo();
console.log("-----------");
let tea:Person = new Teacher("Thắng", "Sinh viên");
tea.displayInfo();