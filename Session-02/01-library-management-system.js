// Create a copy of books and objects.
function copyBooks(books) {
  const copiedBooks = [];
  for (const book of books) {
    copiedBooks.push({ ...book });
  }
  return copiedBooks;
}

// Process all loan requests in order.
function processLoans(books, requests) {
  const updatedBooks = copyBooks(books);
  const borrowed = [];
  const rejected = [];

  for (const id of requests) {
    let found = false;

    for (const book of updatedBooks) {
      if (book.id === id) {
        found = true;

        if (book.copies > 0) {
          book.copies--;
          borrowed.push(id);
        } else {
          rejected.push({
            id: id,
            reason: "Out of Stock",
          });
        }
        break;
      }
    }

    if (!found) {
      rejected.push({
        id: id,
        reason: "Not Found",
      });
    }
  }

  return {
    books: updatedBooks,
    borrowed: borrowed,
    rejected: rejected,
  };
}
