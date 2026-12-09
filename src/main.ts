import display from "./display.js";
import input from "./input.js";
import menu from "./menu.js";

async function main() {
	const gameObj: GameData = await menu();

	while (!gameObj.exit) {
		// update(gameObj)
		await display(gameObj)
		await input(gameObj)
	}
}
main();
