import { Account } from "./PTIT_CNTT1_IT104_Session07_Bai7";

class CheckingAccount  extends Account {
    overdraftLimit: number;


    constructor(accountNumber: string, balance: number, overdraftLimit: number) {
        super(accountNumber, balance, [], "active");
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(amount: number): void {
        if (amount > 0 && this.balance - amount >= -this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rut: ${amount}, So du: ${this.balance}`);
        } else {
            console.log("So tien rut vuot qua han muc");
        }
    }
}

const checkingAcc = new CheckingAccount("987654", 1000, 500); 
checkingAcc.deposit(200); 
checkingAcc.withdraw(1100);
checkingAcc.withdraw(500); 
checkingAcc.showHistory();