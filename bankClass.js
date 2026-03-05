class bank {
    #balance;
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }   
    get getBalance() {
        return this.#balance;
    }
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Deposited: $${amount}. New balance: $${this.#balance}`);
        } else {
            console.log('Deposit amount must be positive.');
        }   
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            console.log(`Withdrew: $${amount}. New balance: $${this.#balance}`);
        } else {
            console.log('Withdrawal amount must be positive and less than or equal to the current balance.');
        }   
    }
    getBalance() {
        return this.#balance;
    }
}
const myBank = new bank(1000);
myBank.deposit(500);
myBank.withdraw(200);
console.log(`Current balance: $${myBank.getBalance()}`);

// myBank.#balance; // SyntaxError: Private field '#balance' must be declared in an enclosing class