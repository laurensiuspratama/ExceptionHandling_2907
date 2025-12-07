const readline = require('readline');

class LoginError_2907 extends Error {
    constructor(message) {
        super(message);
        this.name = "LoginError";
    }
}

class ValidationError_2907 extends LoginError_2907 {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

class AuthError_2907 extends LoginError_2907 {
    constructor(message) {
        super(message);
        this.name = "AuthError";
    }
}

class SystemError_2907 extends LoginError_2907 {
    constructor(message) {
        super(message);
        this.name = "SystemError";
    }
}

class LoginSystem_2907 {
    
    static validateInput_2907(username, password) {
        if (!username || !password) {
            throw new ValidationError_2907("Username atau password tidak boleh kosong");
        }
        if (typeof username !== 'string' || typeof password !== 'string') {
            throw new ValidationError_2907("Input harus berupa text");
        }
        if (username.length < 4) {
            throw new ValidationError_2907("Username terlalu pendek (min 4 karakter)");
        }
        if (password.length < 6) {
            throw new ValidationError_2907("Password terlalu pendek (min 6 karakter)");
        }
    }

    static authenticate_2907(username, password) {
        if (username !== "adminsaya") {
            throw new AuthError_2907("Username tidak terdaftar");
        }
        if (password !== "pw2907") {
            throw new AuthError_2907("Password salah");
        }
        return "Login Berhasil -> Selamat Datang!";
    }

    static attemptLogin_2907(username, password) {
        try {
            this.validateInput_2907(username, password);

            const result = this.authenticate_2907(username, password);
            console.log(result);
            return true; 

        } catch (error) {
            if (error instanceof LoginError_2907) {
                throw error;
            } else {
                throw new SystemError_2907("Terjadi kesalahan sistem yang tidak diketahui: " + error.message);
            }
        } finally {
            console.log("Sesi login diproses.");
        }
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function promptLogin() {
    console.log("\n--- SILAKAN LOGIN ---");
    console.log("(Hint: user='adminsaya', pass='pw2907')");
    
    rl.question('Username: ', (username) => {
        rl.question('Password: ', (password) => {
            
            try {
                const isSuccess = LoginSystem_2907.attemptLogin_2907(username, password);
                if (isSuccess) {
                    rl.close();
                    process.exit(0);
                }
            } catch (error) {
                if (error instanceof ValidationError_2907) {
                    console.error(`\n[X] Validasi Gagal: ${error.message}`);
                } else if (error instanceof AuthError_2907) {
                    console.error(`\n[!] Gagal Login: ${error.message}`);
                } else if (error instanceof SystemError_2907) {
                    console.error(`\n[!!!] Error Sistem: ${error.message}`);
                } else {
                    console.error(`\n[?] Error Unknown: ${error.message}`);
                }
                
                promptLogin();
            }
        });
    });
}

promptLogin();