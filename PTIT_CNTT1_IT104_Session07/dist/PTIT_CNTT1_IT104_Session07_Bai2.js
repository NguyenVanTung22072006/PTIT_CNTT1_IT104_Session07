"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed;
        Math.max(0, this.speed - amount);
        console.log(`${this.name} da giam toc xuong ${this.speed} km/h`);
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`${this.name} da tang toc len ${this.speed} km/h`);
    }
    showSpeed(author) {
        console.log(`Toc do hien tai la: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    printBicycleInfo() {
        console.log(`Xe đạp: ${this.name}, ID: ${this.id}, Số bánh răng: ${this.gear}`);
        this.showSpeed;
    }
}
const bike = new Bicycle("Xe đạp địa hình", 10, 101, 21);
bike.printBicycleInfo();
bike.speedUp(5);
bike.slowDown(8);
bike.printBicycleInfo();
