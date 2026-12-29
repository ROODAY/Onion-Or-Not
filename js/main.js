var ONION = 0;
var NOT = 1;

var currentTitle;
var number;
var score = 0;
var highscore = 0;
var lastFiftyArticles = [];
var onionButton = document.getElementById('onion-button');
var notButton = document.getElementById('not-button');
var titleElement = document.getElementById('article-title');
var scoreElement = document.getElementById('score');
var highscoreElement = document.getElementById('high-score-value');
var verdictElement = document.getElementById('verdict');
var verdictResult = document.getElementById('verdict-result');
var verdictDetail = document.getElementById('verdict-detail');
var canStore = storageAvailable('localStorage');

if (canStore) {
	highscore = Number(localStorage.getItem('onion-highscore')) || 0;
	highscoreElement.textContent = highscore;
	document.getElementById('high-score').hidden = false;
}

setNewTitle();

onionButton.addEventListener('click', function() {
	guess(ONION);
});

notButton.addEventListener('click', function() {
	guess(NOT);
});

document.addEventListener('keydown', function(e) {
	if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
	if (e.key === 'ArrowLeft') guess(ONION);
	if (e.key === 'ArrowRight') guess(NOT);
});

function toTitleCase(str) {
	return str.replace(/\w\S*/g, function(txt) {
		return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
	});
}

function guess(answer) {
	var correct = answer === number;
	verdictElement.className = correct ? 'right' : 'wrong';
	verdictResult.textContent = correct ? 'Right' : 'Wrong';
	verdictDetail.textContent = (number === ONION ? 'The Onion: ' : 'Not The Onion: ') + toTitleCase(currentTitle);
	if (correct) {
		score += 1;
		scoreElement.textContent = score;
		if (canStore && score > highscore) {
			highscore = score;
			localStorage.setItem('onion-highscore', highscore);
			highscoreElement.textContent = highscore;
		}
	}
	setNewTitle(answer);
}

function setNewTitle(lastAnswer) {
	// Pick the source first so it stays 50/50 even though the lists differ in size.
	number = Math.random() < 0.5 ? ONION : NOT;
	var headlines = number === ONION ? HEADLINES.onion : HEADLINES.not;
	do {
		currentTitle = headlines[Math.floor(Math.random() * headlines.length)];
	} while (lastFiftyArticles.indexOf(currentTitle) !== -1);
	lastFiftyArticles.push(currentTitle);
	if (lastFiftyArticles.length > 50) {
		lastFiftyArticles.shift();
	}
	showTitle(toTitleCase(currentTitle), lastAnswer);
}

function showTitle(title, lastAnswer) {
	titleElement.textContent = title;
	titleElement.className = title.length > 110 ? 'long' : title.length > 60 ? 'medium' : '';
	if (lastAnswer !== undefined) {
		void titleElement.offsetWidth; // restart the animation
		titleElement.classList.add(lastAnswer === ONION ? 'from-left' : 'from-right');
	}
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
