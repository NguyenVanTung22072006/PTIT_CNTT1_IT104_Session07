export class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number, history: string[], status: string) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: ${amount}, Số dư: ${this.balance}`);
        } else {
            console.log("Số tiền phải lớn hơn 0");
        }
    }

    withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: ${amount}, Số dư: ${this.balance}`);
        } else {
            console.log("Không thể rút số tiền này");
        }
    }

    showHistory(): void {
        console.log(`Lịch sử giao dịch tài khoản ${this.accountNumber}`);
        this.history.forEach(h => console.log(h));
    }
}

class SavingAccount extends Account {
    interestRate: number;
    
    constructor(accountNumber: string, balance: number, interestRate: number) {
        super(accountNumber, balance, [], "active");
        this.interestRate = interestRate;
    }

    withdraw(amount: number): void {
        if (amount > 0 && this.balance - amount >= 0) {
            this.balance -= amount;
            this.history.push(`Rút: ${amount}, Số dư: ${this.balance}`);
        } else {
            console.log("Không thể rút số tiền này");
        }
    }
}

const savingAcc = new SavingAccount("012345", 1000, 0.05);
savingAcc.deposit(2000);
savingAcc.withdraw(3000);
savingAcc.withdraw(5000);
savingAcc.showHistory();
