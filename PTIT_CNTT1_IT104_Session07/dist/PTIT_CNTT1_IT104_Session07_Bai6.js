"use strict";
class Account1 {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login(password) {
        if (this.password === password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong");
        }
        else {
            console.log("Sai mat khau");
        }
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Dang xuat thanh cong");
        }
    }
}
class userAcc1 extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login(password) {
        if (this.status === "banned") {
            console.log("Tai khaon da bi khoa");
            return;
        }
        if (this.password === password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong");
        }
        else {
            console.log("Sai mai khau");
        }
    }
}
class adminAcc extends Account1 {
    banUser(user) {
        user.status = "banned";
        console.log(`Nguoi dung ${user.userName} da bi khoa`);
    }
}
const user3 = new userAcc1(1, "tung", "123456", true, "nguoi dung", "active");
const user4 = new userAcc1(2, "minh", "123456", true, "nguoi dung", "active");
const admin = new adminAcc(99, "admin", "adminpass", true, "admin");
user1.login("123456");
user2.login("123456");
admin.banUser(user2);
user2.login("123456");
