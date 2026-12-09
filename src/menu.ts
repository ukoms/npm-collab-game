import { select } from "@clack/prompts";
import mapData from "./assets/map.json" with { type: "json" };

const START_LOCALE_NAME = "test1";

const getDefaultGameObj = (): GameData => {
	const startLocale = mapData[START_LOCALE_NAME];

	if (!startLocale) {
		throw new Error(`Start locale not found.`);
	}

	return {
		state: "walk",
		exit: false,
		actionHistory: [],
		locale: startLocale,
		inputHistory: [],
	};
};

export default async function menu(): Promise<GameData> {
	const optionSelected = await select({
		message: "Witaj w grze ",
		options: [
			{ value: "start", label: "start" },
			{ value: "select save", label: "select save" },
			{ value: "exit", label: "exit" },
		],
	});

	switch (optionSelected) {
		case "start":
			return getDefaultGameObj();
		case "select save":

		case "exit":
		default:
			return { ...getDefaultGameObj(), exit: true };
	}
}
