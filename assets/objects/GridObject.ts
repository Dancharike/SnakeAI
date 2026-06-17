import {GameObject, Macros} from "@engine";
import {IGridPos} from "../scripts/IGridPos";
import {CellType} from "../scripts/CellType";

export class GridObject extends GameObject
{
    private _grid: CellType[][] = [];
    
    public constructor()
    {
        super("GridObject");
        this.initialiseGrid();
    }

    private initialiseGrid(): void
    {
        for(let y = 0; y < Macros.GRID_SIZE; y++)
        {
            this._grid[y] = [];
            for(let x = 0; x < Macros.GRID_SIZE; x++)
            {
                this._grid[y][x] = CellType.Empty;
            }
        }
    }

    public getCell(x: number, y: number): CellType
    {
        if(!this.inBounds(x, y)) {return CellType.Wall;}
        return this._grid[y][x];
    }

    public setCell(x: number, y: number, type: CellType): void
    {
        if(!this.inBounds(x, y)) {return;}
        this._grid[y][x] = type;
    }

    public inBounds(x: number, y: number): boolean
    {
        return x >= 0 && x < Macros.GRID_SIZE && y >= 0 && y < Macros.GRID_SIZE;
    }

    public isWalkable(x: number, y: number): boolean
    {
        const cell = this.getCell(x, y);
        return cell === CellType.Empty || cell === CellType.Food;
    }

    public findFood(): IGridPos | null
    {
        for(let y = 0; y < Macros.GRID_SIZE; y++)
        {
            for(let x = 0; x < Macros.GRID_SIZE; x++)
            {
                if(this._grid[y][x] === CellType.Food) {return {x, y};}
            }
        }
    }
}
