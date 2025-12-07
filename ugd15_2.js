class InvalidSeatFormatError_2907 extends Error {
    constructor(seat) {
        super(`Format kursi ${seat} tidak valid. Gunakan huruf+nomer (contoh: A12)`);
        this.name = "InvalidSeatFormatError";
        this.seat = seat;
    }
}

class RowNotExistError_2907 extends Error {
    constructor(row) {
        super(`Baris ${row} tidak tersedia`);
        this.name = "RowNotExistError";
        this.row = row;
    }
}

class SeatManager_2907 {
    
    static parseSeat_2907(seat) {
        const regex = /^[A-J]\d+$/;
        
        if (!regex.test(seat)) {
            throw new InvalidSeatFormatError_2907(seat);
        }
        return seat;
    }

    static async loadLayout_2907() {
        return new Promise((resolve, reject) => {
           resolve(true);
        });
    }

    static async validateRow_2907(seat) {
        const row = seat.charAt(0); 
        if (row > 'J') { 
             throw new RowNotExistError_2907(row);
        }
        return true;
    }

    static async reserveSeat_2907(seat) {
        try {

            this.parseSeat_2907(seat);
            await this.loadLayout_2907();

            console.log(`Kursi ${seat} berhasil di-reserve`);

        } catch (error) {
            if (error instanceof InvalidSeatFormatError_2907) {
                console.log(`Gagal reserve: ${error.message}`);
            } else if (error instanceof RowNotExistError_2907) {
                 console.log(`Gagal reserve: ${error.message}`);
            }
            throw error; 
        } finally {
            console.log("Release seat lock");
        }
    }
}
async function testSeatManager_2907() {
    const seats = ["A12", "K5", "Z99", "B10", "A1"];

    for (const seat of seats) {
        try {
            await SeatManager_2907.reserveSeat_2907(seat);
        } catch (error) {
            if (error instanceof InvalidSeatFormatError_2907) {
                console.log(`Format salah: ${error.seat}`);
            } else if (error instanceof RowNotExistError_2907) {
                console.log(`Baris tidak ada: ${error.row}`);
            } 
        }
    }
}

testSeatManager_2907();