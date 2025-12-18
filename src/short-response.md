# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. **Composition:**  A house *has* rooms; rooms are parts of a house, not types of houses.
2. **Inheritance:**  A bicycle *is a* type of vehicle.

3. **Composition:** A school *has* teachers; teachers exist independently of a school.

4. **Inheritance:**  A penguin *is a* type of bird.

5. **Composition:**  An order *has* order items; items belong to an order.

6. **Inheritance:**  A checking account *is a* type of bank account.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making a property private protects the internal state of an object. It prevents outside code from modifying data in unsafe or unintended ways and ensures changes go through controlled methods.

b) The `name` property is public because it’s safe and useful to read directly. The `books` and `checkedOut` arrays are private because they represent internal state that must stay consistent.
If they were public, external code could accidentally remove books without proper tracking or mark books as checked out without validation. Keeping them private ensures all changes happen through controlled methods.


---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The following properties should be private:
- `balance`: to prevent any unauthorized changes to the account balance.
- `transactions`: to prevent deletion or tampering with transaction history.
These properties should only be modified through specific class methods.
b)Rewritten class...

```js
class BankAccount {
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  get balance() {
    return this.#balance;
  }

  get transactions() {
    return [...this.#transactions]; 
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be positive");
    }
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be positive");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient funds");
    }
    this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount });
  }
}
```

c) The original `withdraw` method has a logic flaw because it allows withdrawing more money than the account balance. It also allows to withdraw negative amounts. The rewritten version fixes this by validating the amount and checking for sufficient funds before completing the withdrawal.
