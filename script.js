// Update header text
const header = document.querySelector('#header');

function colourchanger() {
  const body = document.querySelector('body');
  if (body.style.background == 'pink') {
    body.style.background = 'green';
    const header = document.querySelector('#header');
    header.style.background = 'pink';
  } else if (body.style.background == 'green') {
    body.style.background = 'pink';
    const header = document.querySelector('#header');
    header.style.background = 'green';
  } else {
    body.style.background = 'green';
    const header = document.querySelector('#header');
    header.style.background = 'pink';
  }
}

const arrayTitles = ['Life of a Showgirl', 'Fearless', '1989'];
const albums = {
  'Life of a Showgirl': ['Opalite', 'Father Figure', 'The Fate of Ophelia'],
  1989: ['Style', 'Clean', 'Is it Over Now?'],
  Fearless: ['You Belong With Me', 'Fifteen', 'Love Story'],
  Red: ['I Knew You Were Trouble', 'Begin Again', 'All Too Well']
};

let albumCounter = 0;

function albumchange() {
  console.log(albumCounter);

  if (albumCounter < arrayTitles.length - 1) {
    albumCounter = albumCounter + 1;
  } else {
    albumCounter = 0;
  }

  const title = document.querySelector('#title');
  const selectedAlbum = arrayTitles[albumCounter];
  title.textContent = selectedAlbum;

  const list = document.querySelector('#newtracks');

  list.innerHTML = '';

  const tracks = albums[selectedAlbum] || [];
  BuildListElement(tracks, list);
  }

function changealbum(albumname) {
	const tracks = albums[albumname];
	const list = document.querySelector('#newtracks');
  list.innerHTML = '';
  BuildListElement(tracks, list);
  const albumtitle = document.querySelector('#title');
  albumtitle.textContent = albumname
}


function BuildListElement(listitems, container) {
for (let i = 0; i < listitems.length; i++) {
  const li = document.createElement('li'); 
    li.textContent = listitems[i];              
    container.appendChild(li);   
  }}
