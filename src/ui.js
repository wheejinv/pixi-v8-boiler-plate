import { Text } from "pixi.js";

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
