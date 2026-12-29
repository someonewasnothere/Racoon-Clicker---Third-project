const counterDisplay = document.getElementById('counter');
const raccoonButton = document.getElementById('raccoonButton');
const babyraccoonButton = document.getElementById('babyraccoonBtn');
const babyraccoonAmount = document.getElementById('babyraccoonCount');
const adultraccoonButton = document.getElementById('adultraccoonBtn');
const adultraccoonAmount = document.getElementById('adultraccoonCount');
let counter = 0;
let step = 1;
let babyraccoonCount = 0;
let adultraccoonCount = 0;
let babyraccoonPrice = 9.09;
let adultraccoonPrice = 90.9;

raccoonButton.addEventListener('click',() =>{
    counter += step;
    counterDisplay.textContent = counter;
});
babyraccoonButton.addEventListener('click',() =>{
    if (counter >=priceIncrease(babyraccoonPrice)){
        counter -= priceIncrease(babyraccoonPrice);
        counterDisplay.textContent = counter;
        babyraccoonCount++;
        babyraccoonAmount.textContent = babyraccoonCount;
        babyraccoonPrice = priceIncrease(babyraccoonPrice);
    }
});

adultraccoonButton.addEventListener('click',() =>{
    if (counter >=priceIncrease(adultraccoonPrice)){
        counter -= priceIncrease(adultraccoonPrice);
        adultraccoonPrice = priceIncrease(adultraccoonPrice);
        counterDisplay.textContent = counter;
        adultraccoonCount++;
        adultraccoonAmount.textContent = adultraccoonCount;
    }
});

function incremental(who,howMuch) {
    counter = Math.round((counter + who * howMuch)*10)/10;
    counterDisplay.textContent = counter;
} 

function priceIncrease(price){
    return Math.round(price * 1.1);
}

babyraccoonInterval = setInterval(() => incremental(babyraccoonCount, 0.1), 1000);
adultraccoonInterval = setInterval(() => incremental(adultraccoonCount, 1), 1000);