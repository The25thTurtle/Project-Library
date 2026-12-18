
document.querySelector("#bookForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    addBookToLibrary(data.title, data.author, Number(data.pages), data.read);
    displayBooks();
    event.target.reset();
    
});

const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    if (read.toLowerCase() === "yes") {
            this.read = true;
        }
    else {
            this.read = false;
    }
    this.id = crypto.randomUUID();   
    this.info = function() {
        if (this.read === true) {
            console.log(this.title+" by "+this.author+", "+this.pages+" pages, has been read");
        }
        else {
            console.log(this.title+" by "+this.author+", "+this.pages+" pages, not read yet");
        }
    }
}

Book.prototype.toggleRead = function() {
    
};

function addBookToLibrary(title, author, pages, read) {

    const newBook = new Book(title, author, pages, read);

    myLibrary.push(newBook);    

    console.log(myLibrary);
}


const libraryDiv = document.createElement("div");

document.body.append(libraryDiv);

function displayBooks() {
    
    myLibrary.forEach((newBook) => {
        
        const bookDiv = document.createElement("div");
        const bookTitle = document.createElement("h1");
        const bookAuthor = document.createElement("h3");
        const bookPages = document.createElement("p");
        const bookRead = document.createElement("p");
        const removeButton = document.createElement("button");
        const toggleButton = document.createElement("button");

        toggleButton.classList.add("toggleButton");
        removeButton.classList.add("removeButton");
        libraryDiv.classList.add("libraryDiv");
        bookDiv.classList.add("bookDiv");
        bookTitle.classList.add("bookTitle");
        bookAuthor.classList.add("bookAuthor");
        bookPages.classList.add("bookPages");
        bookRead.classList.add("bookRead");


        bookTitle.textContent = newBook.title;
        bookAuthor.textContent = newBook.author;
        bookPages.textContent = newBook.pages;
        removeButton.textContent = "Remove Book"
        if (newBook.read === true) {
            bookRead.textContent = "Has been read"
        }
        else {
            bookRead.textContent = "Has not been read"
        }
        toggleButton.textContent = "Toggle Read Status";

        removeButton.addEventListener("click", function() {
            const index = myLibrary.findIndex(book => book.id === newBook.id)
            myLibrary.splice(index, 1)
            displayBooks();
        });

        bookDiv.append(bookTitle, bookAuthor, bookPages, bookRead, removeButton, toggleButton);
        libraryDiv.append(bookDiv);
        }
    )
}

