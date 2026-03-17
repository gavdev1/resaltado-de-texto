const searchInput = document.querySelector < HTMLInputElement > ('#searchInput');
const content = document.querySelector < HTMLElement > ('#content');

const originalText: string = content?.textContent || "";

event();

function event() {
  searchInput.addEventListener('input', getSearch);
}


function getSearch(e: Event): void {
  const target = e.target as HTMLInputElement;
  const query: string = target.value.trim();
  
  if (query.length === 0) {
    if (content) content.textContent = originalText;
    return;
  }
  
  const words: string[] = [...new Set(query.split(/\s+/))];
  markText(words);
}

function markText(searchWords: string[]): void {
  if (!content) return;
  
  let newHTML: string = originalText;
  
  searchWords.forEach((word: string) => {
    if (word.length < 2) return;
    
    ''
    const regex = new RegExp(`(${word})`, 'gi');
    newHTML = newHTML.replace(regex, '<mark>$1</mark>');
  });
  
  content.innerHTML = newHTML;
}

initEvents();