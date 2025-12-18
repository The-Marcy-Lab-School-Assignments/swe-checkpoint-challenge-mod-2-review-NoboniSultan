// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }

}

class Library {
    #books;
    #checkedOut;
    constructor(name) {
        this.name = name;
        this.#books = [];
        this.#checkedOut = [];
    }
    getBooks() {
        return this.#books;
    }
    getCheckedOut() {
        return this.#checkedOut;
    }
    addBook(book) {
        this.#books.push(book);
    }
    checkoutBook(title) {
        const index = this.#books.findIndex(
            (book) => book.title === title);

        if (index === -1) {
            return false;
        }

        const [book] = this.#books.splice(index, 1);
        book.isAvailable = false;
        this.#checkedOut.push(book);
        return true;
    }
    returnBook(title) {
        const index = this.#checkedOut.findIndex(
            (book) => book.title === title);

        if (index === -1) {
            return false;
        }

        const [book] = this.#checkedOut.splice(index, 1);
        book.isAvailable = true;
        this.#books.push(book);
        return true;
    }

}

module.exports = { Book, Library };
