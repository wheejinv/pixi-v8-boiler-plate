import { Graphics } from "pixi.js";
import { ITEM_RADIUS } from "../config.js";

// 떨어지는 모든 물체의 부모다. 공통으로 하는 일을 여기에 둔다.
export class Item {
	// 물체가 생길 때 한 번 실행된다. this 는 "지금 만드는 이 물체"다.
	constructor(x, color, speed) {
		this.speed = speed;
		this.view = new Graphics(); // 화면에 보이는 그림
		this.view.circle(0, 0, ITEM_RADIUS);
		this.view.fill(color);
		this.view.x = x;
		this.view.y = -ITEM_RADIUS; // 화면 바로 위에서 시작한다.
	}

	// 아래로 떨어진다. 게임 루프에서 매번 실행한다.
	update(deltaTime) {
		this.view.y += this.speed * deltaTime;
	}
}
