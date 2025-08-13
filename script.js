// Show selected section
function showSection(sectionId) {
  document.querySelectorAll("section").forEach(section => {
    section.classList.remove("visible");
  });
  document.getElementById(sectionId).classList.add("visible");
}

// Load full article list
function loadArticles() {
  const list = document.getElementById("article-list");
  list.innerHTML = "";
  const articles = JSON.parse(localStorage.getItem("articles") || "[]");

  articles.forEach((article, index) => {
    const el = document.createElement("article");
    el.innerHTML = `
      <h3>${article.title}</h3>
      <p>${article.content}</p>
      <button onclick="deleteArticle(${index})">Delete</button>
    `;
    list.appendChild(el);
  });
}

// Load previews (latest 3) to homepage
function loadPreviews() {
  const container = document.getElementById("preview-articles");
  if (!container) return;

  container.innerHTML = "";
  const articles = JSON.parse(localStorage.getItem("articles") || "[]").slice(-3).reverse();

  if (articles.length === 0) {
    container.innerHTML = "<p>No articles yet. Add one now!</p>";
    return;
  }

  articles.forEach(article => {
    const el = document.createElement("article");
    el.innerHTML = `
      <h4>${article.title}</h4>
      <p>${article.content.substring(0, 100)}...</p>
    `;
    container.appendChild(el);
  });
}

// Save new article
document.getElementById("articleForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  const articles = JSON.parse(localStorage.getItem("articles") || "[]");
  articles.push({ title, content });
  localStorage.setItem("articles", JSON.stringify(articles));

  document.getElementById("articleForm").reset();
  showSection('articles');
  loadArticles();
  loadPreviews();
});

// Delete one article
function deleteArticle(index) {
  const articles = JSON.parse(localStorage.getItem("articles") || "[]");
  articles.splice(index, 1);
  localStorage.setItem("articles", JSON.stringify(articles));
  loadArticles();
  loadPreviews();
}

// Clear all articles
function clearArticles() {
  if (confirm("Are you sure you want to delete all articles?")) {
    localStorage.removeItem("articles");
    loadArticles();
    loadPreviews();
  }
}

// Initialize on load
window.onload = function() {
  showSection('home');
  loadArticles();
  loadPreviews();
};
