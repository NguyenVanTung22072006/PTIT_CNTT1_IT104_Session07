"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone() {
        return this.phone;
    }
    setPhone(newPhone) {
        if (this.phone.length === 10 || this.phone.length === 11) {
            this.phone = newPhone;
        }
        else {
            console.log(`So dien thoai khong hop le`);
        }
    }
    printInfo() {
        console.log(`Ten: ${this.name}`);
        console.log(`Ten cong ty: ${this.company}`);
        console.log(`So dien thoai: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printManagerInfo() {
        console.log(`Ten: ${this.name}`);
        console.log(`Ten cong ty: ${this.company}`);
        console.log(`So dien thoai: ${this.getPhone}`);
        console.log(`Team Size: ${this.teamSize}`);
    }
}
const test = new Employee("Nguyen Van A", "Rikei", "0123456789");
test.printInfo;
test.setPhone("0987654321");
console.log("So dien thoai moi: ", test.getPhone());
const test1 = new Manager("Nguyen Van B", "Rikei", "0123456789", 22);
test1.printManagerInfo();
