var currentTitle;
var score = 0;
var onionButton = document.getElementById('onion-button');
var notButton = document.getElementById('not-button');
var titleElement = document.getElementById('article-title');
var scoreElement = document.getElementById('score');
var highscoreElement = document.getElementById('high-score');
var snackbarContainer = document.querySelector('#toast-container');
var lastFiftyArticles = [];
var number;

if (storageAvailable('localStorage')) {
	var highscore = localStorage.getItem('onion-highscore');
	highscoreElement.style.display = "block";
	if (localStorage.getItem('onion-highscore')) {
		highscoreElement.innerHTML = "High Score: " + highscore;
	}
}

function toTitleCase(str) {
    return str.replace(/\w\S*/g, function(txt){return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();});
}

setNewTitle();	

onionButton.addEventListener('click', function() {
	guess(0);
}, false);

notButton.addEventListener('click', function() {
	guess(1);
}, false);

function guess(answer) {
	var correct = answer === number;
	snackbarContainer.MaterialSnackbar.showSnackbar({
		message: correct ? 'You got it right!' : 'Nope, maybe next time.',
		timeout: 1000
	});
	if (correct) {
		score += 1;
		if (highscore !== undefined && score > highscore) {
			highscore = score;
			localStorage.setItem('onion-highscore', highscore);
			highscoreElement.innerHTML = "High Score: " + highscore;
		}
		scoreElement.innerHTML = score;
	}
	setNewTitle();
}

function setNewTitle() {
	// Pick the source first so it stays 50/50 even though the lists differ in size.
	number = Math.round(Math.random());
	var headlines = number === 0 ? HEADLINES.onion : HEADLINES.not;
	do {
		currentTitle = headlines[Math.floor(Math.random() * headlines.length)];
	} while (lastFiftyArticles.indexOf(currentTitle) !== -1);
	lastFiftyArticles.push(currentTitle);
	if (lastFiftyArticles.length > 50) {
		lastFiftyArticles.shift();
	}
	titleElement.textContent = toTitleCase(currentTitle);
	titleElement.style.display = "block";
}

function storageAvailable(type) {
	try {
		var storage = window[type],
			x = '__storage_test__';
		storage.setItem(x, x);
		storage.removeItem(x);
		return true;
	}
	catch(e) {
		return false;
	}
}