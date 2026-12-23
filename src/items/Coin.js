import { COIN_COLOR, COIN_SPEED } from "../config.js";
import { Item } from "./Item.js";

// 코인은 Item 이 하는 일을 모두 물려받는다. 다른 점만 여기에 쓴다.
export class Coin extends Item {
	constructor(x) {
		super(x, COIN_COLOR, COIN_SPEED); // 부모(Item)의 constructor 를 실행한다.
		this.score = 1; // 받으면 1점을 얻는다.
	}
}
