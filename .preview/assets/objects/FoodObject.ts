import {GameObject, Macros, Debug} from "@engine";
import {GridObject} from "./GridObject";
import {IGridPos} from "../scripts/IGridPos";
import {CellType} from "../scripts/CellType";

export class FoodObject extends GameObject
{
    private _grid: GridObject;
    private _pos: IGridPos = {x: 0, y: 0};

    public constructor()
    {
        super("FoodObject");
    }

    protected override onCreate(): void
    {
        this._grid = this.scene.findObjectOfType(GridObject);
        this.spawn();
    }

    public spawn(): void
    {
        if(!this._grid) {return;}

        const empty: IGridPos[] = [];
        for(let y = 0; y < Macros.GRID_SIZE; y++)
        {
            for(let x = 0; x < Macros.GRID_SIZE; x++)
            {
                if(this._grid.getCell(x, y) === CellType.Empty) {empty.push({x, y});}
            }
        }

        if(empty.length === 0) {return;}

        this._pos = empty[Math.floor(Math.random() * empty.length)];
        this._grid.setCell(this._pos.x, this._pos.y, CellType.Food);
        Debug.log(`New food is set at ${this._pos.x},${this._pos.y}`);
    }
}
