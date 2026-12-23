import { Application, Container } from "pixi.js";
import { isTouching } from "./collision.js";
import {
	BACKGROUND_COLOR,
	BOMB_CHANCE,
	DIFFICULTY_PER_SECOND,
	GAME_HEIGHT,
	GAME_WIDTH,
	ITEM_MARGIN,
	ITEM_RADIUS,
	SPAWN_INTERVAL,
} from "./config.js";
import { createGround } from "./ground.js";
import { Bomb } from "./items/Bomb.js";
import { Coin } from "./items/Coin.js";
import { createPlayer, resetPlayer, updatePlayer } from "./player.js";
import { loadBestScore, saveBestScore } from "./storage.js";
import { createMessageText, createScoreText } from "./ui.js";

// 게임 화면을 만든다.
const app = new Application();
await app.init({
	width: GAME_WIDTH,
	height: GAME_HEIGHT,
	background: BACKGROUND_COLOR,
});
document.body.appendChild(app.canvas);

// 화면에 나올 물체를 만든다. 나중에 넣은 것이 앞에 보인다.
const ground = createGround();
const player = await createPlayer();
const itemLayer = new Container(); // 떨어지는 물체를 담는 상자
const scoreText = createScoreText();
const messageText = createMessageText();
app.stage.addChild(ground, player, itemLayer, scoreText, messageText);

// 게임 상태: "ready"(시작 전), "playing"(게임 중), "over"(게임 오버)
let state = "ready";
// 지금 떨어지고 있는 물체의 목록
const items = [];
// 마지막 물체가 생긴 뒤 지난 시간
let spawnTimer = 0;
let score = 0;
// 게임을 시작한 뒤 지난 시간. 1000이 1초다.
let playTime = 0;

// 점수를 바꾸고 화면의 글자도 바꾼다.
function setScore(newScore) {
	score = newScore;
	scoreText.text = `점수 ${score}`;
}

// 물체 하나를 무작위 위치에 만든다.
function spawnItem() {
	const x = ITEM_MARGIN + Math.random() * (GAME_WIDTH - ITEM_MARGIN * 2);
	let item;
	if (Math.random() < BOMB_CHANCE) {
		item = new Bomb(x);
	} else {
		item = new Coin(x);
	}
	items.push(item);
	itemLayer.addChild(item.view);
}

// 물체를 화면과 목록에서 모두 지운다.
function removeItem(item) {
	itemLayer.removeChild(item.view);
	items.splice(items.indexOf(item), 1);
}

// 모든 물체를 움직이고, 슬라임과 닿았는지 확인한다.
function updateItems(deltaTime) {
	// 반복하는 동안 목록이 바뀔 수 있어서 복사본([...items])으로 반복한다.
	for (const item of [...items]) {
		item.update(deltaTime);
		if (isTouching(player, item)) {
			if (item.isDeadly) {
				gameOver();
				return;
			}
			setScore(score + item.score);
			removeItem(item);
		} else if (item.view.y > GAME_HEIGHT + ITEM_RADIUS) {
			removeItem(item);
		}
	}
}

// 지난 게임의 흔적을 지우고 처음 상태로 되돌린다.
function resetGame() {
	setScore(0);
	spawnTimer = 0;
	playTime = 0;
	for (const item of [...items]) {
		removeItem(item);
	}
	resetPlayer(player);
}

// 게임을 시작한다. 다시 시작할 때도 실행한다.
function startGame() {
	resetGame();
	state = "playing";
	messageText.visible = false;
}

// 게임을 끝낸다.
function gameOver() {
	state = "over";
	player.stop(); // 걷기 애니메이션을 멈춘다.
	if (score > loadBestScore()) {
		saveBestScore(score);
	}
	messageText.text = `게임 오버\n점수 ${score} / 최고 ${loadBestScore()}\n스페이스 키로 다시 시작`;
	messageText.visible = true;
}

window.addEventListener("keydown", (event) => {
	if (event.code === "Space" && state !== "playing") {
		startGame();
	}
});

// 게임 루프: 화면을 다시 그릴 때마다 실행된다. (보통 1초에 60번)
app.ticker.add((ticker) => {
	// 게임 중이 아니면 아무것도 움직이지 않는다.
	if (state !== "playing") {
		return;
	}

	updatePlayer(player, ticker.deltaTime);

	// 난이도는 1에서 시작해 조금씩 커진다. 물체가 빨라지고 자주 나온다.
	playTime += ticker.deltaMS;
	const difficulty = 1 + (playTime / 1000) * DIFFICULTY_PER_SECOND;

	spawnTimer += ticker.deltaMS * difficulty;
	if (spawnTimer > SPAWN_INTERVAL) {
		spawnTimer = 0;
		spawnItem();
	}
	updateItems(ticker.deltaTime * difficulty);
});
