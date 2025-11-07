const prepare = {};
prepare.cards = [];
prepare.progress = 0;
prepare.fullTrack = new Audio('./assets/audio/fulltrack.mp3');
prepare.flipAudio = new Audio('./assets/audio/flip.mp3');
prepare.correctAudio = new Audio('./assets/audio/correct.mp3');
prepare.wrongAudio = new Audio('./assets/audio/wrong.mp3');
prepare.gameOverAudio = new Audio('./assets/audio/game-over.mp3');
prepare.fullTrack.loop = true;
const numberOfCards = 20;
const tempNumbers = [];
let cardsHtmlContent = "";
const getRandomInt = (min, max) => {
    let result;
    let exists = true;
    min = Math.ceil(min);
    max = Math.floor(max);
    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!tempNumbers.find(no => no === result.toString())) {
            exists = false;
            tempNumbers.push(result.toString());
        }
    }
    return result;
};
window.toggleFlip = (index) => {
    prepare.fullTrack.play();
    const card = prepare.cards[index];
    if (!card.flip && card.clickable) {
        flip(card, index);
        selectCard(card, index);
    }
};
const flip = (card, index) => {
    prepare.flipAudio.play();
    if (card) {
        card.flip = card.flip === "" ? "flip" : "";
        document.getElementById(`card-flip-${index}`).classList.value = card.flip;
    }
};
const selectCard = (card, index) => {
    if (!prepare.selectedCard_1) {
        prepare.selectedCard_1 = card;
        prepare.selectedIndex_1 = index;
    }
    else if (!prepare.selectedCard_2) {
        prepare.selectedCard_2 = card;
        prepare.selectedIndex_2 = index;
    }
    if (prepare.selectedCard_1 && prepare.selectedCard_2) {
        if (prepare.selectedCard_1.src === prepare.selectedCard_2.src) {
            prepare.selectedCard_1.clickable = false;
            prepare.selectedCard_2.clickable = false;
            prepare.selectedCard_1 = null;
            prepare.selectedCard_2 = null;
            stopAudio(prepare.wrongAudio);
            stopAudio(prepare.correctAudio);
            prepare.correctAudio.play();
            changeProgress();
            checkFinish();
        }
        else {
            setTimeout(() => {
                stopAudio(prepare.wrongAudio);
                stopAudio(prepare.correctAudio);
                prepare.wrongAudio.play();
                flip(prepare.selectedCard_1, prepare.selectedIndex_1);
                flip(prepare.selectedCard_2, prepare.selectedIndex_2);
                prepare.selectedCard_1 = null;
                prepare.selectedCard_2 = null;
            }, 1000);
        }
    }
};
const changeProgress = () => {
    const progress = prepare.cards.filter(card => !card.clickable).length / numberOfCards * 100;
    const progressElement = document.getElementById("progress");
    progressElement.style.width = `${progress}%`;
    progressElement.innerText = `${progress}%`;
};
const checkFinish = () => {
    if (prepare.cards.filter(card => !card.clickable).length === numberOfCards) {
        stopAudio(prepare.fullTrack);
        stopAudio(prepare.wrongAudio);
        stopAudio(prepare.correctAudio);
        prepare.gameOverAudio.play();
    }
};
const stopAudio = (audio) => {
    if (audio && audio.played) {
        audio.pause();
        audio.currentTime = 0;
    }
};
for (let index = 0; index < numberOfCards / 2; index++) {
    const src = `./assets/images/${index + 1}.jpg`;
    prepare.cards.push({
        id: getRandomInt(0, numberOfCards),
        src,
        flip: "",
        clickable: true
    });
    prepare.cards.push({
        id: getRandomInt(0, numberOfCards),
        src,
        flip: "",
        clickable: true
    });
}
prepare.cards.sort((a, b) => (a.id > b.id ? 1 : -1));
prepare.cards.forEach((item, index) => {
    cardsHtmlContent += `
  <div class="card-wrapper">
    <div onclick="toggleFlip(${index})" class="card-flip">
      <div id="card-flip-${index}">
        <div class="front">
          <div class="card">
            <img class="card-image" src="./assets/back.png" alt="Loading..."> 
            <span class="card-content">${index + 1}</span>
          </div>
        </div>
        <div class="back">
          <div class="card">
            <img src="${item.src}" alt="Card image"
                 style="height: 120px; width: 100%; display: block;">
          </div>
        </div>
      </div>
    </div>
  </div>
`;
});
document.getElementById("cards").innerHTML = cardsHtmlContent;
export {};
