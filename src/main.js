import { Application } from "pixi.js";

// 게임 화면을 만든다.
const app = new Application();
await app.init({
	width: 500,
	height: 500,
	background: "#1099bb",
});
document.body.appendChild(app.canvas);
