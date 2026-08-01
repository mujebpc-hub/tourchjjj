// script.js

// मैनुअल articles data
const articles = [
  {
    title: "प्रकृति का सुंदर दृश्य",
    image: "default.png"
  },
  {
    title: "तकनीक के नए आयाम",
    image: "default.png"
  }
];

// Articles को दिखाने का function
function displayArticles() {
  const container = document.getElementById('articlesContainer');
  container.innerHTML = "";
  for (const article of articles) {
    const div = document.createElement('div');
    div.className = 'article';
    div.innerHTML = `
      <img src="${article.image}" alt="${article.title}" />
      <h3>${article.title}</h3>
    `;
    container.appendChild(div);
  }
}

// Search function
function searchArticles() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = articles.filter(a => a.title.toLowerCase().includes(query));
  const container = document.getElementById('articlesContainer');
  container.innerHTML = "";
  for (const article of filtered) {
    const div = document.createElement('div');
    div.className = 'article';
    div.innerHTML = `
      <img src="${article.image}" alt="${article.title}" />
      <h3>${article.title}</h3>
    `;
    container.appendChild(div);
  }
}

// Torch toggle
let torchOn = false;
function toggleTorch() {
  torchOn = !torchOn;
  const btn = document.getElementById('torchBtn');
  if (torchOn) {
    btn.innerText = "लाइट ऑफ";
    btn.classList.remove('off');
    // मोबाइल torch ऑन करने का कोड यहाँ आएगा (Limited support)
    alert("Torch ON (यह Web API support पर निर्भर है)");
  } else {
    btn.innerText = "लाइट ऑन";
    btn.classList.add('off');
    // मोबाइल torch ऑफ करने का कोड यहाँ आएगा
    alert("Torch OFF");
  }
}

// Redirect to kid-friendly game page
function redirectToGame() {
  window.location.href = "kid_friendly_game.html"; // ये लिंक अपनी गेम पेज की तरफ change करें
}
