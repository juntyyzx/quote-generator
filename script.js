// 1. Адрес API
const API_URL = "https://dummyjson.com/quotes/random";

// 2. Находим элементы на странице по id
const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const tweetLink = document.getElementById("tweet-quote");

// 3. Функция: получить цитату и показать её
async function getQuote() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Ошибка сервера: " + response.status);
    }

    const data = await response.json(); // { id, quote, author }

    textEl.textContent = data.quote;
    authorEl.textContent = data.author;

    // Обновляем ссылку для твита
    const tweetText = `"${data.quote}" — ${data.author}`;
    tweetLink.href =
      "https://twitter.com/intent/tweet?text=" + encodeURIComponent(tweetText);
  } catch (error) {
    console.error(error);
    textEl.textContent = "Не удалось загрузить цитату. Попробуйте ещё раз.";
    authorEl.textContent = "";
  }
}

// 4. Клик по кубику — новая цитата
newQuoteBtn.addEventListener("click", getQuote);

// 5. Первая цитата при загрузке страницы
getQuote();