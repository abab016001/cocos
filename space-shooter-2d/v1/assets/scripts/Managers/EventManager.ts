import { _decorator, EventTarget } from 'cc';
import { GameEvent } from '../Core/GameEvent';
import { GameState } from '../Core/GameState';
const { ccclass } = _decorator;

@ccclass('EventManager')
export class EventManager {

    public static eventTarget: EventTarget = new EventTarget();

    static GameManager = {
        "setState": (state: GameState) => EventManager.eventTarget.emit(GameEvent.GAME_STATE, state),
        "attack": () => EventManager.eventTarget.emit(GameEvent.ATTACK_EVENT),
        "takeDamage": () => EventManager.eventTarget.emit(GameEvent.TAKE_DAMAGE_EVENT),
    }

    static UIController = {
        "setUIActive": (state: GameState) => EventManager.eventTarget.emit(GameEvent.UI_ACTIVE, state),
    }

    static GameUI = {
        "setTime": (time: number) => EventManager.eventTarget.emit(GameEvent.TIME_CHANGE, time),
        "setScore": (score: number) => EventManager.eventTarget.emit(GameEvent.SCORE_CHANGE, score),
        "setHp": (hp: number) => EventManager.eventTarget.emit(GameEvent.HP_CHANGE, hp),
    }

    static GameOverUI = {
        "setScore": (score: number) => EventManager.eventTarget.emit(GameEvent.SCORE_FINAL, score)
    }
}

