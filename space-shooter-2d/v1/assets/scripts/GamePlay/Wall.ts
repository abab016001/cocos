import { _decorator, Component, Node } from 'cc';
import { GameLayer } from '../Core/GameLayer';
import { GameManager } from '../Managers/GameManager';
const { ccclass, property } = _decorator;

@ccclass('WallInitializer')
export class WallInitializer extends Component {
    @property([Node])
    wallNodes: Node[] = [];

    onLoad() {
        /** layer init */
        this.wallNodes.forEach(wall => GameManager.setUpNodeContactMatrix(wall, GameLayer.Obstacle));
    }
}

