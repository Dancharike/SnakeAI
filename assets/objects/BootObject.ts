import {GameObject} from "@engine";
import {G} from "../scripts/G";
import {GridObject} from "./GridObject";
import {FoodObject} from "./FoodObject";
import {SnakeObject} from "./SnakeObject";
import {RendererObject} from "./RendererObject";

export class BootObject extends GameObject
{
    public constructor()
    {
        super("BootObject");
    }

    protected override onCreate(): void
    {
        const grid = new GridObject();
        const food = new FoodObject();
        const snake = new SnakeObject();
        const renderer = new RendererObject();

        G.registerGrid(grid);
        G.registerFood(food);
        G.registerSnake(snake);
        G.registerRenderer(renderer);

        this.scene.addObject(grid);
        this.scene.addObject(food);
        this.scene.addObject(snake);
        this.scene.addObject(renderer);
    }
}
