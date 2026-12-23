// 지금 눌려 있는 키를 기억한다. 예: keys.ArrowLeft 가 true 이면 왼쪽 키가 눌려 있다.
export const keys = {};

window.addEventListener("keydown", (event) => {
	keys[event.key] = true;
});
window.addEventListener("keyup", (event) => {
	keys[event.key] = false;
});
