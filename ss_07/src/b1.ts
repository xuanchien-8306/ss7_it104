class Employee{
    name: string;
    protected company: string;
    private phone: string;
    constructor(name:string, company:string, phone:string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    printInfo():void{
        console.log(`Name: ${this.name} \nCompany: ${this.company} \nPhone: ${this.phone}`);
    }
}

class Manager extends Employee{
    public teamSize: number;
    constructor(name:string, company:string, phone:string, teamSize: number){
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    printInfo(): void {
        super.printInfo();
        console.log(`Size: ${this.teamSize}`);
    }
}

let mana = new Employee("Nguyễn Văn A", "ABC Corp", "0123456789");
mana.printInfo();
console.log("-------------");


let emp = new Manager("Trần Thị B", "XYZ Corp", "0987654321", 5);
emp.printInfo();