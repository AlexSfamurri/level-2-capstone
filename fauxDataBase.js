import {InventoryItem, InventoryList} from "./inventoryManagment.js";

const storedItems = new InventoryList();

const monkeyPalm = new InventoryItem("Monkey Palm", 15.50, "A severed monkey palm that grants wishes equal to the number of fingers stretched out.", "Shelf D Section A");
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);

const robert = new InventoryItem("Robert", 21.00, "Cloth doll, Said to cause accidents and misfortunes to those who fail to \"respect\" it", "Shelf C Section A");
storedItems.addToInventory(robert);

const ringOfSilvianus = new InventoryItem("Ring of Silvianus", 350.00, "4th century gold ring, After being stolen, the ring was the subject of a Roman curse tablet where its owner said that the family of its thief should \"permit no good health until it is returned\"", "Display Case");
storedItems.addToInventory(ringOfSilvianus);

const theHandsResistHim = new InventoryItem("The Hands Resist Him", 250.00, "Painting by Bill Stoneham	Said to cause nightmares", "Wall of Art");
storedItems.addToInventory(theHandsResistHim);



export {storedItems}