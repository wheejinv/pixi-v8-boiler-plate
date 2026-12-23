import { Application } from "pixi.js";
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_WIDTH } from "./config.js";
import { createGround } from "./ground.js";
import { Coin } from "./items/Coin.js";
import { createPlayer, updatePlayer } from "./player.js";

// 게임 화면을 만든다.
const app = new Application();
await app.init({
	width: GAME_WIDTH,
	height: GAME_HEIGHT,
	background: BACKGROUND_COLOR,
});
document.body.appendChild(app.canvas);

// 화면에 나올 물체를 만든다.
const ground = createGround();
const player = await createPlayer();
const coin = new Coin(250);
app.stage.addChild(ground, player, coin.view);

// 게임 루프: 화면을 다시 그릴 때마다 실행된다. (보통 1초에 60번)
app.ticker.add((ticker) => {
	updatePlayer(player, ticker.deltaTime);
	coin.update(ticker.deltaTime);
});
