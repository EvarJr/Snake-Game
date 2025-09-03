export enum GameState {
    READY = 'READY',
    RUNNING = 'RUNNING',
    GAME_OVER = 'GAME_OVER',
}

export enum Direction {
    UP,
    DOWN,
    LEFT,
    RIGHT,
}

export interface Coordinates {
    x: number;
    y: number;
}
