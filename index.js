const counterDisplay = document.getElementById('counter');
const raccoonButton = document.getElementById('raccoonButton');
const babyraccoonButton = document.getElementById('babyraccoonBtn');
const babyraccoonAmount = document.getElementById('babyraccoonCount');
let counter = 0;
let step = 1;
let babyraccoonCount = 0;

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

babyraccoonInterval = setInterval(babyraccoonIncrement, 1000);


function babyraccoonIncrement() {
    counter = Math.round((counter + babyraccoonCount * 0.1)*10)/10;
    counterDisplay.textContent = counter;
} 