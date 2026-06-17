import {Debug, EventBus, SceneUnloadedEvent} from "@engine";
import {GridObject} from "../objects/GridObject";
import {FoodObject} from "../objects/FoodObject";
import {SnakeObject} from "../objects/SnakeObject";
import {RendererObject} from "../objects/RendererObject";

export class G
{
    private static _grid: GridObject | null = null;
    private static _food: FoodObject | null = null;
    private static _snake: SnakeObject | null = null;
    private static _renderer: RendererObject | null = null;
    
    private constructor() {}

    public static get grid(): GridObject         {return this.require(G._grid, "GridObject");}
    public static get food(): FoodObject         {return this.require(G._food, "FoodObject");}
    public static get snake(): SnakeObject       {return this.require(G._snake, "SnakeObject");}
    public static get renderer(): RendererObject {return this.require(G._renderer, "RendererObject");}

    public static registerGrid(v: GridObject)         {G._grid = v;}
    public static registerFood(v: FoodObject)         {G._food = v;}
    public static registerSnake(v: SnakeObject)       {G._snake = v;}
    public static registerRenderer(v: RendererObject) {G._renderer = v;}

    static {EventBus.on(SceneUnloadedEvent, () => G.reset(), true);}

    private static reset(): void
    {
        this._grid = null;
        this._food = null;
        this._snake = null;
        this._renderer = null;
    }

    private static require<T>(value: T | null, name: string): T
    {
        if(value === null) {Debug.error(`G: "${name}" accessed before registration`);}
        return value;
    }
}
