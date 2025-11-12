myLibrary = [];

function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title
    this.author = author;
    this.pages = pages;
    this.read = read; //true or false
};

Book.prototype.toggleRead = function(){ //to do this function in all book
    this.read = !this.read 
}

function addBookToLibrary(title, author, pages, read){
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    displayBooks();
}

function displayBooks(){
    const container = document.getElementById("container-book");
    container.innerHTML = "";

    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("card-book");
        card.dataset.id = book.id;

        card.innerHTML = 
        `<h3> ${book.title} </h3>
         <p> <strong>Author : </strong> ${book.author} </p>
         <p> <strong>Pages : </strong> ${book.pages} </p>
         <p> <strong>Status : </strong> ${book.read ? "Read" : "Not Read Yet"} </p>
         <button class="toggleBook">Toggle Read</button>
         <button class="removeBook">Remove</button>`

        container.append(card);
    })
}

document.getElementById("container-book").addEventListener("click", (e)=>{
    const id = e.target.parentElement.dataset.id;

    if(e.target.classList.contains("removeBook")){
        const index = myLibrary.findIndex((book)=> book.id === id);
        if(index !== -1){
            myLibrary.splice(index, 1);
            displayBooks();
        }
    }

    if(e.target.classList.contains("toggleBook")){
        const togBook = myLibrary.find((book)=> book.id === id);
        if(togBook){
            togBook.toggleRead();
            displayBooks();
        }
    }
})

const newBookButton = document.getElementById("newBookBtn");
const formBook = document.getElementById("formbook");

newBookButton.addEventListener("click", ()=>{
    formBook.classList.toggle("hidden");
})

formBook.addEventListener("submit", (e)=>{
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

    addBookToLibrary(title, author, pages, read);

    formBook.reset();

    formBook.classList.toggle("hidden");
})
addBookToLibrary("Harry Potter", "J.K. Rowling", 800, true);
addBookToLibrary("Atomic Habits", "James Clear", 320, false);