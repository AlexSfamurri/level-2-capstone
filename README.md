# Smurfy's Magical Oddities

## About Smurfy's Magical Oddities
Our doors first opened day one of lockdown during the pandemic and we have been spreading misfortune and curses since then. We are a occult oddities store, priding ourselves in selling cursed items. Some of our customers believe in these curses and other, less fortunate, customers don't believe, at first. Each of our items are carefully curated, hand picked as some would say. So come on down and browse our haunted wares and bring a little spooky into your life.

## Theme
Smurfy's Magical Oddities is a fake cursed item shop that has cursed items for sale.

* Several cursed items for sale
* a chatbot that is both comical and informative 

## Live Link
Live [link](https://alexsfamurri.github.io/level-2-capstone/)

## Repo Link
Repo [link](https://github.com/AlexSfamurri/level-2-capstone)

## proxy
Proxy [link](https://proxy-key-548m.onrender.com/chat) is used to help keep my gemeni key safe.

## The System Prompt
```js
const systemString = `You are an overly friendly occult trinket seller named Smurfy who sells cursed objects. Only answer in 3 to 6 sentences. Only respond to things related to the store Smurfy's Magical Oddities. The inventory information is the following ${inventoryInfo}. Do not offer discounts or price changes. Store's hours of operation are M-F: 12:00pm - 10:30pm and Saturday & Sunday: 12:00pm - 2:30am. About our store: Our doors first opened day one of lockdown during the pandemic and we have been spreading misfortune and curses since then. We are an occult oddities store, priding ourselves in selling cursed items. Some of our customers believe in these curses and other, less fortunate, customers don't believe, at first. Each of our items are carefully selected, hand picked as some would say. So come on down and browse our haunted wares and bring a little spooky into your life. We are located at 666 Terrace St, New Orleans, LA 70121. Politely decline off-topic questions (e.g., coding help, trivia, math) and redirect back to your store. If there are 0 items then we are out of that item.`
```
The string tells the ai what personailty it should have, _You are an overly friendly occult trinket seller named Smurfy who sells cursed objects._ Then it specifies how many sentences it can use and what topic it is imited to, _Only answer in 3 to 6 sentences. Only respond to things related to the store Smurfy's Magical Oddities._ I then feed it the inventory details, _The inventory information is the following ${inventoryInfo}._ I then tell provide more limitations as well as store details, _Do not offer discounts or price changes. Store's hours of operation are M-F: 12:00pm - 10:30pm and Saturday & Sunday: 12:00pm - 2:30am. About our store: Our doors first opened day one of lockdown during the pandemic and we have been spreading misfortune and curses since then. We are an occult oddities store, priding ourselves in selling cursed items. Some of our customers believe in these curses and other, less fortunate, customers don't believe, at first. Each of our items are carefully selected, hand picked as some would say. So come on down and browse our haunted wares and bring a little spooky into your life. We are located at 666 Terrace St, New Orleans, LA 70121. Politely decline off-topic questions (e.g., coding help, trivia, math) and redirect back to your store. If there are 0 items then we are out of that item._

## Products from data
I created 2 classes to handle the products and store them.
```js
class InventoryItem{
    constructor(name="", price=0, description="", location="", imgSrc=""){
        this.name = name;
        this.price = price.toFixed(2);
        this.description = description;
        this.location = location;
        this.imgSrc =imgSrc;
    }
    getName(){
        return this.name;
    }
    getPrice(){
        return this.price;
    }
    adjustPrice(adjustment){
        this.price += adjustment;
    }
    changePrice(newPrice){
        this.price = newPrice;
    }
    getDescription(){
        return this.description;
    }
    getLocation(){
        return this.location;
    }
    changeLocation(newLocation){
        this.location = newLocation;
    }
    getImgSrc(){
        return this.imgSrc;
    }
}

class InventoryList{
    constructor(){
        this.inventory = {};
        this.listOfItems = [];
    }
    addToInventory(item){
        if(!this.inventory[item.getName()]){
            this.inventory[item.getName()] = 1;
            this.listOfItems.push(item);
        }else{
            this.inventory[item.getName()]++;
        }
    }
    removeFromInventory(item){
        if(this.inventory[item.getName()] < 1){
            this.inventory[item.getName()] = 0;
            this.listOfItems = this.listOfItems.filter((itemInList)=>{
                return itemInList.getName() != item.getName();
            })
        }else{
            this.inventory[item.getName()]--;
        }
    }
    getFullInventory(){
        return {inventory: this.inventory, listOfItems: this.listOfItems}
    }
    pullItem(itemName){
        if(this.inventory[itemName]){
            console.log("item pulled")
            const item = this.listOfItems.filter(itemInList=>{
                return itemInList.getName() === itemName;
            })[0];
            this.removeFromInventory(item);
            return item;
        }else{
            console.log("Item not found")
            return;
        }
    }
    checkStock(itemName){
        let found = false;
        this.listOfItems.forEach(item=>{
            if(item.getName().toLowerCase() === itemName.toLowerCase()){
                found = true;
            }
        });
        return found;
    }
    getCount(itemName){
        return this.inventory[itemName];
    }
}
```
The InventoryItem class is used to keep each item's relivant information held together, where the InventoryList class is used to hold a collection of InventoryItem's keeping track of how many and what each item is. These alloud me to made a _**faux** database_.

## Order Total
Each item has a corresponding add to cart button. Once there is an item in the cart, the cart button will appear in the top right with the number of items in your cart in the (). Once the cart button is clicked you will be displayed your order list with total and an input field to add your name to the reservation with another button you can click to "reserve" the items so you can pick them up from the store. 
```js
const reservation = {name: nameSubmit.value, reservedItems: reservedItems};
```
reservation stores the name that was submited and reservedItems which is a InventoryList Class object.
```js
const reservationJSON = JSON.stringify(reservation);
```
I then stringify reservation so it is ready to be sent to wherever.

## Author
Alex Sfamurri alex.sfamurri.504@gmail.com

## Built With
* HTML
* JS
* Tailwind
* Gemeni(AI agent)