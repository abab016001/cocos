import { _decorator, Component, Node, Collider2D, Vec2, UITransform, Vec3, Prefab, instantiate, randomRange, TypeScript } from 'cc';
import { EventHandler } from '../Core/EventHandler';
import { GameEvent } from '../Core/GameEvent';
import { GameLayer } from '../Core/GameLayer';
import { GameState } from '../Core/GameState';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

const LAYER_SENSOR_MAP: Record<number, boolean> = {
    [GameLayer.Enemy]: true,
    [GameLayer.Bullet]: true,
    [GameLayer.Player]: false,
    [GameLayer.Obstacle]: false,
    [GameLayer.Default]: false,
};

@ccclass('GameManager')
export class GameManager extends Component {

    @property(Node)
    topWallNode: Node = null;

    @property(Node)
    enemyParentNode: Node = null;

    @property(Node)
    bulletParentNode: Node = null;
    
    @property(Prefab)
    enemyPrefab: Prefab = null;

    @property(Node) player: Node = null;

    @property({ type: Vec2 })
    intervalEnemy: Vec2 = new Vec2(3, 5);

    @property
    roundTime: number = 10;

    private _currentState: GameState = GameState.MENU;
    private eventHandler: EventHandler = new EventHandler(this, EventManager.eventTarget);

    private _hp: number = 0;
    private _score: number = 0;
    private _timeLeft: number = 0;
    private _spawnEnemyOffset: Vec2 = new Vec2(0, 0);

    onLoad() {
        const topWallTrans = this.topWallNode.getComponent(UITransform);
        this._spawnEnemyOffset.x = topWallTrans.width / 2;
        this._spawnEnemyOffset.y = this.topWallNode.position.y - 10;
    }

    start() {
        EventManager.GameManager.setState(GameState.MENU);
    }

    onEnable() {
        this.eventHandler
            .on(GameEvent.GAME_STATE, this.setState, this.node)
            .on(GameEvent.ATTACK_EVENT, this.onAttack, this.node)
            .on(GameEvent.TAKE_DAMAGE_EVENT, this.onTakeDamage, this.node);
    }

    onDisable() {
        this.eventHandler.off();
    }

    setState(state: GameState) {
        console.log(this.name, "setState", state);
        this._currentState = state;

        /** 開啟場景 */
        EventManager.UIController.setUIActive(this._currentState);

        /** 啟動場景功能 */
        switch (state) {
            case GameState.MENU:
                this.backToMenu();
                break;
            case GameState.PLAYING:
                this.startGame();
                break;
            case GameState.GAMEOVER:
                this.gameOver();
                break;
        }

        this.player.active = (state === GameState.PLAYING);
    }

    private startGame() {
        console.log("startGame"); // 開啟玩家控制、生成敵人...
        /** 預設參數 */
        EventManager.GameUI.setHp(this._hp);
        EventManager.GameUI.setScore(this._score);
        EventManager.GameUI.setTime(this._timeLeft);
        /** 開啟生成敵人 */
        this.setSchedule(0, () => {
            this.spawnEnemy();
            return randomRange(this.intervalEnemy.x, this.intervalEnemy.y);
        });
        /** 開啟倒數計時 */
        this.setSchedule(1, () => {
            this._timeLeft--;
            EventManager.GameUI.setTime(this._timeLeft);
            if (this._timeLeft <= 0) {
                EventManager.GameManager.setState(GameState.GAMEOVER);
            }
            return 1;
        });
    }

    private gameOver() {
        console.log("gameOver"); // 停止玩家控制、顯示結算畫面...

        /** 關掉所有計時器 */
        this.unscheduleAllCallbacks();
        /** 移除所有敵人 */
        this.enemyParentNode.removeAllChildren();
        /** 移除所有子彈 */
        this.bulletParentNode.removeAllChildren();
        /** 傳送得分 */
        EventManager.GameOverUI.setScore(this._score);
    }

    private backToMenu() {
        console.log("backToMenu.roundTime", this.roundTime); // 重設分數、重新載入場景等

        /** 遊戲時間倒數-重置 */
        this._timeLeft = this.roundTime;
        /** 分數-重置 */
        this._score = 0;
        /** 血量-重置 */
        this._hp = 0;
    }

    private setSchedule(second: number, fn: Function) {
        if (second < 0.01) second = 0.01;

        this.scheduleOnce(() => {
            if (this._currentState === GameState.PLAYING) {
                const nextSecond = fn?.() ?? 1;
                this.setSchedule(nextSecond, fn);
            }
        }, second);
    }

    private spawnEnemy() {
        const dir = Math.random() < 0.5 ? -1 : 1;
        const x = Math.random() * this._spawnEnemyOffset.x * dir;
        const pos = new Vec3(x, this._spawnEnemyOffset.y, 0);

        const enemy = instantiate(this.enemyPrefab);
        enemy.setParent(this.enemyParentNode || this.node.parent);
        enemy.setPosition(pos);
    }

    static setUpNodeContactMatrix(node: Node, layer: GameLayer) {
        node.layer = layer;

        // sensor = 2.x 的 isTrigger
        const sensorFlag = LAYER_SENSOR_MAP[layer] ?? false;
        const collider = node.getComponent(Collider2D);
        if (collider) collider.sensor = sensorFlag;
    }

    onAttack() {
        console.log("[attack]!");
        this._score += 1;
        EventManager.GameUI.setScore(this._score);
    }

    onTakeDamage() {
        console.log("[takeDamage]!");
        this._hp -= 1;
        EventManager.GameUI.setHp(this._hp);
    }
}