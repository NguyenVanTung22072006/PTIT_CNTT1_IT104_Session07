import { Account, userAcc } from "./PTIT_CNTT1_IT104_Session07_Bai5";
class adminAcc extends Account {
    banUser(user: userAcc): void {
        user.status = "banned"
        console.log(`Nguoi dung ${user.userName} da bi khoa`);
    }
}

const user3 = new userAcc(1, "tung", "123456", true, "nguoi dung", "active");
const user4 = new userAcc(2, "minh", "123456", true, "nguoi dung", "active");
const admin = new adminAcc(99, "admin", "adminpass", true, "admin");

user3.login("123456"); 
user4.login("123456");

admin.banUser(user4); 

user4.login("123456");