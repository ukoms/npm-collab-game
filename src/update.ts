import { outro } from "@clack/prompts";
import mapData from "./assets/map.json" with { type: "json" };

export default async function update(gameObj: GameData) {
	const inputHistory = gameObj.inputHistory;
	const inputHistoryRecord = inputHistory[inputHistory.length - 1];

	if (!inputHistoryRecord) {
		return;
	}

	const { type, locale } = inputHistoryRecord;

	switch (type) {
		case "GO":
			// NAPRAWIC TO GOWNO
			const locateToGo = mapData[locale as keyof typeof mapData];
			gameObj.locale = locateToGo;
			outro();
			break;
	}
}
