class Vehicle{
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name:string, speed:number, id:number){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(): void{   //giảm tốc
        this.speed -= 10;
        console.log(`Giảm - tốc độ hiện tại: ${this.speed}`);
        
    }
    speedUp(): void{    //tăng tốc
        this.speed += 20;
        console.log(`Tăng - tốc độ hiện tại: ${this.speed}`);
    }
    showSpeed(): void{  //in
        console.log(`Tốc độ hiện tại ${this.speed}\n`);
    }
}

class Bicycle extends Vehicle{
    private gear: number;
    constructor(name:string, speed:number, id:number, gear: number){
        super(name, speed, id);
        this.gear = gear;
    }

    showInfo(): void{
        console.log(`Id: ${this.id}\nName: ${this.name}\nSpeed: ${this.speed}\nGear: ${this.gear}`);
    }
}

let bic = new Bicycle("xe đạp", 50, 1, 40);
bic.slowDown();
bic.showSpeed();
bic.speedUp();
bic.showSpeed();
bic.showInfo();