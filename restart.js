document.querySelectorAll(".buttonStyle2").forEach(function(element) {
    element.addEventListener("click", resAll);
    element.addEventListener("mousedown", buttonEvent);
    element.addEventListener("mouseup", buttonEvent);
});

function resAll() {
    if (!gameStarted) { 
        alert("Start the game first >:c k pa algo he hecho cada boton");
        return;
    }

    document.querySelector("#buttonSound").cloneNode().play()

    currentLevel = 0
    textLevel();

    var allCards = document.querySelectorAll("#card");
    allCards.forEach(function(card) {
        card.parentElement.removeChild(card);
    });

    GivemeCard(levels[currentLevel].card);

    seconds = 0;
    minutes = 0;
    totalMovs = 0;

    document.querySelector("#max").innerHTML = levels[currentLevel].maxMovements;
    if(levels[currentLevel].maxMovements < 10){
        document.querySelector("#max").innerHTML = "0" + levels[currentLevel].maxMovements
    }
    document.querySelector("#done").innerHTML = '00';
    document.querySelector("#minutes").innerHTML = '00';
    document.querySelector("#seconds").innerHTML = '00';

    var finalBoxes = document.querySelectorAll(".resultBox");
    finalBoxes.forEach(function(finalBox) {
        if (finalBox.style.display === 'flex') {
            finalBox.style.display = 'none';
        }
    });
}