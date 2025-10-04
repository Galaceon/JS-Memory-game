function comparation(sharingClassDiscovered){
    if (sharingClassDiscovered[0].dataset.value === sharingClassDiscovered[1].dataset.value) {
        succes(sharingClassDiscovered)
    }else {
        error(sharingClassDiscovered)
    }
}

function succes(sharingClassDiscovered) {
    sharingClassDiscovered.forEach(function(sharingClassDiscovered) {
        sharingClassDiscovered.classList.add("succes");
    });

    totalCardStyles = document.querySelectorAll(".cardStyle:not(.succes)");

    if(totalMovs + 1 > levels[currentLevel].maxMovements){
        document.querySelector("#lostSound").cloneNode().play()
        return;
        }

    if (totalCardStyles.length === 0) {
        // Si se han acertado las dos últimas cartas del nivel
        document.getElementById('SuccesLevel').play(); // Reproduce el sonido de nivel completado
        if (totalMovs + 1 <= levels[currentLevel].maxMovements) {
            finalResult();
        } else {
            document.getElementById('lostGame').style.display = 'flex';
        }
    } else {
        // Si no son las últimas cartas, reproduce el sonido de cartas acertadas
        document.getElementById('twoCardsWin').play();
    }
}

function error(sharingClassDiscovered){
    sharingClassDiscovered.forEach(function(sharingClassDiscovered){
        sharingClassDiscovered.classList.add("error")
    })
    setTimeout(function(){
        sharingClassDiscovered.forEach(function(sharingClassDiscovered){
            sharingClassDiscovered.classList.remove("discovered")
            sharingClassDiscovered.classList.remove("error")
        })
    }, 900)

    if(totalMovs + 2 > levels[currentLevel].maxMovements){
    document.querySelector("#lostSound").cloneNode().play()
    }else{
        document.querySelector("#twoCardsError").cloneNode().play()
    }
}
