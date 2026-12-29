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

raccoonButton.addEventListener('click',() =>{
    counter += step;
    counterDisplay.textContent = counter;
});
babyraccoonButton.addEventListener('click',() =>{
    if (counter >=10){
        counter -= 10;
        counterDisplay.textContent = counter;
        babyraccoonCount++;
        babyraccoonAmount.textContent = babyraccoonCount;
    }
});

adultraccoonButton.addEventListener('click',() =>{
    if (counter >=100){
        counter -= 100;
        counterDisplay.textContent = counter;
        adultraccoonCount++;
        adultraccoonAmount.textContent = adultraccoonCount;
    }
});

function incremental(who,howMuch) {
    counter = Math.round((counter + who * howMuch)*10)/10;
    counterDisplay.textContent = counter;
} 

babyraccoonInterval = setInterval(() => incremental(babyraccoonCount, 0.1), 1000);
adultraccoonInterval = setInterval(() => incremental(adultraccoonCount, 1), 1000);