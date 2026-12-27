const list = document.getElementById("workshops");
const workshops = list.querySelectorAll("li");
const featured = document.getElementById("js");
const cancelled = document.getElementById("css");
const count = document.getElementById("count");

// hidden only hides the CSS item from view. The element still in the
// document, so getElementById("css") still finds it and it is still counted.
// using remove() delete the element from the document.
cancelled.remove();

// append() moves the existing JavaScript item to the END of the list,
// but it should be first. we use insertBefore() to move it to the beginning of the list,
// before the first child of the list. which moves it without creating a copy.
list.insertBefore(featured, list.firstChild);

// the class was added to the whole list (ul), so every row turned
// green and bold. we add the "featured" class to the JavaScript item only.
featured.classList.add("featured");

// workshops was selected with querySelectorAll at the start, before
// CSS was removed, so it still had 4 items.
// count the list's current children after the changes.
count.textContent = list.children.length;
