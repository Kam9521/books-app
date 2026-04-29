"use strict";

{
  const select = {
    templateOf: {
      book: "#template-book",
    },
    containerOf: {
      booksList: ".books-list",
    },
  };

  const templates = {
    book: Handlebars.compile(
      document.querySelector(select.templateOf.book).innerHTML,
    ),
  };

  const favoriteBooks = [];
  const filters = [];

  const app = {};

  app.init = function () {
    console.log("App started");
    this.renderBooks();
    this.initActions();
  };

  app.renderBooks = function () {
    const booksList = document.querySelector(select.containerOf.booksList);

    // Render all books from data source
    for (let bookData of dataSource.books) {
      const generatedHTML = templates.book(bookData);
      const generatedDOM = utils.createDOMFromHTML(generatedHTML);

      booksList.appendChild(generatedDOM);
    }
  };

  app.initActions = function () {
    const booksList = document.querySelector(select.containerOf.booksList);
    const filtersForm = document.querySelector(".filters");

    // Handle double click on book cover using event delegation
    booksList.addEventListener("dblclick", function (event) {
      event.preventDefault();

      const clickedElement = event.target.offsetParent;

      if (clickedElement.classList.contains("book__image")) {
        const bookId = clickedElement.getAttribute("data-id");

        // Add or remove book from favorites
        if (!favoriteBooks.includes(bookId)) {
          clickedElement.classList.add("favorite");
          favoriteBooks.push(bookId);
        } else {
          clickedElement.classList.remove("favorite");

          const index = favoriteBooks.indexOf(bookId);
          favoriteBooks.splice(index, 1);
        }

        console.log(favoriteBooks);
      }
    });
      app.filterBooks = function () {
        for (let book of dataSource.books) {
          let shouldBeHidden = false;

          for (let filter of filters) {
            if (book.details[filter] !== true) {
              shouldBeHidden = true;
            }
          }

          const bookImage = document.querySelector(
            '.book__image[data-id="' + book.id + '"]',
          );

          if (shouldBeHidden) {
            bookImage.classList.add("hidden");
          } else {
            bookImage.classList.remove("hidden");
          }
        }
      };

    // Handle filter checkbox clicks
    filtersForm.addEventListener("click", function (event) {
      if (
        event.target.tagName === "INPUT" &&
        event.target.type === "checkbox" &&
        event.target.name === "filter"
      ) {
        const filterValue = event.target.value;

        // Add active filter
        if (event.target.checked && !filters.includes(filterValue)) {
          filters.push(filterValue);
        }

        // Remove inactive filter
        if (!event.target.checked && filters.includes(filterValue)) {
          const index = filters.indexOf(filterValue);
          filters.splice(index, 1);
        }

          console.log(filters);
          app.filterBooks();
      }
    });
  };

  app.init();
}
