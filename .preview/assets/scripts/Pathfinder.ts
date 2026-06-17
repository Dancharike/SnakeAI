import {GridObject} from "../objects/GridObject";
import {IGridPos} from "./IGridPos";

export class Pathfinder
{
    private static readonly DIRECTIONS: IGridPos[] = [
        {x:  0, y: -1},
        {x:  0, y:  1},
        {x: -1, y:  0},
        {x:  1, y:  0},
    ];

    private constructor() {}

    public static findNextStep(grid: GridObject, from: IGridPos, to: IGridPos): IGridPos | null
    {
        if(from.x === to.x && from.y === to.y) {return null;}

        const visited = new Set<string>();
        const queue: IGridPos[][] = [[from]];
        visited.add(`${from.x},${from.y}`);

        while(queue.length > 0)
        {
            const path = queue.shift()!;
            const current = path[path.length - 1];

            for(const dir of this.DIRECTIONS)
            {
                const nx = current.x + dir.x;
                const ny = current.y + dir.y;
                const key = `${nx},${ny}`;

                if(visited.has(key)) {continue;}
                if(!grid.isWalkable(nx, ny) && !(nx === to.x && ny === to.y)) {continue;}

                visited.add(key);
                const newPath = [...path, {x: nx, y: ny}];

                if(nx === to.x && ny === to.y) {return newPath[1];}
                queue.push(newPath);
            }
        }

        return null;
    }

    public static floodFill(grid: GridObject, from: IGridPos): number
    {
        const visited = new Set<string>();
        const queue: IGridPos[] = [from];
        visited.add(`${from.x},${from.y}`);

        while(queue.length > 0)
        {
            const current = queue.shift()!;

            for(const dir of this.DIRECTIONS)
            {
                const nx = current.x + dir.x;
                const ny = current.y + dir.y;
                const key = `${nx},${ny}`;

                if(visited.has(key)) {continue;}
                if(!grid.isWalkable(nx, ny)) {continue;}

                visited.add(key);
                queue.push({x: nx, y: ny});
            }
        }

        return visited.size;
    }
}
