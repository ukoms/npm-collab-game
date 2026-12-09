type actionType = "walk" | "fight" | "talk";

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
	actionHistory: actionRecord[];
	exit: boolean;
}

type GameMap = Locale[];
