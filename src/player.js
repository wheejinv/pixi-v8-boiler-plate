import { AnimatedSprite, Assets, Rectangle, Texture } from "pixi.js";
import { GAME_WIDTH, GROUND_Y, PLAYER_ANIMATION_SPEED, PLAYER_MARGIN, PLAYER_SPEED, PLAYER_START_X } from "./config.js";
import { keys } from "./keyboard.js";

const FRAME_SIZE = 128; // 그림 1개의 너비와 높이
const FRAME_COUNT = 6; // 그림의 개수
const FOOT_Y = 112; // 그림 안에서 슬라임의 발이 있는 높이

// 슬라임을 만들어서 돌려준다.
export async function createPlayer() {
	// 이미지 파일을 불러온다. 이 이미지에는 슬라임 그림 6개가 가로로 들어 있다.
	const slimeUrl = new URL("./assets/slime-walk.png", import.meta.url).href;
	const sheet = await Assets.load(slimeUrl);

	// 그림을 왼쪽부터 하나씩 잘라서 텍스처 6개로 만든다.
	const textures = [];
	for (let i = 0; i < FRAME_COUNT; i++) {
		const frame = new Rectangle(i * FRAME_SIZE, 0, FRAME_SIZE, FRAME_SIZE);
		textures.push(new Texture({ source: sheet.source, frame }));
	}

	// 텍스처를 차례로 바꿔 보여 주는 스프라이트를 만든다.
	const player = new AnimatedSprite(textures);
	player.animationSpeed = PLAYER_ANIMATION_SPEED;
	// 기준점을 발의 가운데로 정한다. 그래서 y를 바닥 높이로 두면 바닥에 선다.
	player.anchor.set(0.5, FOOT_Y / FRAME_SIZE);
	player.y = GROUND_Y;
	resetPlayer(player);
	return player;
}

// 슬라임을 시작할 때의 모습으로 되돌린다.
export function resetPlayer(player) {
	player.x = PLAYER_START_X;
	player.scale.x = 1;
	player.gotoAndStop(0);
}

// 눌린 방향키에 따라 슬라임을 움직인다. 게임 루프에서 매번 실행한다.
export function updatePlayer(player, deltaTime) {
	// 방향: 왼쪽은 -1, 정지는 0, 오른쪽은 1
	let direction = 0;
	if (keys.ArrowLeft) {
		direction -= 1;
	}
	if (keys.ArrowRight) {
		direction += 1;
	}

	if (direction === 0) {
		player.gotoAndStop(0); // 서 있는 그림
		return;
	}

	player.play();
	player.scale.x = direction; // -1이면 그림이 좌우로 뒤집힌다.
	player.x += direction * PLAYER_SPEED * deltaTime;

	// 화면 밖으로 나가지 않게 한다.
	if (player.x < PLAYER_MARGIN) {
		player.x = PLAYER_MARGIN;
	}
	if (player.x > GAME_WIDTH - PLAYER_MARGIN) {
		player.x = GAME_WIDTH - PLAYER_MARGIN;
	}
}
