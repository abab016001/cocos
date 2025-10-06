import { _decorator, Component, Node } from 'cc';
import { EventHandler } from '../Core/EventHandler';
import { GameEvent } from '../Core/GameEvent';
import { GameState } from '../Core/GameState';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('UIController')
export class UIController extends Component {
    @property(Node) menuUI_Node: Node = null;
    @property(Node) gameUI_Node: Node = null;
    @property(Node) gameOverUI_Node: Node = null;

    private eventHandler: EventHandler = new EventHandler(this, EventManager.eventTarget);
    private uiMap: Map<GameState, Node> = new Map<GameState, Node>();

    onLoad() {
        this.eventHandler
            .on(GameEvent.UI_ACTIVE, this.onUIActive, this.node);

        this.uiMap.set(GameState.MENU, this.menuUI_Node);
        this.uiMap.set(GameState.PLAYING, this.gameUI_Node);
        this.uiMap.set(GameState.GAMEOVER, this.gameOverUI_Node);
    }

    onDisable() {
        this.eventHandler.off();
    }

    onUIActive(gameState: GameState) {
        this.uiMap.forEach((ui: Node, state: GameState) => {
            ui.active = state === gameState;
        });
    }
}

