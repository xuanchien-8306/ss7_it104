class Account{
    id: number;
    userName: string
    private password: string;
    isLogin: boolean;
    role: string;
    constructor(id:number, userName: string, password:string, role: string){
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;        
    }

    login():void{
        console.log("Phương thức login của lớp account");
    }

    logout():void{
        if(this.isLogin){
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }else{
            console.log("Bạn chưa đăng nhập");
        }
    }
}

class UserAcc extends Account{
    status: "active" | "banned";
    constructor(id: number, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;   
    }

    login(): void {
        if(this.status === "active"){
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        }else if(this.status === "banned"){
            console.log("Tài khoản đã bị khoá");
        }
    }
}

class AdminAcc extends Account{
    constructor(id: number, userName: string, password: string, role: string) {
        super(id, userName, password, role);
    }

    banUser(user: UserAcc): void{
        if(user.status !== "banned"){
            user.status ="banned";
            console.log(`Người dùng ${user.userName} đã bị khoá`);
        }else{
            console.log(`Người dùng ${user.userName} đã bị khoá trước đó`);
        }
    }

}

let user1 = new UserAcc(2, "Nguyễn Văn A", "a123", "user", "active");
let admin1 = new AdminAcc(100, "Quản trị viên", "admin123", "admin");
console.log("Trạng thái ban đầu:", user1.status);
admin1.banUser(user1);
console.log("Trạng thái sau khi khoá:", user1.status);
user1.login();