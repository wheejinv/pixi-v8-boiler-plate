import { Application, Assets, Rectangle, Sprite, Texture } from "pixi.js";

// 게임 화면을 만든다.
const app = new Application();
await app.init({
	width: 500,
	height: 500,
	background: "#1099bb",
});
document.body.appendChild(app.canvas);

// 이미지 파일을 불러온다. 이 이미지에는 슬라임 그림 6개가 가로로 들어 있다.
const slimeUrl = new URL("./assets/slime-walk.png", import.meta.url).href;
const sheet = await Assets.load(slimeUrl);

// 첫 번째 그림만 잘라서 텍스처로 만든다. (x, y, 너비, 높이)
const texture = new Texture({
	source: sheet.source,
	frame: new Rectangle(0, 0, 128, 128),
});

// 텍스처를 화면에 보이는 물체(스프라이트)로 만든다.
const slime = new Sprite(texture);
slime.anchor.set(0.5);
slime.x = 250;
slime.y = 250;
app.stage.addChild(slime);

// 게임 루프: 화면을 다시 그릴 때마다 실행된다. (보통 1초에 60번)
app.ticker.add((ticker) => {
	slime.x += 2 * ticker.deltaTime;
});
