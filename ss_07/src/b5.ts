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

let lo:Account = new UserAcc(1,"chiến", "chien123", "admin", "active");
lo.login();
lo.logout();
let log:Account = new UserAcc(1,"chiến", "chien123", "admin", "banned");
log.login();