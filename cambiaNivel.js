document.querySelector("#nextLevel").addEventListener("click", updateLevel)



function nextLevel(){
    currentLevel++;
}

function textLevel(){
    var levelText = currentLevel + 1;
    if (levelText < 10){
        levelText = "0" + levelText
    }

    document.querySelector('#level').innerHTML = levelText;
}

function updateLevel(){
    nextLevel();
    textLevel();
    startGame();

    totalMovs = 0
    totalMovsText = totalMovs

    document.querySelector("#done").innerHTML = totalMovsText
    if (totalMovs < 10) {
        document.querySelector("#done").innerHTML = '0' + totalMovsText 
    }
    document.querySelector("#nextGame").style.display = 'none'
}
