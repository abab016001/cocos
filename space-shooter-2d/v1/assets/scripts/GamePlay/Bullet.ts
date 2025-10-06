import { _decorator, Component, Node, Collider2D, Contact2DType, IPhysics2DContact, RigidBody2D, Vec2 } from 'cc';
import { GameLayer } from '../Core/GameLayer';
import { EventManager } from '../Managers/EventManager';
import { GameManager } from '../Managers/GameManager';
const { ccclass, property } = _decorator;

@ccclass('Bullet')
export class Bullet extends Component {

    @property({ type: Number })
    moveSpeed: number = 500;

    private moveDir: Vec2 = new Vec2(0, 1);

    onLoad() { 
        /** collider init */
        const collider = this.getComponent(Collider2D);
        if (collider) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        }

        /** layer init */
        GameManager.setUpNodeContactMatrix(this.node, GameLayer.Bullet);
    }

    start() {

    }

    update(deltaTime: number) {
        this.move(deltaTime);
    }

    onDestroy() {
        console.log("[Bullet]: destroy");
    }

    onBeginContact(selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact) {
        const otherLayer = otherCollider.node.layer;
        if (otherLayer == GameLayer.Enemy) {
            EventManager.GameManager.attack(); // §ðÀ»
        }
        if (otherLayer != GameLayer.Player) {
            this.node.destroy();
        }
    }

    move(deltaTime: number) {
        const deltaPos = this.moveDir.clone().multiplyScalar(this.moveSpeed * deltaTime);
        this.getComponent(RigidBody2D).linearVelocity = deltaPos;
    }
}

