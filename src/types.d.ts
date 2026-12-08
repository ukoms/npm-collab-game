type Locale = {
	name: string;
	paths: string[];
};
interface GameData {
	state: "walk" | "fight" | "talk";
	locale: Locale;
	exit: boolean;
}

type GameMap = Locale[];
