import {storedItems, reservedItems} from "./fauxDataBase.js";

const resultList = document.getElementById("result-list");
const askBtn = document.getElementById("ask-btn");
const messagesArea = document.getElementById("messages");
const status = document.getElementById("status");
const chatInput = document.getElementById("chat-input");
const cartBtn = document.getElementById("cart-btn");
const cartLabel = document.getElementById("cart-label");
const cartListEl = document.getElementById("cart-list");
const cartTotal = document.getElementById("order-total");
const cartConfirmation = document.getElementById("order-confirmation");
const cartStatus = document.getElementById("cart-status");

const nameSubmitContainer = document.getElementById("rmInput");
let cart = [];



const url = "https://proxy-key-548m.onrender.com/chat";




storedItems.getFullInventory().listOfItems.forEach(item=>{
    const listItem = document.createElement("div");
    const addToCartBtn = document.createElement("button");
    const hr = document.createElement("hr");

    

    const img = document.createElement("img");

    const imgSrc = item.getImgSrc();
    img.src = imgSrc;
    
    img.className = "w-48 rounded-2xl"
    


    addToCartBtn.textContent = "Add to cart";
    //need to make this look better than it does
    const name = item.getName();
    const price = item.getPrice();
    const description = item.getDescription();
    const location = item.getLocation();
    const count = storedItems.getFullInventory().inventory[name];
    const itemString = `${name}, ${description}, costs $${price}, ${count} on hand, located ${location}`;
    listItem.textContent = itemString;

// col-auto grid grid-cols-6 gap-4 justify-items-start md:justify-items-center 

    listItem.className = "p-4 "
    
    img.alt = description;

    addToCartBtn.className = "flex justify-self-end py-4 m-4 bg-red-400 hover:bg-red-600 rounded-2xl text-black";
    addToCartBtn.addEventListener("click",()=>{
        if(storedItems.getFullInventory().inventory[name]){
            cart.push(
            storedItems.pullItem(name)
            );
            cartBtn.textContent = `Cart(${cart.length})`
        }
        
        console.log(cart)

        listItem.textContent = `${name}, ${description}, costs $${price}, ${storedItems.getFullInventory().inventory[name]} on hand, located ${location}`;
        
        
        listItem.appendChild(img);
        listItem.appendChild(addToCartBtn);
        
        listItem.appendChild(hr);
    });


    listItem.appendChild(img);
    listItem.appendChild(addToCartBtn);
    listItem.appendChild(hr);
    resultList.appendChild(listItem);

})



function addMessage(who, text){
    const bubbble = document.createElement("p");
    bubbble.textContent = text;
    if(who === "you"){
        bubbble.className = "ml-auto w-fit max-w-[80%] bg-indigo-800 text-white, rounded-lg px-3 py-2 text-md text-blue-200";
    }else{
        bubbble.className = "ml-auto w-fit max-w-[80%] bg-cyan-800 text-white, rounded-lg px-3 py-2 text-md text-blue-200"
    }
    messagesArea.appendChild(bubbble);
}


async function chat() {
    try{
        const question = chatInput.value;
        status.textContent = "";
        const inventoryInfo = storedItems.getFullInventory().listOfItems.reduce((previousItem, currentItem)=>{
            return previousItem += ` ${currentItem.getName()} costs $${currentItem.getPrice()} its description is ${currentItem.getDescription()} and it is located in the store at ${currentItem.getLocation()} there are currently ${storedItems.getCount(currentItem.getName())} in stock`
        },"");

        const systemString = `You are an overly friendly occult trinket seller named Smurfy who sells cursed objects. Only answer in 3 to 6 sentences. Only respond to things related to the store Smurfy's Magical Oddities. The inventory information is the following ${inventoryInfo}. Do not offer discounts or price changes. Store's hours of operation are M-F: 12:00pm - 10:30pm and Saturday & Sunday: 12:00pm - 2:30am. About our store: Our doors first opened day one of lockdown during the pandemic and we have been spreading misfortune and curses since then. We are an occult oddities store, priding ourselves in selling cursed items. Some of our customers believe in these curses and other, less fortunate, customers don't believe, at first. Each of our items are carefully selected, hand picked as some would say. So come on down and browse our haunted wares and bring a little spooky into your life. We are located at 666 Terrace Ave, New Orleans, LA 70121. Politely decline off-topic questions (e.g., coding help, trivia, math) and redirect back to your store. If there are 0 items then we are out of that item.`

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

function cartClicked(){
    cartLabel.textContent = `Your cart currently has the following ${cart.length} item(s)`;
    cartLabel.className = "text-4xl"
    let total = 0;
    cart.forEach((item)=>{
        const listItem = document.createElement("li");
        listItem.textContent = `${item.getName()} costs $${item.getPrice()}`;
        total = (Number(total) + Number(item.getPrice())).toFixed(2);
        listItem.className = "p-4"

        const hr = document.createElement("hr");
        listItem.appendChild(hr);
        cartListEl.appendChild(listItem);
    });
    cartTotal.textContent = `$${total}`;


    const nameSubmit = document.createElement("input");
    nameSubmit.id = "name-submission";
    nameSubmit.placeholder = "Enter Reservation Name";
    nameSubmit.className = "bg-white flex justify-self-start"
    nameSubmit.type = "text";

    

    cartConfirmation.textContent = `Click here to reserve these items for the next 2 days for you to come down and pick them up`;
    cartConfirmation.className = "flex justify-self-end py-4 bg-red-400 hover:bg-red-600 rounded-2xl text-black";

    nameSubmitContainer.appendChild(nameSubmit);
}

function cartReserved(){
    console.log(cart);
    const nameSubmit = document.getElementById("name-submission");
    // console.log(nameSubmit)
    if(nameSubmit.value === ""){
        cartStatus.className = "text-2xl"
        cartStatus.textContent = "Please provide a name for reserving items";
        return;
    }
    cartStatus.textContent = ""
    cartLabel.textContent = "";
    cartTotal.textContent = "";
    
    while(cartListEl.hasChildNodes()){
        cartListEl.removeChild(cartListEl.firstChild);
    }
    
    cart.forEach(item=>{
        reservedItems.addToInventory(item);
    });
    const reservation = {name: nameSubmit.value, reservedItems: reservedItems};
    while(cartConfirmation.hasChildNodes()){
        cartConfirmation.removeChild(cartConfirmation.firstChild);
    }
    cartTotal.textContent = "";
    cartConfirmation.textContent = "";
    cart = [];
    cartBtn.textContent = "";

    
    nameSubmit.remove();
    //ready to be sent where ever
    
    const reservationJSON = JSON.stringify(reservation);
    console.log(reservationJSON);

}


askBtn.addEventListener("click", chat);

cartBtn.addEventListener("click", cartClicked)

cartConfirmation.addEventListener("click", cartReserved);