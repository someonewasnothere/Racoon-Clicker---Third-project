const counterDisplay = document.getElementById('counter');
const raccoonButton = document.getElementById('raccoonButton');
const babyraccoonButton = document.getElementById('babyraccoonBtn');
const babyraccoonAmount = document.getElementById('babyraccoonCount');
const adultraccoonButton = document.getElementById('adultraccoonBtn');
const adultraccoonAmount = document.getElementById('adultraccoonCount');
const clickUpgradeButton = document.getElementById('clickUpgradeBtn');
const clickUpgradeAmount = document.getElementById('clickUpgradeCount');
let counter = 0;
let step = 1;
let babyraccoonCount = 0;
let adultraccoonCount = 0;
let babyraccoonPrice = 9.09;
let adultraccoonPrice = 90.9;
let clickUpgradeCount = 0;
let clickUpgradePrice = 333.33;

raccoonButton.addEventListener('click',() =>{
    counter += step;
    counterDisplay.textContent = counter;
});
babyraccoonButton.addEventListener('click',() =>{
    if (counter >=priceIncrease(babyraccoonPrice,1.1)){
        counter -= priceIncrease(babyraccoonPrice,1.1);
        counterDisplay.textContent = counter;
        babyraccoonCount++;
        babyraccoonAmount.textContent = babyraccoonCount;
        babyraccoonPrice = priceIncrease(babyraccoonPrice,1.1);
    }
});



adultraccoonButton.addEventListener('click',() =>{
    if (counter >=priceIncrease(adultraccoonPrice,1.1)){
        counter -= priceIncrease(adultraccoonPrice,1.1);
        adultraccoonPrice = priceIncrease(adultraccoonPrice,1.1);
        counterDisplay.textContent = counter;
        adultraccoonCount++;
        adultraccoonAmount.textContent = adultraccoonCount;
    }
});
clickUpgradeButton.addEventListener('click',() =>{
    if (counter >=priceIncrease(clickUpgradePrice,1.4)){
        counter -= priceIncrease(clickUpgradePrice,1.4);
        clickUpgradeCount++;
        clickUpgradeAmount.textContent = clickUpgradeCount;
        step = Math.ceil(step*1.3);
        clickUpgradePrice = priceIncrease(clickUpgradePrice,1.4);
        counterDisplay.textContent = counter;
    }
});
        clickUpgradeAmount.textContent = clickUpgradeCount;

function incremental(who,howMuch) {
    counter = Math.round((counter + who * howMuch)*10)/10;
    counterDisplay.textContent = counter;
} 

function priceIncrease(price,percent){
    return Math.round(price * percent);
}


babyraccoonInterval = setInterval(() => incremental(babyraccoonCount, 0.1), 1000);
adultraccoonInterval = setInterval(() => incremental(adultraccoonCount, 1), 1000);