import {InventoryItem, InventoryList} from "./inventoryManagment.js";

const storedItems = new InventoryList();

const monkeyPalm = new InventoryItem("Monkey Palm", 15.50, "a severed monkey palm that grants wishes equal to the number of fingers that are still stretched out. Each wish granted curls the finger closed", "Shelf D Section A");
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);
storedItems.addToInventory(monkeyPalm);

const robert = new InventoryItem("Robert", 21.00, "cloth doll, said to cause accidents and misfortunes to those who fail to \"respect\" it", "Shelf C Section A");
storedItems.addToInventory(robert);

const ringOfSilvianus = new InventoryItem("Ring of Silvianus", 350.00, "4th century gold ring, after being stolen, the ring was the subject of a Roman curse tablet where its owner said that the family of its thief should \"permit no good health until it is returned\"", "Display Case");
storedItems.addToInventory(ringOfSilvianus);

const theHandsResistHim = new InventoryItem("The Hands Resist Him", 250.00, "painting by Bill Stoneham,	said to cause nightmares", "Wall of Art");
storedItems.addToInventory(theHandsResistHim);

const tempermentalMeatball = new InventoryItem("Singing Meatball", 5.00, "a toy plastic meatball that was designed to play music. the toy was discontinued after reports of the meatball having mind of its own. Supposedly the meatball will play showtunes as long as it is \"respected\" otherwise it will just sing \"Tubthumping\" the song by the band Chumbawamba at a surprisingly high volume", "Next to the register");
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);

const theConjuredChest	= new InventoryItem("The Conjured Chest", 47, "19th century chest of drawers said to have caused the death of eighteen people who stored their clothes in it", "Floor Display");
storedItems.addToInventory(theConjuredChest);

export {storedItems}