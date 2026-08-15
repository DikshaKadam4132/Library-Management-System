let books = [
    {
        id: 1,
        title: "Java Programming",
        author: "Jack",
        category: "Programming",
        quantity: 5,
        issued: 0,
        status: "Available"
    },

    {
        id: 2,
        title: "Theory of Computation",
        author: "Vivek Kulkarni",
        category: "TOC",
        quantity: 3,
        issued: 1,
        status: "Available"
    },

    {
        id: 3,
        title: "Database Management System",
        author: "Mahesh Kumar",
        category: "Database",
        quantity: 2,
        issued: 2,
        status: "Unavailable"
    }
];

const savedBooks = localStorage.getItem("books");

if(savedBooks){
    books = JSON.parse(savedBooks);
}

//connect javascript to html
const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search-input");
const bookForm = document.getElementById("book-form");
const totalBooks = document.getElementById("total-books");
const availableBooks = document.getElementById("available-books");
const issuedBooks = document.getElementById("issued-books");

const dashboardBtn = document.getElementById("dashboard-btn");
const booksBtn = document.getElementById("books-btn");
const issueBtn = document.getElementById("issue-btn");
const returnBtn = document.getElementById("return-btn");
const dashboardSection = document.getElementById("dashboard-section");
const booksSection = document.getElementById("books-section");

// Dashboard button
dashboardBtn.addEventListener("click", () => {
    dashboardSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Books button
booksBtn.addEventListener("click", () => {
    booksSection.scrollIntoView({
        behavior: "smooth"
    });
});


// Issue Book button
issueBtn.addEventListener("click", () => {
    booksSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Return Book button
returnBtn.addEventListener("click", () => {
    booksSection.scrollIntoView({
        behavior: "smooth"
    });
});


function updateDashboard(){
    totalBooks.textContent = books.length;

    const availableCount = books.filter((book) => 
        book.status === "Available").length;
    availableBooks.textContent = availableCount;

    const issuedCount = books.filter((book) => 
        book.issued > 0 ).length;
    issuedBooks.textContent = issuedCount;

}


function displayBooks(bookArray = books) {
    bookList.innerHTML = "";

    bookArray.forEach((book) => {
        bookList.innerHTML += `
        <div class = "book-card">
            <h3>${book.title}</h3>
            <p>Author : ${book.author}</p>
            <p>Category : ${book.category}</p>
            <p>Status : ${book.status}</p>
            ${
                book.status === "Available"
                ?`
                <button
                    class="issue-btn"
                    onclick="issueBook(${book.id})">
                    Issue Book
                </button>
                `
                :""
            }

            ${
                book.issued > 0 
                ?`
                    <button
                        class="return-btn"
                        onclick="returnBook(${book.id})">
                        Return Book
                    </button>
                `
                :""
            }

            <button 
                class = "delete-btn" 
                onclick="deleteBook(${book.id})">
                Delete
            </button>
        </div>` ;
    });
};

displayBooks();
updateDashboard();

function updateStatus(book) {

    if (book.issued >= book.quantity) {
        book.status = "Unavailable";
    } else {
        book.status = "Available";
    }
}
//function to issue book
function issueBook(id){
    const book = books.find((book) => book.id === id);
    if(book.issued >= book.quantity){
        alert("No copies of this book are available.");
        return;
    }
    book.issued++;
    updateStatus(book);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
    updateDashboard();
}

//Return book
function returnBook(id) {

    const book = books.find((book) => book.id === id);
    if (book.issued <= 0) {
        alert("No copies of this book are currently issued.");
        return;
    }
    book.issued--;
    updateStatus(book);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
    updateDashboard();
}

//Return Book
function deleteBook(id){
    books = books.filter((book) => book.id !== id); // removes the book with  given id
    localStorage.setItem("books", JSON.stringify(books)); // localStorage is updated with new book array
    displayBooks(); // updates list on webpage
    updateDashboard();
}

//Search for a book
searchInput.addEventListener("input", (event) => {
    const searchText = event.target.value.toLowerCase();
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchText)
    );

    displayBooks(filteredBooks);
});

//Add a book
bookForm.addEventListener("submit", (event) => {
    event.preventDefault(); // stop default submision
    // getting user's entered value in the variables
    const title = document.getElementById("book-title").value ;
    const author = document.getElementById("book-author").value;
    const category = document.getElementById("book-category").value;

    const quantity = Number(
        document.getElementById("book-quantity").value
    );
    // create new book object
    const newBook = {
        id: books.length +1,
        title : title,
        author: author,
        category : category,
        quantity : quantity,
        issued : 0,
        status : "Available"
    };
     // Add new book to the books array
    books.push(newBook);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
    updateDashboard();
    bookForm.reset();
});



