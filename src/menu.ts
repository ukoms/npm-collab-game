import { select } from "@clack/prompts";
import mapData from "../map.json" with { type: "json" };

const START_LOCALE_NAME = "test1";

const getDefaultGameObj = (): GameData => {
	const startLocaleName = START_LOCALE_NAME;
	const startLocale = mapData.find((data) => data.name === startLocaleName);

	if (!startLocale) {
		throw new Error(`Locale ${startLocale} not found.`);
	}

	return {
		state: "walk",
		exit: false,
		locale: startLocale,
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
