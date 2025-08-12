abstract class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    printName(): void {
        console.log(`Ten: ${this.name}`);
    }
}

class Cat extends Animal {
    makeNoise(): void {
        console.log(`Meo Meo`);
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log(`Gau Gau`);
    }
}

const myCat = new Cat("Mèo");
const myDog = new Dog("Chó");

myCat.printName();
myCat.makeNoise(); 

myDog.printName();
myDog.makeNoise(); 