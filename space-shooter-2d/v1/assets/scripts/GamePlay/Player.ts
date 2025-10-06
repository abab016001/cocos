import { _decorator, Component, Node, input, Input, EventKeyboard, KeyCode, Vec2, Prefab, instantiate, RigidBody2D, Vec3 } from 'cc';
import { GameLayer } from '../Core/GameLayer';
import { GameManager } from '../Managers/GameManager';

const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    /** paramter */
    @property({ type: Number})
    moveSpeed: number = 500;

    /** bullet */
    @property(Prefab)
    bulletPrefab: Prefab = null;
    @property(Node)
    bulletParent: Node = null;

    /** private parameter */
    private _offset: Vec2 = new Vec2(0, 0);
    private _initPos: Vec3 = new Vec3(0, 0);

    onLoad() {

        /** layer init */
        GameManager.setUpNodeContactMatrix(this.node, GameLayer.Player);

        /** init pos */
        this._initPos = this.node.position.clone();
    }

    onEnable() {
        this.node.position = this._initPos.clone();
        /** input listener */
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_PRESSING, this.onKeyPressing, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
    }

    update(deltaTime: number) {
        this.moving(deltaTime);
    }

    onDestroy() {
        // 取消監聽，避免記憶體外洩
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_PRESSING, this.onKeyPressing, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
    }

    onKeyDown(event: EventKeyboard) {
        this.moveEnable(event.keyCode);
        this.shoot(event.keyCode);
    }

    onKeyPressing(event: EventKeyboard) {
        //this.moveEnable(event.keyCode);
    }

    onKeyUp(event: EventKeyboard) {
        this.moveDisable(event.keyCode);
    }

    moving(deltaTime) {
        const deltaPos = this._offset.clone().multiplyScalar(this.moveSpeed * deltaTime);
        this.getComponent(RigidBody2D).linearVelocity = deltaPos;
    }

    moveEnable(keyCode: number) {
        switch (keyCode) {
            case KeyCode.ARROW_UP:
                this._offset.y = 1;
                break;
            case KeyCode.ARROW_DOWN:
                this._offset.y = -1;
                break;
            case KeyCode.ARROW_LEFT:
                this._offset.x = -1;
                break;
            case KeyCode.ARROW_RIGHT:
                this._offset.x = 1;
                break;
        }
    }

    moveDisable(keyCode: number) {
        switch (keyCode) {
            case KeyCode.ARROW_UP:
            case KeyCode.ARROW_DOWN:
                this._offset.y = 0;
                break;
            case KeyCode.ARROW_LEFT:
            case KeyCode.ARROW_RIGHT:
                this._offset.x = 0;
                break;
        }
    }

    shoot(keycode: number) {
        const validate = () => {
            if (!this.bulletPrefab) {
                console.warn("[Player]: WithOut BulletPrefab");
                return false;
            }
            if (!this.bulletParent) {
                console.info("[Player]: WithOut BulletParent");
            }
            return true;
        }
        const run = () => {
            if (!validate) return;
            const bullet = instantiate(this.bulletPrefab);
            bullet.setParent(this.bulletParent || this.node.parent);

            // init pos
            bullet.setPosition(this.node.position.clone());
        };

        switch (keycode) {
            case KeyCode.SPACE:
                run();
                break;
        }
    }
}

