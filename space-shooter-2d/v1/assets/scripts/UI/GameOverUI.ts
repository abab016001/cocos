import { _decorator, Component, Node, Label } from 'cc';
import { EventHandler } from '../Core/EventHandler';
import { GameEvent } from '../Core/GameEvent';
import { GameState } from '../Core/GameState';
import { EventManager } from '../Managers/EventManager';
const { ccclass, property } = _decorator;

@ccclass('GameOverUI')
export class GameOverUI extends Component {
    private scoreLabel: Label | null = null;
    private toMenuBtn: Node = null;

    private eventHandler: EventHandler = new EventHandler(this, EventManager.eventTarget);

    onLoad() {
        this.scoreLabel = this.node.getChildByPath('ScoreLabel').getComponent(Label);
        this.toMenuBtn = this.node.getChildByPath('ToMenuButton');
    }

    onEnable() {
        this.eventHandler
            .on(GameEvent.SCORE_FINAL, this.onScoreFinal, this.node)
            .onClick(this.onToMenuBtnClick, this.toMenuBtn);
    }

    onDisable() {
        this.eventHandler.off();
    }

    onScoreFinal(score: number) {
        this.scoreLabel.string = `Score: ${score}`;
    }

    onToMenuBtnClick() {
        EventManager.GameManager.setState(GameState.MENU);
    }
}

