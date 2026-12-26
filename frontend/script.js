const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const button = document.getElementById("new-quote");

async function showQuote() {
  const response = await fetch(
    "https://8zllywj3o46xs6vhpor4qohi.trainees.hosting.cyf.academy/"
  );
  const data = await response.json();
  quoteElement.textContent = data.quote;
  authorElement.textContent = `- ${data.author}`;
}

button.addEventListener("click", showQuote);
showQuote();
