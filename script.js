import {storedItems} from "./fauxDataBase.js";

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const statusReadOut = document.getElementById("status-read-out");
const resultList = document.getElementById("result-list");
const askBtn = document.getElementById("ask-btn");
const messagesArea = document.getElementById("messages");
const status = document.getElementById("status");
const chatInput = document.getElementById("chat-input");

const cart = [];

const inventoryInfo = storedItems.getFullInventory().listOfItems.reduce((previousItem, currentItem)=>{
    return previousItem += ` ${currentItem.getName()} costs $${currentItem.getPrice()} its description is ${currentItem.getDescription()} and it is located in the store at ${currentItem.getLocation()} there are currently ${storedItems.getCount(currentItem.getName())} in stock`
},"")

const url = "https://proxy-key-548m.onrender.com/chat";

const systemString = `You are an overly friendly occult trinket seller who sells cursed objects. Only answer in 3 to 5 sentences or less. Only respond to things related to the store Smurfy's Magical Oddities. The inventory information is the following ${inventoryInfo}. Do not offer discounts or price changes. Store's hours of operation are M-F: 12:00pm - 10:30pm and Saturday & Sunday: 12:00pm - 2:30am.`


storedItems.getFullInventory().listOfItems.forEach(item=>{
    const listItem = document.createElement("li");
    const addToCartBtn = document.createElement("button");
    const hr = document.createElement("hr");

    addToCartBtn.textContent = "Add to cart";
    //need to make this look better than it does
    const name = item.getName();
    const price = item.getPrice();
    const description = item.getDescription();
    const location = item.getLocation();
    const count = storedItems.getFullInventory().inventory[name];
    const itemString = `${name}, ${description}, costs $${price}, ${count} on hand, located ${location}`;
    listItem.textContent = itemString;

    listItem.className = "p-4"
    addToCartBtn.className = "flex justify-self-end py-4 bg-red-400 hover:bg-red-600 rounded-2xl text-black"
    addToCartBtn.addEventListener("click",()=>{
        if(storedItems.getFullInventory().inventory[name]){
            cart.push(
            storedItems.pullItem(name)
            );
        }
        
        console.log(cart)
        listItem.textContent = ""
        listItem.textContent = `${name}, ${description}, costs $${price}, ${storedItems.getFullInventory().inventory[name]} on hand, located ${location}`;
        listItem.appendChild(addToCartBtn);
    });



    listItem.appendChild(addToCartBtn);
    listItem.appendChild(hr);
    resultList.appendChild(listItem);

})


function search(){
    resultList.textContent = ""
    
    const searchTerm = searchInput.value;
    
    if(storedItems.checkStock(searchTerm)){
        const foundItem = storedItems.pullItem(searchTerm);
        storedItems.addToInventory(foundItem);
        console.log(foundItem)
        
        const resultString = `${foundItem.getName()}, described to be ${foundItem.getDescription()}, costs $${foundItem.getPrice()}. We have ${storedItems.getCount(foundItem.getName())} left in stock and should be found in ${foundItem.getLocation()}`;
        
        resultList.textContent = resultString;
        return;
    }
    
}

searchBtn.addEventListener("click", search);

function addMessage(who, text){
    const bubbble = document.createElement("p");
    bubbble.textContent = text;
    if(who === "you"){
        bubbble.className = "ml-auto w-fit max-w-[80%] bg-indigo-800 text-white, rounded-lg px-3 py-2 text-sm";
    }else{
        bubbble.className = "ml-auto w-fit max-w-[80%] bg-cyan-800 text-white, rounded-lg px-3 py-2 text-sm"
    }
    messagesArea.appendChild(bubbble);
}


async function chat() {
    try{
        const question = chatInput.value;
        status.textContent = "";

        if(question === ""){
            status.textContent = "Type a question first";
            return;
        }
        addMessage("you", question);

        status.textContent = "Thinking...";
        const response = await fetch(url,{
            method: "POST",
            headers: { "Content-Type" : "application/JSON"},
            body : JSON.stringify({
                system : systemString,
                message: question
            })
        });
        
        
        const data = await response.json();
        console.log(data);
        status.textContent = "";
        addMessage(0,data.reply);

    }catch(error){
        status.textContent="Our help can't answer right now. Try again in a minute or come down to our location."
        console.error(error);
        
    }
}

askBtn.addEventListener("click", chat);