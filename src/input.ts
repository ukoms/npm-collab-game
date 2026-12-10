import { isCancel, outro, select } from "@clack/prompts";
import mapData from "./assets/map.json" with { type: "json" };

export default async function input(gameObj: GameData) {
	const { paths } = gameObj.locale;

	const optionSelected = await select<InputSelect>({
		message: "Wybierz opcje",
		options: paths.map((path) => ({
			value: {
				type: "GO",
				locale: path as keyof typeof mapData,
			} satisfies InputSelectGo,
			label: `Idź do: ${path}`,
		})),
	});

	if (isCancel(optionSelected)) {
		// TODO EXIT
		throw new Error("Canceled");
		return;
	}

	gameObj.inputHistory.push(optionSelected);
}
