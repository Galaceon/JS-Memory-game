function randomCard(cardsElement){
    var totalCards = cardsElement.concat(cardsElement);

    anyCard = totalCards.sort(function(){
        return 0.5 - Math.random()
    })
    return anyCard
}



function GivemeCard(cardsElement){          
    var givemeAnyCard = randomCard(cardsElement)
    gameStarted = true // siendo true, se podra hacer restart 

    givemeAnyCard.forEach(function(element){                 
        var card =document.createElement("div")              

        card.innerHTML =
        "<div class='cardStyle' id='card' data-value = " + element + ">" + 
        element +
        "</div>";

        table.appendChild(card)                               
    })
    document.querySelectorAll(".cardStyle").forEach(function(element){
        element.addEventListener("click", discover)
    })
}