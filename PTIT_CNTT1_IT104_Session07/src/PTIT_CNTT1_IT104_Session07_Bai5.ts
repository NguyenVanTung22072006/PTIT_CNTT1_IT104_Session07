export class Account {
    id: number;
    userName: string;
    password: string;
    isLogin: boolean;
    role: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }

    login(password: string): void {
        if (this.password === password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong");
        } else {
            console.log("Sai mat khau");
        }
    }

    logout(): void {
        if(this.isLogin) {
            this.isLogin = false;
            console.log("Dang xuat thanh cong");
        }
    }
}

export class userAcc extends Account {
    status: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role)
        this.status = status
    }

    login(password: string): void {
        if (this.status === "banned") {
            console.log("Tai khaon da bi khoa");
            return;
        }

        if (this.password === password) {
            this.isLogin = true
            console.log("Dang nhap thanh cong");
        } else {
            console.log("Sai mai khau");
        }
    }
}

const user1 = new userAcc(1, "tung", "123456", true, "nguoi dung", "active");
const user2 = new userAcc(2, "minh", "123456", false, "nguoi dung", "banned");
user1.login("1234567"); 
user1.logout();      
user2.login("123456");