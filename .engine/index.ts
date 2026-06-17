import "./ScriptRegistration";
import "./ComponentRegistration";
import {Engine} from "@engine/engine/core/Engine";
import {SnakeAI} from "./SnakeAI";

window.onload = async () =>
{
    const canvas = document.getElementById("viewport") as HTMLCanvasElement;
    const gameArea = document.getElementById("gameArea") as HTMLDivElement;
    if(!canvas || !gameArea) {console.error("Missing canvas or gameArea"); return;}

    const game = new SnakeAI(gameArea);
    const engine = await Engine.create(canvas, gameArea, game);
    await engine.start();
};
