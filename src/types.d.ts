type actionType = "walk" | "fight" | "talk";

interface InputSelectGo {
	type: "GO";
	locale: keyof typeof mapData;
}

type InputSelect = InputSelectGo;

type Character = {
	name: string;
	health: number;
	attack: number;
};
type Locale = {
	name: string;
	paths: string[];
	characters: Character[];
};

interface actionRecordWalk {
	type: "walk";
	locate: string;
}

type actionRecord = actionRecordWalk;

interface GameData {
	state: actionType;
	locale: Locale;
	exit: boolean;
	actionHistory: actionRecord[];
	inputHistory: InputSelect[];
}

type GameMap = Locale[];
