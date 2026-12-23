import { Graphics } from "pixi.js";
import { COIN_COLOR, COIN_SPEED, ITEM_RADIUS } from "../config.js";

// 코인을 찍어 내는 틀(클래스)이다. new Coin(250) 을 실행하면 코인 하나가 생긴다.
export class Coin {
	// 코인이 생길 때 한 번 실행된다. this 는 "지금 만드는 이 코인"이다.
	constructor(x) {
		this.speed = COIN_SPEED;
		this.view = new Graphics(); // 화면에 보이는 그림
		this.view.circle(0, 0, ITEM_RADIUS);
		this.view.fill(COIN_COLOR);
		this.view.x = x;
		this.view.y = -ITEM_RADIUS; // 화면 바로 위에서 시작한다.
	}

	// 아래로 떨어진다. 게임 루프에서 매번 실행한다.
	update(deltaTime) {
		this.view.y += this.speed * deltaTime;
	}
}
