import {storedItems} from "./fauxDataBase.js";

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const statusReadOut = document.getElementById("status-read-out");
const resultList = document.getElementById("result-list");

storedItems.getFullInventory().listOfItems.forEach(item=>{
    const listItem = document.createElement("li");
    //need to make this look better than it does
    const name = item.getName();
    const price = item.getPrice();
    const description = item.getDescription();
    const location = item.getLocation();
    const count = storedItems.getFullInventory().inventory[name];
    const itemString = `${name}, ${description}, costs $${price}, ${count} on hand, located ${location}`;
    listItem.textContent = itemString;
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