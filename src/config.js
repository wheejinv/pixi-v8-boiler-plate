// 게임의 숫자를 모아 둔 파일이다. 난이도와 크기는 여기에서 바꾼다.
export const GAME_WIDTH = 500;
export const GAME_HEIGHT = 500;
export const BACKGROUND_COLOR = "#1099bb";

// 바닥의 높이. y는 아래로 갈수록 커진다.
export const GROUND_Y = 430;
export const GROUND_COLOR = "#074659";

export const PLAYER_START_X = 250;
export const PLAYER_SPEED = 5;
// 슬라임이 화면 끝에서 멈추는 여백. 슬라임 너비의 절반쯤이다.
export const PLAYER_MARGIN = 45;
// 걷기 그림을 넘기는 속도. 클수록 빠르다.
export const PLAYER_ANIMATION_SPEED = 0.2;

// 떨어지는 물체
export const ITEM_RADIUS = 18;
export const COIN_COLOR = "#ffd700";
export const COIN_SPEED = 3;
export const BOMB_COLOR = "#2b2b2b";
export const BOMB_SPEED = 4;
// 폭탄이 나올 확률. 0.3이면 10개 중 3개쯤이다.
export const BOMB_CHANCE = 0.3;
// 물체가 생기는 간격. 1000이 1초다.
export const SPAWN_INTERVAL = 800;
// 물체가 화면 양쪽 끝에서 떨어져 있는 거리
export const ITEM_MARGIN = 30;

// 슬라임의 키. 몸의 가운데 높이를 계산할 때 쓴다.
export const PLAYER_HEIGHT = 60;
// 슬라임과 물체의 거리가 이보다 가까우면 닿은 것이다.
export const HIT_DISTANCE_X = 48;
export const HIT_DISTANCE_Y = 42;

// 1초마다 게임이 빨라지는 정도. 0.02면 50초 뒤에 2배가 된다.
export const DIFFICULTY_PER_SECOND = 0.02;
