import { _decorator } from 'cc';

export enum GameEvent {
    SCORE_CHANGE = 'score_change',
    HP_CHANGE = 'hp_change',
    TIME_CHANGE = 'time_change',

    GAME_STATE = 'game_state',
    UI_ACTIVE = 'ui_active',

    ATTACK_EVENT = 'attack_event',
    TAKE_DAMAGE_EVENT = 'take_damage_event',

    SCORE_FINAL = 'score_final',
}