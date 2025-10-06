import { _decorator, Component, Node, Label } from 'cc';
import { EventHandler } from '../Core/EventHandler';
import { GameEvent } from '../Core/GameEvent';
import { EventManager } from '../Managers/EventManager';
const { ccclass } = _decorator;

@ccclass('GameUI')
export class GameUI extends Component {

    private scoreLabel: Label = null;
    private hpLabel: Label = null;
    private timeLabel: Label = null;
    private eventHandler: EventHandler = new EventHandler(this, EventManager.eventTarget);

    onLoad() {
        this.scoreLabel = this.node.getChildByPath("ScoreLabel")?.getComponent(Label);
        this.hpLabel = this.node.getChildByPath("HPLabel")?.getComponent(Label);
        this.timeLabel = this.node.getChildByPath("TimeLabel")?.getComponent(Label);
    }

    onEnable() {
        this.eventHandler
            .on(GameEvent.SCORE_CHANGE, this.onScoreChange, this.node)
            .on(GameEvent.HP_CHANGE, this.onHpChange, this.node)
            .on(GameEvent.TIME_CHANGE, this.onTimeChange, this.node);
    }

    onDisable() {
        this.eventHandler.off();
    }

    public onScoreChange(score: number) {
        this.scoreLabel.string = `Score: ${score}`;
    }

    public onHpChange(hp: number) {
        this.hpLabel.string = `HP: ${hp}`;
    }

    public onTimeChange(time: number) {
        console.log("onTimeChange", time);
        this.timeLabel.string = `TIME: ${time}`;
    }
}

