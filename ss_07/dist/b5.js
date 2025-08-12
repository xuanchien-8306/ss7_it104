"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login() {
        console.log("Phương thức login của lớp account");
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
        else {
            console.log("Bạn chưa đăng nhập");
        }
    }
}
class UserAcc extends Account {
    status;
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khoá");
        }
    }
}
let lo = new UserAcc(1, "chiến", "chien123", "admin", "active");
lo.login();
lo.logout();
let log = new UserAcc(1, "chiến", "chien123", "admin", "banned");
log.login();
