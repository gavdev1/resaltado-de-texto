const searchInput = document.querySelector('#searchInput');
const content = document.querySelector('#content');

const originalText = content.textContent;

event();

function event() {
  searchInput.addEventListener('input', getSearch);
}

function getSearch(e) {
  const query = e.target.value.trim();
  
  if (query.length === 0) {
    content.textContent = originalText;
    return;
  }

  const words = [...new Set(query.split(/\s+/))]; 
  markText(words);
}

function markText(searchWords) {
  let newHTML = originalText;

  searchWords.forEach(word => {
    if (word.length < 2) return;
    
    const regex = new RegExp(`(${word})`, 'gi');
    newHTML = newHTML.replace(regex, '<mark>$1</mark>');
  });

  content.innerHTML = newHTML;
}
