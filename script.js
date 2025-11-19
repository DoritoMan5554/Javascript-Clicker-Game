const button = document.getElementById('button');
const autoClickerButton = document.getElementById('autoClickerButton');
const score = document.getElementById('score');
const autoClickerPriceText = document.getElementById('autoClickerPrice');

const storedScoreInt = localStorage.getItem("score");
let scoreInt = 0;
if(storedScoreInt){
    scoreInt = JSON.parse(storedScoreInt);
}

const storedHasAuto = localStorage.getItem("hasAuto");
let hasAutoClicker = false;
if(storedHasAuto){
    hasAutoClicker = JSON.parse(storedHasAuto);
}

const storedMulti = localStorage.getItem("multi");
let autoClickerMultiplier = 1;
if(storedMulti){
    autoClickerMultiplier = JSON.parse(storedMulti);
}

const storedPrice = localStorage.getItem("price");
let autoClickerPrice = 50;
if(storedPrice){
    autoClickerPrice = JSON.parse(storedPrice);
}

score.innerText = scoreInt;
autoClickerPriceText.innerText = autoClickerPrice;

function updateScoreDisplay() {
    score.innerText = scoreInt;
    localStorage.setItem("score", JSON.stringify(scoreInt));
}

function click(){
    button.classList.add('clicked_animation');
    setTimeout(()=>{
        scoreInt += 1 * autoClickerMultiplier;
        updateScoreDisplay();
        button.classList.remove('clicked_animation');
    }, 100);
}

button.addEventListener('click', function(){
    if (!button.classList.contains('clicked_animation')){
        click();
    }
})

autoClickerButton.addEventListener('click', function(){
    if (!autoClickerButton.classList.contains('clicked_animation')){
        autoClickerClicked();
    }
})

function autoClickerClicked(){
    if(autoClickerPrice <= scoreInt){

    //animation
    autoClickerButton.classList.add('clicked_animation');
    setTimeout(()=>{
        autoClickerButton.classList.remove('clicked_animation');
    }, 100);

    //multiplier or activation
    if(hasAutoClicker){
        autoClickerMultiplier++;
    }else{
        hasAutoClicker = true;
    }

    scoreInt -= autoClickerPrice;
    updateScoreDisplay();
    autoClickerPrice = autoClickerPrice*2;
    autoClickerPriceText.innerText = autoClickerPrice;
    localStorage.setItem("price", JSON.stringify(autoClickerPrice));
    localStorage.setItem("multi", JSON.stringify(autoClickerMultiplier));
    localStorage.setItem("hasAuto", JSON.stringify(hasAutoClicker));
}
}

setInterval(() => {
    if(hasAutoClicker){
        scoreInt += 1 * autoClickerMultiplier;
        updateScoreDisplay();
    }
}, 1000);
