import { _decorator, Component, Node, RigidBody2D, Vec2, Collider2D, Contact2DType, IPhysics2DContact } from 'cc';
import { GameLayer } from '../Core/GameLayer';
import { EventManager } from '../Managers/EventManager';
import { GameManager } from '../Managers/GameManager';
const { ccclass, property } = _decorator;

@ccclass('Enemy')
export class Enemy extends Component {

    @property({ type: Number })
    moveSpeed: number = 170;

    private collider: Collider2D = null;
    private rigidbody: RigidBody2D = null;

    onLoad() {
        this.rigidbody = this.getComponent(RigidBody2D);
        this.collider = this.getComponent(Collider2D);
        /** layer init */
        GameManager.setUpNodeContactMatrix(this.node, GameLayer.Enemy);
        /** collider listener */
        this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    start() {
        
    }

    update(deltaTime: number) {
        this.move(deltaTime);
    }

    onDestroy() {
        this.collider.off(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBeginContact(selfCollider: Collider2D, other: Collider2D, contact: IPhysics2DContact) {
        const otherLayer = other.node.layer;
        switch (otherLayer) {
            case GameLayer.Player:
                EventManager.GameManager.takeDamage();
                this.node.destroy();
                break;
            case GameLayer.Bullet:
                this.node.destroy(); // ¥u°µ³Q§ðÀ»
                break;
            case GameLayer.Obstacle:
                if (this.node.position.y < 0) {
                    setTimeout(() => this.node.destroy(), 3 * 1000);
                }
                break;
        }
    }

    move(deltaTime: number) {
        const vec2 = new Vec2(0, -this.moveSpeed * deltaTime);
        this.rigidbody.linearVelocity = vec2; 
    }
}

