"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Name: ${this.name}`);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log(`gâu gâu`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log(`meo meo`);
    }
}
let meo = new Cat("mèo");
meo.printName();
meo.makeNoise();
console.log("-------------");
let dog = new Dog("Chó");
dog.printName();
dog.makeNoise();
