class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    getPhone(): string {
        return this.phone;
    }
    setPhone(newPhone: string): void {
        if (newPhone.length === 10 || newPhone.length === 11) {
            this.phone = newPhone;
        } else {
            console.log(`So dien thoai khong hop le`);
        }
    }

    printInfo(): void {
        console.log(`Ten: ${this.name}`);
        console.log(`Ten cong ty: ${this.company}`);
        console.log(`So dien thoai: ${this.phone}`);
    }
}

class Manager extends Employee {
    public teamSize: number;

    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    printManagerInfo(): void {
        console.log(`Ten: ${this.name}`);
        console.log(`Ten cong ty: ${this.company}`);
        console.log(`So dien thoai: ${this.getPhone()}`);
        console.log(`Team Size: ${this.teamSize}`);
    }
}

const test = new Employee("Nguyen Van A", "Rikei", "0123456789");
test.printInfo();
test.setPhone("0987654321");
console.log("So dien thoai moi: ", test.getPhone());

const test1 = new Manager("Nguyen Van B", "Rikei", "0123456789", 22);
test1.printManagerInfo();
