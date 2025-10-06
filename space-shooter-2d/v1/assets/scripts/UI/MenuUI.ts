import { _decorator, Component, Node, director } from 'cc';
import { EventHandler } from '../Core/EventHandler';
import { GameState } from '../Core/GameState';
import { EventManager } from '../Managers/EventManager';
const { ccclass } = _decorator;

@ccclass('MenuUI')
export class MenuUI extends Component {

    private startButton: Node = null;
    private optionButton: Node = null;
    private existButton: Node = null;

    private optionPanel: Node = null;
    private optBackBtn: Node = null;
    private eventHandler: EventHandler = new EventHandler(this, EventManager.eventTarget);

    onLoad() {

        /** ButtonContainer */
        this.startButton = this.node.getChildByPath(`ButtonContainer/StartButton`);
        this.optionButton = this.node.getChildByPath(`ButtonContainer/OptionButton`);
        this.existButton = this.node.getChildByPath(`ButtonContainer/ExitButton`);
        /** optionPanel */
        this.optionPanel = this.node.getChildByPath(`OptionPanel`);
        this.optBackBtn = this.node.getChildByPath(`OptionPanel/BackButton`);
    }

    onEnable() {
        this.eventHandler
            .onClick(this.onStartBtnClick, this.startButton)
            .onClick(this.onOptionBtnClick, this.optionButton)
            .onClick(this.onExitBtnClick, this.existButton)
            .onClick(this.onOptBackBtnClick, this.optBackBtn)

        this.optionPanel.active = false;
    }

    onDisable() {
        this.eventHandler.off();
    }

    onStartBtnClick() {
        EventManager.GameManager.setState(GameState.PLAYING);
    }

    onOptionBtnClick() {
        this.optionPanel.active = true;
    }

    onExitBtnClick() {
        console.log("onExitBtnClick");
        director.end();
    }

    onOptBackBtnClick() {
        console.log("onOptBackBtnClick")
        this.optionPanel.active = false;
    }
}

