const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) { //selected dropdown
  for (currCode in countryList) { //add currency code in list
    let newOption = document.createElement("option"); //add each code for country crtd option element.
    newOption.innerText = currCode; //append code.js files element
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") { // selected default usd
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") { // selected default ind
      newOption.selected = "selected";
    }
    select.append(newOption); //country list select ro that  individual country then select that option.
  } // as abvoe code we dont hve to write options in our html file.

  select.addEventListener("change", (evt) => { // add event listner for change country.
    updateFlag(evt.target)
  });
}

//async-await used:
const updateExchangeRate = async () => { 
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) { //if there is null value or less than 1.
    amtVal = 1; //then amnt val will be 1 automatically.
    amount.value = "1";
  }

  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`; //accessing variable{} from url, nd getting value in lower case.
  let response = await fetch(URL); //getting data 
  let data = await response.json(); //data from json
  let rate = data[toCurr.value.toLowerCase()]; //getting excahnge rate of "to" to lowercase. 

  let finalAmount = amtVal * rate; //multiply rate with final amnt.
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`; //for access final amnt in msg.
            // above if we want to get 1 USD = 80 INR then type above.
};

// for change img with code:
const updateFlag = (element) => {//created this function for change flag img.
  let currCode = element.value; 
  let countryCode = countryList[currCode]; //IN UR
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`; //it wll change img as per ciuntry code.
  let img = element.parentElement.querySelector("img"); //for img change we hve to call its parent which is select-container.
  img.src = newSrc; //change source to new source.
};

//for get exchange rate.
btn.addEventListener("click", (evt) => { //add event listner to button.
  evt.preventDefault(); //while submmiting btn page will not be refreshed.
  updateExchangeRate();
});

//for get upadted al at first.
window.addEventListener("load", () => {
  updateExchangeRate();
});