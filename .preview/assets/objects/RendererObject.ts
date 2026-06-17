import {GameObject, Macros, UI, Colour, Screen, Input, Sky, Assets, AssetType} from "@engine";
import {GridObject} from "./GridObject";
import {SnakeObject} from "./SnakeObject";
import {CellType} from "../scripts/CellType";
import {ConsoleComponent} from "../scripts/components/ConsoleComponent";

export class RendererObject extends GameObject
{
    private _grid: GridObject | null = null;
    private _snake: SnakeObject | null = null;

    public constructor()
    {
        super("RendererObject");
    }

    protected override onCreate(): void
    {
        this.getOrAddComponent(ConsoleComponent);
        
        this._grid = this.scene.findObjectOfType(GridObject);
        this._snake = this.scene.findObjectOfType(SnakeObject);
        Sky.colour = Colour.black;
    }

    protected override onUpdate(): void
    {
        if(!this._grid || !this._snake) {return;}

        const sw = Screen.width;
        const sh = Screen.height;
        const gridPixels = Math.min(sw, sh) * 0.9;
        const cellSize = gridPixels / Macros.GRID_SIZE;
        const offsetX = (sw - gridPixels) / 2;
        const offsetY = (sh - gridPixels) / 2;

        for(let y = 0; y < Macros.GRID_SIZE; y++)
        {
            for(let x = 0; x < Macros.GRID_SIZE; x++)
            {
                const px = offsetX + x * cellSize;
                const py = offsetY + y * cellSize;
                UI.drawRect(px, py, cellSize - 1, cellSize - 1, this.getCellColour(this._grid.getCell(x, y), x, y));
            }
        }

        const font = Assets.get(AssetType.FONT, "fnt_alagard");
        UI.drawText(`SCORE: ${this._snake.score}`, offsetX, offsetY - 48, 36, Colour.white, font?.atlas);

        if(!this._snake.alive)
        {
            UI.drawText("GAME OVER", sw / 2 - 80, sh / 2 - 20, 32, Colour.fromHex("#ff4444"), font?.atlas);
            UI.drawText("Press R to restart", sw / 2 - 75, sh / 2 + 20, 18, Colour.fromHex("#00aa55"), font?.atlas);

            if(Input.isActionPressed("restart"))
            {
                this.scene.game.sceneManager.restartActiveScene();
            }
        }
    }

    private getCellColour(cell: CellType, x: number, y: number): Colour
    {
        switch(cell)
        {
            case CellType.Snake:
                if(this.isHead(x, y)) {return Colour.fromHex("#00ff88");}
                if(this.isTail(x, y)) {return Colour.fromHex("#005522");}
                return Colour.fromHex("#00aa55");
            case CellType.Food:  return Colour.fromHex("#ff4444");
            case CellType.Empty: return Colour.fromHex("#111111");
            default:             return Colour.black;
        }
    }

    private isHead(x: number, y: number): boolean
    {
        return this._snake.head.x === x && this._snake.head.y === y;
    }

    private isTail(x: number, y: number): boolean
    {
        return this._snake.tail.x === x && this._snake.tail.y === y;
    }
}
