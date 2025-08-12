"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Ten: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log(`Meo Meo`);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log(`Gau Gau`);
    }
}
const myCat = new Cat("Mèo");
const myDog = new Dog("Chó");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
