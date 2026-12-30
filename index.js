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
const raccoonBankerButton = document.getElementById('raccoonBankerBtn');
const raccoonBankerAmount = document.getElementById('raccoonBankerCount');
const raccoonBankerPriceDisplay = document.getElementById('raccoonBankerPrice');
const dialogue = document.getElementById('dialouge');
let counter = 10000;
let step = 1;
let babyraccoonCount = 0;
let adultraccoonCount = 0;
let babyraccoonPrice = 10;
let adultraccoonPrice = 20;
let clickUpgradeCount = 0;
let clickUpgradePrice = 50;
let raccoonBankerCount = 0;
let raccoonBankerPrice = 50;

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
        "price": 20,
        "percent": 1.05
    },
    raccoonBanker: {
        "button": document.getElementById('raccoonBankerBtn'),
        "priceDisplay": document.getElementById('raccoonBankerPrice'),
        "amount": document.getElementById('raccoonBankerCount'),
        "count": 0,
        "price": 50,
        "percent": 1.05
    },
    clickUpgrade: {
        "button": clickUpgradeButton,
        "priceDisplay": clickUpgradePriceDisplay,
        "amount": clickUpgradeAmount,
        "count": 0,
        "price": 50,
        "percent": 1.4
    }
};

const dialogueLines = [
    {min: 0, text: "Welcome to Raccoon Clicker, start by clicking Melly the Raccoon"},
    {min: 10, text: "Melly likes being petted, which is why you get points for clicking her"},
    {min: 30, text: "You can buy baby raccoons to help you click Melly, they award you 0.1 points a second each"},
    {min: 50, text: "Adult raccoons they award you 1 point a second each"},
    {min: 70, text: "Click upgrades increase the points you get per click"},
    {min: 100, text: "You are becoming a true Raccoon Master!"},
    {min: 120, text: "Except Melly has a secret..."},
    {min: 140, text: "Melly's secret that she is actually a kowala..."},
    {min: 160, text: "Melly's secret is finally revealed!"},
    {min: 180, text: "But the raccoons like Melly so much that they adopt Melly as one of their own"}
    
];

counterDisplay.textContent = counter;
babyraccoonAmount.textContent = `Amount: ${babyraccoonCount}`;
adultraccoonAmount.textContent = `Amount: ${adultraccoonCount}`;
clickUpgradeAmount.textContent = `Amount: ${clickUpgradeCount}`;
babyraccoonPriceDisplay.textContent = `Price: ${babyraccoonPrice}`;
adultraccoonPriceDisplay.textContent = `Price: ${adultraccoonPrice}`;
clickUpgradePriceDisplay.textContent = `Price: ${clickUpgradePrice}`;
raccoonBankerAmount.textContent = `Amount: ${raccoonBankerCount}`;
raccoonBankerPriceDisplay.textContent = `Price: ${raccoonBankerPrice}`;

/*used for makeShopButton*/
function renderShopItem(item) {
    item.amount.textContent = `Amount: ${item.count}`;
    item.priceDisplay.textContent = `Price: ${item.price}`;
}
/*send in the shop item object to make the button work*/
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
makeShopButton(shopItems.adultraccoon);
makeShopButton(shopItems.raccoonBanker);
/**babyraccoonCount is bringing down a value inside of count, not the variable */

raccoonButton.addEventListener('click',() =>{
    counter += step;
    counterDisplay.textContent = counter;
});
/*click upgrade button not rlly good to put as function*/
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

function incremental(who,howMuch) {
    counter = Math.round((counter + who * howMuch)*10)/10;
    counterDisplay.textContent = counter;
} 

function priceIncrease(price,percent){
    return Math.round(price * percent);
}



babyraccoonInterval = setInterval(() => incremental(shopItems.babyraccoon.count, 0.1), 1000);
adultraccoonInterval = setInterval(() => incremental(shopItems.adultraccoon.count, 1), 1000);
raccoonBankerInterval = setInterval(() => incremental(shopItems.raccoonBanker.count, 25), 1000);