'use strict';

{
  class BooksList {
    constructor() {
      const thisBooksList = this;

      thisBooksList.select = {
        templateOf: {
          book: '#template-book'
        },
        containerOf: {
          booksList: '.books-list'
        },
        filters: '.filters'
      };

      thisBooksList.templates = {
        book: Handlebars.compile(
          document.querySelector(thisBooksList.select.templateOf.book)
            .innerHTML
        ),
      };

      thisBooksList.favoriteBooks = [];
      thisBooksList.filters = [];

      thisBooksList.renderBooks();
      thisBooksList.initActions();
    }

    renderBooks() {
      const thisBooksList = this;

      thisBooksList.dom = {};
      thisBooksList.dom.booksList = document.querySelector(
        thisBooksList.select.containerOf.booksList
      );

      // Render all books from data source
      for (let bookData of dataSource.books) {
        const generatedHTML = thisBooksList.templates.book(bookData);
        const generatedDOM = utils.createDOMFromHTML(generatedHTML);

        thisBooksList.dom.booksList.appendChild(generatedDOM);
      }
    }

    initActions() {
      const thisBooksList = this;

      // Handle double click on book cover using event delegation
      thisBooksList.dom.booksList.addEventListener(
        'dblclick',
        function (event) {
          event.preventDefault();

          const clickedElement = event.target.offsetParent;

          if (clickedElement.classList.contains('book__image')) {
            const bookId = clickedElement.getAttribute('data-id');

            // Add or remove book from favorites
            if (!thisBooksList.favoriteBooks.includes(bookId)) {
              clickedElement.classList.add('favorite');
              thisBooksList.favoriteBooks.push(bookId);
            } else {
              clickedElement.classList.remove('favorite');

              const index = thisBooksList.favoriteBooks.indexOf(bookId);
              thisBooksList.favoriteBooks.splice(index, 1);
            }
          }
        }
      );

      const filtersForm = document.querySelector(thisBooksList.select.filters);

      // Handle filter checkbox clicks
      filtersForm.addEventListener('click', function (event) {
        if (
          event.target.tagName === 'INPUT' &&
          event.target.type === 'checkbox' &&
          event.target.name === 'filter'
        ) {
          const filterValue = event.target.value;

          // Add active filter
          if (
            event.target.checked &&
            !thisBooksList.filters.includes(filterValue)
          ) {
            thisBooksList.filters.push(filterValue);
          }

          // Remove inactive filter
          if (
            !event.target.checked &&
            thisBooksList.filters.includes(filterValue)
          ) {
            const index = thisBooksList.filters.indexOf(filterValue);
            thisBooksList.filters.splice(index, 1);
          }

          thisBooksList.filterBooks();
        }
      });
    }

    filterBooks() {
      const thisBooksList = this;

      // Hide books that do not match active filters
      for (let book of dataSource.books) {
        let shouldBeHidden = false;

        for (let filter of thisBooksList.filters) {
          if (book.details[filter] !== true) {
            shouldBeHidden = true;
          }
        }

        const bookImage = document.querySelector(
          '.book__image[data-id="' + book.id + '"]'
        );

        if (shouldBeHidden) {
          bookImage.classList.add('hidden');
        } else {
          bookImage.classList.remove('hidden');
        }
      }
    }
  }

  new BooksList();
}
