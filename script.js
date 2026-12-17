const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");
const msg = document.querySelector(".msg");

let ratesApi = "https://open-rates.currencyfreaks.com/rates";

let inr;
(async () => {
    let response = await fetch(ratesApi);
    let data = await response.json();
    inr = data.rates.INR;
    msg.innerText = `1USD = ${inr}INR`;
    // console.log(inr);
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
    image.src = newSrc;
};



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
    console.log(data);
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

    let finalAns = `${amtval}${fromCurrency.value} = ${ans}${toCurrency.value}`;
    msg.innerText = finalAns;
});

