import { gsap } from "gsap";
import GamePauseController from "./GamePauseController";

// PixiJS v8 앱 인스턴스 생성
const app = new PIXI.Application();

// PixiJS v8 비동기 초기화
await app.init({
	width: 500,
	height: 500,
	backgroundColor: 0x1099bb,
	resizeTo: null,
	autoStart: false,
	sharedTicker: false,
});

// tween과 게임 update를 등록하기 전에 공통 시계를 연결한다.
GamePauseController.init(app.ticker);

// 캔버스 엘리먼트를 DOM에 추가
document.body.appendChild(app.canvas);

// 한 줄에 배치된 128px 정사각형 프레임을 왼쪽부터 읽는다.
const sheet = await PIXI.Assets.load(new URL("./assets/slime-walk.png", import.meta.url).href);
const frameSize = 128;
const textures = Array.from(
	{ length: sheet.width / frameSize },
	(_, index) =>
		new PIXI.Texture({
			source: sheet.source,
			frame: new PIXI.Rectangle(index * frameSize, 0, frameSize, frameSize),
		})
);
const slime = new PIXI.AnimatedSprite({
	textures,
	autoPlay: true,
	autoUpdate: false,
	animationSpeed: 0.2,
});
const groundY = 300;
const left = 85;
const right = app.screen.width - left;
const ground = new PIXI.Graphics()
	.moveTo(left - 45, groundY)
	.lineTo(right + 45, groundY)
	.stroke({ color: 0x074659, alpha: 0.45, width: 2 });

// 시트의 접지선은 각 프레임의 위에서 112px에 있다.
slime.anchor.set(0.5, 112 / frameSize);
slime.position.set(left, groundY);
app.stage.addChild(ground, slime);

gsap.to(slime, {
	x: right,
	duration: 2.5,
	repeat: -1,
	yoyo: true,
	ease: "none",
	onRepeat: () => {
		slime.scale.x *= -1;
	},
});

// Ticker.shared 대신 앱 ticker에서 걷기 프레임을 갱신한다.
app.ticker.add(slime.update, slime);

const pauseButton = document.querySelector("#game-pause");
pauseButton.addEventListener("click", () => {
	GamePauseController.toggle();
	pauseButton.textContent = GamePauseController.isPaused ? "Resume" : "Pause";
});

document.querySelector("#game-speed").addEventListener("change", (event) => {
	GamePauseController.setSpeed(Number(event.target.value));
});

// 등록을 마친 뒤 최초 프레임을 시작한다.
GamePauseController.resume();
