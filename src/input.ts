import { isCancel, outro, select } from "@clack/prompts";
import mapData from "./assets/map.json" with { type: "json" };

interface InputSelectGo {
	type: "GO";
	locale: keyof typeof mapData;
}

type InputSelect = InputSelectGo;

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

	const { type, locale } = optionSelected;

	switch (type) {
		case "GO":
			const locateToGo = mapData[locale];
			gameObj.locale = locateToGo;
			outro();
			break;
	}
}
