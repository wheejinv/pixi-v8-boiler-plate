import { Graphics } from "pixi.js";
import { BOMB_COLOR, BOMB_SPEED, ITEM_RADIUS } from "../config.js";

// 폭탄을 찍어 내는 틀(클래스)이다. new Bomb(250) 을 실행하면 폭탄 하나가 생긴다.
export class Bomb {
	// 폭탄이 생길 때 한 번 실행된다. this 는 "지금 만드는 이 폭탄"이다.
	constructor(x) {
		this.speed = BOMB_SPEED;
		this.view = new Graphics(); // 화면에 보이는 그림
		this.view.circle(0, 0, ITEM_RADIUS);
		this.view.fill(BOMB_COLOR);
		this.view.x = x;
		this.view.y = -ITEM_RADIUS; // 화면 바로 위에서 시작한다.
	}

	// 아래로 떨어진다. 게임 루프에서 매번 실행한다.
	update(deltaTime) {
		this.view.y += this.speed * deltaTime;
	}
}
