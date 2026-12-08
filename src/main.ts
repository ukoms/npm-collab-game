import menu from "./menu.js";

async function main() {
	const gameObj: GameData = await menu();

	while (!gameObj.exit) {
		// input(gameObj)
		// update(gameObj)
		// display(gameObj)
		gameObj.exit = true;
	}
}
main();
