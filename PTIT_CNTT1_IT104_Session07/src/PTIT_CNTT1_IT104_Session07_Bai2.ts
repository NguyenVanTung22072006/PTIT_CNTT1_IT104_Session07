class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;

    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`${this.name} da giam toc xuong ${this.speed} km/h`);
    }
    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`${this.name} da tang toc len ${this.speed} km/h`);
    }
    showSpeed(author: number): void {
        console.log(`Toc do hien tai la: ${this.speed} km/h`);   
    }
}

class Bicycle extends Vehicle {
    private gear: number;

    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id)
        this.gear = gear
    }

    printBicycleInfo(): void {
        console.log(`Xe đạp: ${this.name}, ID: ${this.id}, Số bánh răng: ${this.gear}`);
        this.showSpeed
    }
}

const bike = new Bicycle("Xe đạp địa hình", 10, 101, 21);

bike.printBicycleInfo();   
bike.speedUp(5);   
bike.slowDown(8);
bike.printBicycleInfo();   