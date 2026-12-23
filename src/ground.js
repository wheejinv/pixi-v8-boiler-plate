import { Graphics } from "pixi.js";
import { GAME_HEIGHT, GAME_WIDTH, GROUND_COLOR, GROUND_Y } from "./config.js";

// 바닥을 사각형으로 그려서 돌려준다.
export function createGround() {
	const ground = new Graphics();
	ground.rect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
	ground.fill(GROUND_COLOR);
	return ground;
}
