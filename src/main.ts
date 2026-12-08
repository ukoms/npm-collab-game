import menu from "./menu.js";

async function main() {
	const gameObj: GameData = await menu();

	// Gra właściwa
	while (!gameObj.exit) {
		// input(gameObj)
		// update(gameObj)
		// display(gameObj)
		gameObj.exit = true;
	}
}
main();
