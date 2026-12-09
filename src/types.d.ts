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
interface GameData {
	state: "walk" | "fight" | "talk";
	locale: Locale;
	exit: boolean;
}

type GameMap = Locale[];
