abstract class Animal {
    name: string;
    constructor(name: string){
        this.name = name;
    }

    abstract makeNoise():void;
    printName():void{
        console.log(`Name: ${this.name}`);
    }
}

class Dog extends Animal{
    makeNoise(): void {
        console.log(`gâu gâu`);
    }
}
class Cat extends Animal{
    makeNoise(): void {
        console.log(`meo meo`);
    }
}

let meo: Animal = new Cat("mèo");
meo.printName();
meo.makeNoise();
console.log("-------------");
let dog: Animal = new Dog("Chó");
dog.printName();
dog.makeNoise();