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


export {InventoryItem, InventoryList}