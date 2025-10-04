function refreshCount(){
    
    var totalMovsText;


    totalMovs++;
    totalMovsText = totalMovs

    document.querySelector("#done").innerHTML = totalMovsText

    if (totalMovs > levels[currentLevel].maxMovements){
        gameOver()
        return;
    }

    if (totalMovs < 10) {
        document.querySelector("#done").innerHTML = '0' + totalMovsText 
    }
}

function maxCounter(){
    var maxMovementsText = levels[currentLevel].maxMovements;
    if(maxMovementsText < 10){
        maxMovementsText = "0" + maxMovementsText
    }
    document.querySelector("#max").innerHTML = maxMovementsText
}