import { HIT_DISTANCE_X, HIT_DISTANCE_Y, PLAYER_HEIGHT } from "./config.js";

// 슬라임과 물체가 닿았으면 true, 아니면 false 를 돌려준다.
export function isTouching(player, item) {
	// player.y 는 발의 높이다. 키의 절반만큼 올라가면 몸의 가운데다.
	const playerCenterY = player.y - PLAYER_HEIGHT / 2;

	// Math.abs 는 빼기 부호를 없앤다. 그래서 거리가 된다.
	const distanceX = Math.abs(player.x - item.view.x);
	const distanceY = Math.abs(playerCenterY - item.view.y);
	return distanceX < HIT_DISTANCE_X && distanceY < HIT_DISTANCE_Y;
}
