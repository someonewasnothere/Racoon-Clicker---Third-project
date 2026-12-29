const counterDisplay = document.getElementById('counter');
const raccoonButton = document.getElementById('raccoonButton');
const babyraccoonButton = document.getElementById('babyraccoonBtn');
const babyraccoonAmount = document.getElementById('babyraccoonCount');
const adultraccoonButton = document.getElementById('adultraccoonBtn');
const adultraccoonAmount = document.getElementById('adultraccoonCount');
const clickUpgradeButton = document.getElementById('clickUpgradeBtn');
const clickUpgradeAmount = document.getElementById('clickUpgradeCount');
const babyraccoonPriceDisplay = document.getElementById('babyraccoonPrice');
const adultraccoonPriceDisplay = document.getElementById('adultraccoonPrice');
const clickUpgradePriceDisplay = document.getElementById('clickUpgradePrice');
let counter = 10000;
let step = 1;
let babyraccoonCount = 0;
let adultraccoonCount = 0;
let babyraccoonPrice = 10;
let adultraccoonPrice = 100;
let clickUpgradeCount = 0;
let clickUpgradePrice = 1000;

const shopItems = {
    babyraccoon: {
        "button": babyraccoonButton,
        "priceDisplay": babyraccoonPriceDisplay,
        "amount": babyraccoonAmount,
        "count": 0,
        "price": 10,
        "percent": 1.05
    },
    adultraccoon: {
        "button": adultraccoonButton,
        "priceDisplay": adultraccoonPriceDisplay,
        "amount": adultraccoonAmount,
        "count": 0,
        "price": 100,
        "percent": 1.05
    }
};

counterDisplay.textContent = counter;
babyraccoonAmount.textContent = `Amount: ${babyraccoonCount}`;
adultraccoonAmount.textContent = `Amount: ${adultraccoonCount}`;
clickUpgradeAmount.textContent = `Amount: ${clickUpgradeCount}`;
babyraccoonPriceDisplay.textContent = `Price: ${babyraccoonPrice}`;
adultraccoonPriceDisplay.textContent = `Price: ${adultraccoonPrice}`;
clickUpgradePriceDisplay.textContent = `Price: ${clickUpgradePrice}`;

function renderShopItem(item) {
    item.amount.textContent = `Amount: ${item.count}`;
    item.priceDisplay.textContent = `Price: ${item.price}`;
}
function makeShopButton(who){
    renderShopItem(who);
    who.button.addEventListener('click',() =>{
        if (counter >= who.price) {
            counter -= who.price;
            who.count=who.count+1;
            who.price = priceIncrease(who.price, who.percent);
            counterDisplay.textContent = counter;
            renderShopItem(who);
        }
    });
}
makeShopButton(shopItems.babyraccoon);
/**babyraccoonCount is bringing down a value inside of count, not the variable */

raccoonButton.addEventListener('click',() =>{
    counter += step;
    counterDisplay.textContent = counter;
});
/*
babyraccoonButton.addEventListener('click',() =>{
    if (counter >=babyraccoonPrice){
        counter -= babyraccoonPrice
        babyraccoonPrice = priceIncrease(babyraccoonPrice,1.05);
        counterDisplay.textContent = counter;
        babyraccoonCount++;
        babyraccoonAmount.textContent = `Amount: ${babyraccoonCount}`;
        babyraccoonPrice = priceIncrease(babyraccoonPrice,1.05);
        babyraccoonPriceDisplay.textContent = `Price: ${babyraccoonPrice}`;
    }
});
*/
adultraccoonButton.addEventListener('click',() =>{
    if (counter >=adultraccoonPrice){
        counter -= adultraccoonPrice;
        adultraccoonPrice = priceIncrease(adultraccoonPrice,1.05);
        counterDisplay.textContent = counter;
        adultraccoonCount++;
        adultraccoonAmount.textContent = `Amount: ${adultraccoonCount}`;
        adultraccoonPrice = priceIncrease(adultraccoonPrice,1.05);
        adultraccoonPriceDisplay.textContent = `Price: ${adultraccoonPrice}`;
    }
});
clickUpgradeButton.addEventListener('click',() =>{
    if (counter >=clickUpgradePrice){
        counter -= clickUpgradePrice;
        clickUpgradeCount++;
        clickUpgradeAmount.textContent = `Amount: ${clickUpgradeCount}`;
        step = Math.ceil(step*1.3);
        clickUpgradePrice = priceIncrease(clickUpgradePrice,1.4);
        clickUpgradePriceDisplay.textContent = `Price: ${clickUpgradePrice}`;
        counterDisplay.textContent = counter;
    }
});
        clickUpgradeAmount.textContent = `Amount: ${clickUpgradeCount}`;

function incremental(who,howMuch) {
    counter = Math.round((counter + who * howMuch)*10)/10;
    counterDisplay.textContent = counter;
} 

function priceIncrease(price,percent){
    return Math.round(price * percent);
}


babyraccoonInterval = setInterval(() => incremental(babyraccoonCount, 0.1), 1000);
adultraccoonInterval = setInterval(() => incremental(adultraccoonCount, 1), 1000);