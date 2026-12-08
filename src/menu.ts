import { select } from "@clack/prompts";

export type menuData =
	| {
			exit: true;
	  }
	| {
			path: string;
			data: GameData;
	  };

const getDefaultGameObj = (): GameData => {
	return {
		exit: false,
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
		//TODO
		case "exit":
		default:
			return { ...getDefaultGameObj(), exit: true };
	}
}
