"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        this.speed -= 10;
        console.log(`Giảm - tốc độ hiện tại: ${this.speed}`);
    }
    speedUp() {
        this.speed += 20;
        console.log(`Tăng - tốc độ hiện tại: ${this.speed}`);
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại ${this.speed}\n`);
    }
}
class Bicycle extends Vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Id: ${this.id}\nName: ${this.name}\nSpeed: ${this.speed}\nGear: ${this.gear}`);
    }
}
let bic = new Bicycle("xe đạp", 50, 1, 40);
bic.slowDown();
bic.showSpeed();
bic.speedUp();
bic.showSpeed();
bic.showInfo();
