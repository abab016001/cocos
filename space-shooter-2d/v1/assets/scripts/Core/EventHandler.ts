import { _decorator, Component, Node, EventTarget } from 'cc';
const { ccclass, property } = _decorator;

type EventCallback = (...args: any[]) => void;

@ccclass('EventHandler')
export class EventHandler {

    static EventItem = class {
        private _eventTarget: EventTarget | null;
        private _component: Component | null;
        private _obj: Node | null;
        private _event: string = '';
        private _fn: EventCallback | null = null;

        constructor({ obj, event, fn }: { obj: Node; event: string; fn: EventCallback }) {
            this._obj = obj;
            this._event = event;
            this._fn = fn;
        }

        public same(item: InstanceType<typeof EventHandler.EventItem>): boolean;
        public same(params: { obj: Node; event: string; fn: EventCallback }): boolean;
        public same(arg: any): boolean {
            if (arg instanceof EventHandler.EventItem) {
                return this._obj === arg.obj && this._event === arg.event && this._fn === arg.fn;
            } else {
                return this._obj === arg.obj && this._event === arg.event && this._fn === arg.fn;
            }
        }

        public on() {
            !this.isEmpty && this.target.on(this._event, this._fn, this._component);
        }

        public off() {
            !this.isEmpty && this.target.off(this._event, this._fn, this._component);
        }

        set eventTarget(eventTarget: EventTarget) {
            this._eventTarget = eventTarget;
        }

        set component(component: Component) {
            this._component = component;
        }

        get obj(): Node {
            return this._obj;
        }

        get event(): string {
            return this._event;
        }

        get fn(): EventCallback {
            return this._fn;
        }

        get isEmpty(): boolean {
            return [this._component, this._obj, this._event, this._fn].some(item => item == null);
        }

        get target(): EventTarget | Node {
            return this._eventTarget ?? this._obj;
        }

        get toString(): string {
            return `_component: ${this._component.name} \n _obj: ${this._obj.name} \n _event: ${this._event} \n _fn: ${this._fn} \n`;
        }
    }

    private _eventTarget: EventTarget | null = null;
    private _component: Component | null = null;
    private _list: Array<InstanceType<typeof EventHandler.EventItem>> = [];
    private _isExist(item: InstanceType<typeof EventHandler.EventItem>) {
        return this._list.some(_i => _i.same(item));
    }

    constructor(component: Component, eventTarget) {
        this._component = component;
        this._eventTarget = eventTarget;
    }

    /**
     * 設定事件並綁定
     */
    public on(event: string, fn: EventCallback, obj: Node): EventHandler {
        const item = new EventHandler.EventItem({ obj, event, fn });
        item.component = this._component;
        item.eventTarget = this._eventTarget;

        this.add(item);
        return this;
    }

    public onClick(fn: EventCallback, obj: Node): EventHandler {
        const item = new EventHandler.EventItem({ obj, event: 'click', fn });
        item.component = this._component;

        this.add(item);
        return this;
    }

    public off() {
        this._list.forEach(item => item.off());
        this._list = [];
    }

    private add(item: InstanceType<typeof EventHandler.EventItem>) {
        if (!item.isEmpty && !this._isExist(item)) {
            item.on();
            this._list.push(item);
        }
    }
}

