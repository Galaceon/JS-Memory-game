function finalResult(){
    if(currentLevel < levels.length - 1){
        document.getElementById('nextGame').style.display = 'flex';
    }else{
        document.getElementById('winGame').style.display = 'flex';
    }
}

function gameOver(){
    document.getElementById('lostGame').style.display = 'flex';
    
    var myMovementstext = totalMovs;
    if(myMovementstext < 10){
        myMovementstext = "0" + myMovementstext
    }
    document.querySelector("#done").innerHTML = myMovementstext
}