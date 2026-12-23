import { Text } from "pixi.js";
import { GAME_HEIGHT, GAME_WIDTH } from "./config.js";

// 왼쪽 위에 보이는 점수 글자를 만든다.
export function createScoreText() {
	const text = new Text({
		text: "점수 0",
		style: { fill: "#ffffff", fontSize: 28 },
	});
	text.x = 16;
	text.y = 12;
	return text;
}

// 화면 가운데에 보이는 안내 글자를 만든다.
export function createMessageText() {
	const text = new Text({
		text: "스페이스 키로 시작",
		style: { fill: "#ffffff", fontSize: 32, align: "center" },
	});
	text.anchor.set(0.5);
	text.x = GAME_WIDTH / 2;
	text.y = GAME_HEIGHT / 2;
	return text;
}
