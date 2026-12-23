// 최고 점수를 브라우저에 저장한다. 새로고침해도 남아 있다.
const KEY = "slime-best-score";

export function loadBestScore() {
	// 저장한 값이 없으면 0을 쓴다. 저장한 값은 글자라서 숫자로 바꾼다.
	return Number(localStorage.getItem(KEY) ?? 0);
}

export function saveBestScore(score) {
	localStorage.setItem(KEY, score);
}
