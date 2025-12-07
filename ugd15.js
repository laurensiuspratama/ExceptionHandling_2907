class SeatNotAvailableError_2907 extends Error {
    constructor(seat) {
        super(`Kursi ${seat} sudah terbooking`);
        this.name = "SeatNotAvailableError";
        this.seat = seat;
    }
}

class PaymentFailedError_2907 extends Error {
    constructor(reason) {
        super(reason);
        this.name = "PaymentFailedError";
        this.reason = reason;
    }
}
class BookingService_2907 {
    
    static validateAge_2907(age, movieRating) {
        if (age < 17 && movieRating === "R") {
            throw new SeatNotAvailableError_2907("Umur tidak tersedia"); 
        }
    }

    static checkSeatAvailability_2907(seatNumber) {
        return new Promise((resolve, reject) => {
            const bookedSeats = ["A1", "A2", "A3", "A4", "A5"];
            
            setTimeout(() => {
                if (bookedSeats.includes(seatNumber)) {
                    reject(new SeatNotAvailableError_2907(seatNumber));
                } else {
                    resolve(true);
                }
            }, 100);
        });
    }

    static async processPayment_2907(amount) {
        if (amount < 50000) {
            throw new PaymentFailedError_2907("Saldo tidak mencukupi (min. Rp50.000)");
        }
        return true;
    }

    static async bookTicket_2907(name, age, seat, movieRating, amount) {
        try {
            if (age < 17 && movieRating === "R") {
                 const err = new SeatNotAvailableError_2907(seat);
                 err.message = `Umur ${age} tahun tidak boleh nonton film R`;
                 throw err;
            }
            await this.checkSeatAvailability_2907(seat)
            await this.processPayment_2907(amount);
            return {
                name: name,
                seat: seat,
                movieRating: movieRating,
                status: 'Tiket berhasil dipesan'
            };

        } catch (error) {
            throw error;
        } finally {
            console.log("Cleanup booking session");
        }
    }
}

async function testBooking_2907() {
    const tests = [
        { name: "Budi", age: 15, seat: "A3", rating: "R" },    
        { name: "Andi", age: 20, seat: "A1", rating: "SU" },  
        { name: "Cici", age: 25, seat: "B7", rating: "SU", amount: 30000 }, 
        { name: "Dedi", age: 22, seat: "C5", rating: "SU", amount: 75000 }  
    ];

    for (const test of tests) {
        try {
            const result = await BookingService_2907.bookTicket_2907(
                test.name, test.age, test.seat, test.rating, test.amount || 0
            );
            console.log("Berhasil:", result);
            
        } catch (error) {
            if (error instanceof SeatNotAvailableError_2907) {
                if(error.message.includes("Umur")) {
                    console.log(`Kursi/Umur tidak tersedia: ${error.message}`);
                } else {
                    console.log(`Kursi/Umur tidak tersedia: ${error.seat}`);
                }
            } else if (error instanceof PaymentFailedError_2907) {
                console.log(`Pembayaran gagal: Pembayaran gagal: ${error.message}`);
            } else {
                console.log("Error tidak dikenal:", error.message);
            }
        }
    }
}

testBooking_2907();





