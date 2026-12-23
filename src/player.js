import { Assets, Rectangle, Sprite, Texture } from "pixi.js";
import { PLAYER_SPEED, PLAYER_START_X, PLAYER_START_Y } from "./config.js";
import { keys } from "./keyboard.js";

// 슬라임을 만들어서 돌려준다.
export async function createPlayer() {
	// 이미지 파일을 불러온다. 이 이미지에는 슬라임 그림 6개가 가로로 들어 있다.
	const slimeUrl = new URL("./assets/slime-walk.png", import.meta.url).href;
	const sheet = await Assets.load(slimeUrl);

	// 첫 번째 그림만 잘라서 텍스처로 만든다. (x, y, 너비, 높이)
	const texture = new Texture({
		source: sheet.source,
		frame: new Rectangle(0, 0, 128, 128),
	});

	// 텍스처를 화면에 보이는 물체(스프라이트)로 만든다.
	const player = new Sprite(texture);
	player.anchor.set(0.5);
	player.x = PLAYER_START_X;
	player.y = PLAYER_START_Y;
	return player;
}

// 눌린 방향키에 따라 슬라임을 움직인다. 게임 루프에서 매번 실행한다.
export function updatePlayer(player, deltaTime) {
	if (keys.ArrowLeft) {
		player.x -= PLAYER_SPEED * deltaTime;
	}
	if (keys.ArrowRight) {
		player.x += PLAYER_SPEED * deltaTime;
	}
}
