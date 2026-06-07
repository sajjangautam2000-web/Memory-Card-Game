let moves=document.querySelector(".moves");
let matches=document.querySelector(".matches");
let newGameBtn=document.querySelector(".new-game");
let cardSection=document.querySelector(".card-section");
const winMessage = document.createElement("div");
winMessage.classList.add("win-message");
winMessage.textContent = "🎉 You Won!";
winMessage.style.textAlign="center";
let movesCount=0;
let matchCount=0;
let firstCard=null;
let secondCard=null;
let lockBoard=false;
const baseCards = [
  { emoji: "🧠", isFlipped: false, isMatched: false },
  { emoji: "🎮", isFlipped: false, isMatched: false },
  { emoji: "🎴", isFlipped: false, isMatched: false },
  { emoji: "🃏", isFlipped: false, isMatched: false },
  { emoji: "🎲", isFlipped: false, isMatched: false },
  { emoji: "🧩", isFlipped: false, isMatched: false },
  { emoji: "✨", isFlipped: false, isMatched: false },
  { emoji: "🎯", isFlipped: false, isMatched: false }
];
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
function updateCount()
{
    moves.textContent="Moves:" + movesCount;
}
function matchesCount()
{
    matches.textContent="Matches:" + matchCount+"/8";
}
function startGame()
{
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  movesCount = 0;
  matchCount = 0;
  updateCount();
  matchesCount();
  cardSection.innerHTML = "";
  const pairedCards = [
    ...baseCards.map(c => ({ ...c, isFlipped: false, isMatched: false })),
    ...baseCards.map(c => ({ ...c, isFlipped: false, isMatched: false }))
  ];
  shuffle(pairedCards);
  pairedCards.forEach((cards) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");
    cardDiv.cardData = cards;

    const cardInnerDiv = document.createElement("div");
    cardInnerDiv.classList.add("card-inner");

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");
    cardBack.textContent = cards.emoji;

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");
    cardFront.textContent = "?";

    cardInnerDiv.appendChild(cardBack);
    cardInnerDiv.appendChild(cardFront);
    cardDiv.appendChild(cardInnerDiv);
    cardSection.appendChild(cardDiv);

    cardDiv.addEventListener("click", () => {
      if (lockBoard) return;
      if (cards.isFlipped || cards.isMatched) return;
      cardInnerDiv.classList.add("flipped");
      cards.isFlipped = true;

      if (!firstCard) {
        firstCard = cardDiv;
        return;
      }

      secondCard = cardDiv;
      movesCount++;
      updateCount();
      if (firstCard.cardData.emoji === secondCard.cardData.emoji) {

        firstCard.cardData.isMatched = true;
        secondCard.cardData.isMatched = true;
        matchCount++;
        matchesCount();
        firstCard.querySelector(".card-inner").classList.add("matched");
secondCard.querySelector(".card-inner").classList.add("matched");
firstCard.querySelector(".card-back").classList.add("matched");
secondCard.querySelector(".card-back").classList.add("matched");

        if (matchCount === 8) {
          setTimeout(() => {
            cardSection.innerHTML = "";
            const win = document.createElement("div");
            win.classList.add("win-message");
            win.textContent = "🎉 You Won!";
            cardSection.appendChild(win);
          }, 500);
        }
        firstCard = null;
        secondCard = null;
      }
      else {

        lockBoard = true;

        setTimeout(() => {
          firstCard.cardData.isFlipped = false;
          secondCard.cardData.isFlipped = false;
          firstCard.querySelector(".card-inner").classList.remove("flipped");
          secondCard.querySelector(".card-inner").classList.remove("flipped");
          firstCard = null;
          secondCard = null;
          lockBoard = false;
        }, 800);
      }
    });
  });
}
newGameBtn.addEventListener("click", startGame);
startGame();