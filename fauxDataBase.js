import {InventoryItem, InventoryList} from "./inventoryManagment.js";

const storedItems = new InventoryList();
const reservedItems = new InventoryList();

const monkeyPaw = new InventoryItem("Monkey Paw", 15.50, "a severed monkey paw that grants wishes equal to the number of fingers that are still out stretched. Each wish granted curls the finger closed", "Shelf D Section A","./images/monkeyPaw.jpg");
storedItems.addToInventory(monkeyPaw);
storedItems.addToInventory(monkeyPaw);
storedItems.addToInventory(monkeyPaw);
storedItems.addToInventory(monkeyPaw);

const robert = new InventoryItem("Robert", 21.00, "cloth doll, said to cause accidents and misfortunes to those who fail to \"respect\" it", "Shelf C Section A", "./images/Robert_The_Doll.jpg");
storedItems.addToInventory(robert);

const ringOfSilvianus = new InventoryItem("Ring of Silvianus", 350.00, "4th century gold ring, after being stolen, the ring was the subject of a Roman curse tablet where its owner said that the family of its thief should \"permit no good health until it is returned\"", "Display Case", "./images/The_Vyne_Ring.jpg");
storedItems.addToInventory(ringOfSilvianus);

const theHandsResistHim = new InventoryItem("The Hands Resist Him", 250.00, "painting by Bill Stoneham,	said to cause nightmares", "Wall of Art", "./images/Handsresisthim.jpg");
storedItems.addToInventory(theHandsResistHim);

const tempermentalMeatball = new InventoryItem("Singing Meatball", 5.00, "a toy plastic meatball that was designed to play music. the toy was discontinued after reports of the meatball having mind of its own. Supposedly the meatball will play showtunes as long as it is \"respected\" otherwise it will just sing \"Tubthumping\" the song by the band Chumbawamba at a surprisingly high volume", "Next to the register", "./images/magicMeatball.jpg");
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);
storedItems.addToInventory(tempermentalMeatball);

const theConjuredChest	= new InventoryItem("The Conjured Chest", 47, "19th century chest of drawers said to have caused the death of eighteen people who stored their clothes in it", "Floor Display", "./images/conjurorschest.jpg");
storedItems.addToInventory(theConjuredChest);

export {storedItems, reservedItems}