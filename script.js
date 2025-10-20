const elementsToChange = document.querySelectorAll(".js-target");
for (let i = 0; i < elementsToChange.length; i++) {
    const currentElement = elementsToChange[i];
    currentElement.innerText = "Modified by JavaScript!";
}

const button = document.querySelector(".event-button");
button.addEventListener("click", function () {
    alert("Hey there!");
});

const input = document.querySelector(".input-to-copy");
const paragraph = document.querySelector(".p-to-copy-to");

input.addEventListener("keyup", function () {
    input.value.length == 0 ? 
    paragraph.innerText = "Nothing has happened yet." : 
    paragraph.innerText = input.value;
});

const responseFromServer = `{"name": "Luna","age": 10,"breed": "Havanese","location": {"city":"Seattle","state": "WA"}}`;

console.log(responseFromServer); // a string

const responseObject = JSON.parse(responseFromServer);

console.log(responseObject.name); // just the name
console.log(responseObject.location.city); // just the city
console.log(responseObject); // the whole object

const el = document.getElementById("book-block");

const book_URL = "https://gutendex.com/books/?topic=children";

async function addAnotherBook() {
    const promise = await fetch(book_URL);
    const processedResponse = await promise.json();
    const p = document.createElement("p");
    var x = Math.floor(Math.random() * 10) + 1;
    p.innerHTML = processedResponse.results[x].title
    el.appendChild(p)
}

document.getElementById("book-btn").addEventListener("click", addAnotherBook);

// should return Alice's Adventures in Wonderland with results[0].title
// Little Women; Or, Meg, Jo, Beth, and Amy with results[1].title
