const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#submit");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");
// const msg = document.querySelector(".msg");
const msg1 = document.querySelector("#msg1");
const msg2 = document.querySelector("#msg2");
const date = document.querySelector("#date");
const reversBtn = document.querySelector("#revers-btn");
const rate = document.querySelector("#rate");
const lebal = document.querySelector("#lebal");

function fitResultAmount() {
    const box = document.querySelector("#result");
    if (!box || !msg2) return;

    const digits = msg2.innerText.replace(/\D/g, "").length;

    // Step down base size by digit count first
    let sizePx = 2;
    if (digits > 15) sizePx = 1.2;
    else if (digits > 12) sizePx = 1.4;
    else if (digits > 9) sizePx = 1.6;
    else if (digits > 6) sizePx = 1.8;

    msg2.style.fontSize = `${sizePx}rem`;

    // Safety check: keep shrinking if it still overflows #result width
    const maxWidth = box.clientWidth - 24;
    while (msg2.scrollWidth > maxWidth && sizePx > 12) {
        sizePx -= 0.1;
        msg2.style.fontSize = `${sizePx}rem`;
    }
}

let ratesApi = "https://open-rates.currencyfreaks.com/rates";

let inr;
(async () => {
    let response = await fetch(ratesApi);
    let data = await response.json();
    inr = data.rates.INR;
    msg1.innerText = "1 USD =";
    msg2.innerText = ` ${inr} INR`;
    date.innerText = `Updated on: ${data.date}`;
    rate.innerText = `1 USD = ${inr} INR`;
    fitResultAmount();
})();

for(let select of dropdown) {
    for(let currencyCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currencyCode;
        newOption.value = currencyCode;
        
        if(select.name === "from" && currencyCode === "USD") {
            newOption.selected = "selected";
        } 
        else if(select.name === "to" && currencyCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}
 
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let image = element.parentElement.querySelector("img");
    let name = element.parentElement.querySelector(".currency-names");
    if(element.name === "from") {
        lebal.innerText = currCode;
    }
    name.innerText = countryNames[currCode];
    image.src = newSrc;
};

reversBtn.addEventListener("click", (evt) => {
    evt.preventDefault();
    reversBtn.classList.remove("is-rotating");
    void reversBtn.offsetWidth; // forces browser reflow so the animation replays
    reversBtn.classList.add("is-rotating");
    let tempSrc = fromCurrency.parentElement.querySelector("img").src;
    fromCurrency.parentElement.querySelector("img").src = toCurrency.parentElement.querySelector("img").src;
    toCurrency.parentElement.querySelector("img").src = tempSrc;

    let tempName = fromCurrency.parentElement.querySelector("p").innerText;
    fromCurrency.parentElement.querySelector("p").innerText = toCurrency.parentElement.querySelector("p").innerText;
    toCurrency.parentElement.querySelector("p").innerText = tempName;

    let tempValue = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempValue;
    lebal.innerText = fromCurrency.value;
});

reversBtn.addEventListener("transitionend", (e) => {
  if (e.propertyName === "transform") {
    reversBtn.style.transition = "none";
    reversBtn.classList.remove("is-rotating");
    void reversBtn.offsetWidth;
    reversBtn.style.transition = "";
  }
});


btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if(amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = amtval;
    }
    
    // console.log(fromCurrency.value, toCurrency.value);
    let response = await fetch(ratesApi);
    // console.log(response);
    let data = await response.json();
    date.innerText = `Updated on: ${data.date}`;
    // console.log(data.rates[fromCurrency.value]);
    let ans;
    
    if(fromCurrency.value === toCurrency.value) {
        ans = amtval;
    }
    else if(fromCurrency.value === "USD") {
        ans = data.rates[toCurrency.value] * amtval;
    }
    else if(toCurrency.value === "USD") {
        ans = (1 / data.rates[fromCurrency.value]) * amtval;
    }
    else {
        ans = (data.rates[toCurrency.value] / data.rates[fromCurrency.value]) * amtval;
    }

    // let finalAns = `${amtval} ${fromCurrency.value} = ${ans} ${toCurrency.value}`;
    msg1.innerText = `${amtval} ${fromCurrency.value} =`;
    msg2.innerText = ` ${Math.round(ans * 1e6) / 1e6} ${toCurrency.value}`;
    rate.innerText = `1 ${fromCurrency.value} = ${ans/amtval} ${toCurrency.value}`;
    fitResultAmount();
});

window.addEventListener("resize", fitResultAmount);