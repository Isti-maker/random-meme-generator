const generateBtn = document.getElementById('generate-btn');
const memeImage = document.getElementById('meme-image');
const memeTitle = document.getElementById('meme-title');

async function fetchMeme() {
  try {
    const response = await fetch('https://api.imgflip.com/get_memes');
    const data = await response.json();
    const memes = data.data.memes;
    const randomMeme = memes[Math.floor(Math.random() * memes.length)];
    
    memeImage.src = randomMeme.url;
    memeImage.style.display = 'block';
    memeTitle.innerText = randomMeme.name;
  } catch (error) {
    memeTitle.innerText = 'Failed to fetch meme. Try again!';
    memeImage.style.display = 'none';
    console.error(error);
  }
}

generateBtn.addEventListener('click', fetchMeme);

