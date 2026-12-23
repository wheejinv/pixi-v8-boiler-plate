import { BOMB_COLOR, BOMB_SPEED } from "../config.js";
import { Item } from "./Item.js";

// 폭탄은 Item 이 하는 일을 모두 물려받는다. 다른 점만 여기에 쓴다.
export class Bomb extends Item {
	constructor(x) {
		super(x, BOMB_COLOR, BOMB_SPEED); // 부모(Item)의 constructor 를 실행한다.
		this.isDeadly = true; // 닿으면 게임이 끝난다.
	}
}
