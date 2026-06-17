import {GameObject, Macros, Time} from "@engine";
import {GridObject} from "./GridObject";
import {Pathfinder} from "../scripts/Pathfinder";
import {IGridPos} from "../scripts/IGridPos";
import {FoodObject} from "./FoodObject";
import {CellType} from "../scripts/CellType";

export class SnakeObject extends GameObject
{
    private _grid: GridObject | null = null;
    private _food: FoodObject | null = null;
    private _body: IGridPos[] = [];
    private _tickInterval: number = 0.15;
    private _tickAccumulator: number = 0;
    private _alive: boolean = true;
    private _score: number = 0;

    public constructor()
    {
        super("SnakeObject");
    }

    public get score(): number  {return this._score;}
    public get alive(): boolean {return this._alive;}
    public get head(): IGridPos {return this._body[0];}
    public get tail(): IGridPos {return this._body[this._body.length - 1];}

    protected override onCreate(): void
    {
        this._grid = this.scene.findObjectOfType(GridObject);
        this._food = this.scene.findObjectOfType(FoodObject);
        
        const cx = Math.floor(Macros.GRID_SIZE / 2);
        const cy = Math.floor(Macros.GRID_SIZE / 2);

        this._body = [
            {x: cx,     y: cy},
            {x: cx - 1, y: cy},
            {x: cx - 2, y: cy},
        ];

        for(const seg of this._body) {this._grid.setCell(seg.x, seg.y, CellType.Snake);}
    }

    protected override onUpdate(): void
    {
        if(!this._alive) {return;}

        this._tickAccumulator += Time.delta;
        if(this._tickAccumulator < this._tickInterval) {return;}
        this._tickAccumulator = 0;

        this.tick();
    }

    private tick(): void
    {
        const food = this._grid.findFood();
        if(!food) {return;}

        const nextToFood = Pathfinder.findNextStep(this._grid, this.head, food);

        if(nextToFood && this.isSafeMove(nextToFood))
        {
            this.move(nextToFood);
            return;
        }

        const nextToTail = Pathfinder.findNextStep(this._grid, this.head, this.tail);
        if(nextToTail)
        {
            this.move(nextToTail);
            return;
        }

        this.moveFallback();
    }

    private isSafeMove(next: IGridPos): boolean
    {
        const ateFood = this._grid.getCell(next.x, next.y) === CellType.Food;

        this._grid.setCell(next.x, next.y, CellType.Snake);

        let tail: IGridPos | null = null;
        if(!ateFood)
        {
            tail = this._body[this._body.length - 1];
            this._grid.setCell(tail.x, tail.y, CellType.Empty);
        }

        const space = Pathfinder.floodFill(this._grid, next);

        this._grid.setCell(next.x, next.y, ateFood ? CellType.Food : CellType.Empty);
        if(tail) {this._grid.setCell(tail.x, tail.y, CellType.Snake);}

        return space > this._body.length;
    }

    private move(next: IGridPos): void
    {
        const ateFood = this._grid.getCell(next.x, next.y) === CellType.Food;

        this._body.unshift(next);

        if(!ateFood)
        {
            const tail = this._body.pop()!;
            this._grid.setCell(tail.x, tail.y, CellType.Empty);
        }

        this._grid.setCell(next.x, next.y, CellType.Snake);

        if(ateFood)
        {
            this._score++;
            this._food.spawn();
        }
    }

    private moveFallback(): void
    {
        const dirs = [{x:0,y:-1},{x:0,y:1},{x:-1,y:0},{x:1,y:0}];
        for(const dir of dirs)
        {
            const nx = this.head.x + dir.x;
            const ny = this.head.y + dir.y;
            if(this._grid.isWalkable(nx, ny))
            {
                this.move({x: nx, y: ny});
                return;
            }
        }

        this._alive = false;
    }
}
