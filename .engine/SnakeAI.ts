import {BaseGame, GameMode} from "@engine/engine/core/BaseGame";
import {IRenderPass} from "@engine/engine/renderer/RenderContext";
import {GeometryPass} from "@engine/engine/renderer/passes/GeometryPass";
import {ParticlePass} from "@engine/engine/renderer/passes/ParticlePass";
import {BaseGameSetup} from "@engine/engine/api/core/BaseGameSetup";
import {EventBus} from "@engine/engine/core/EventBus";
import {DebugEvent} from "@engine/engine/core/events/DebugEvent";
import "@engine/engine/renderer/webgpu/materials/LitShader";
import "@engine/engine/renderer/webgpu/materials/UnlitShader";
import "@engine/engine/renderer/webgpu/materials/SpriteShader";
import "@engine/engine/renderer/webgpu/materials/WireframeShader";
import {ConsoleSettings} from "../assets/scripts/settings/ConsoleSettings";
import * as InputMaps  from "./InputActions";
import * as MacrosMaps from "./MacrosVariables";
import {IProjectData} from "@engine/engine/serialization/TJsonTypes";
import manifest from "../game.tengine";
import {MainScene} from "./MainScene";

export class SnakeAI extends BaseGame
{
    public get projectMode(): GameMode {return GameMode.Mode2D;}
    public get renderPasses(): IRenderPass[]
    {
        return [
            new GeometryPass(),
            new ParticlePass(),
        ];
    }

    protected override get projectManifest(): IProjectData {return manifest as IProjectData;}
    protected override get assetBaseUrl(): string
    {
        const base = new URL(".", document.baseURI).href;
        return base.endsWith("/") ? base.slice(0, -1) : base;
    }

    protected async registerScenes(): Promise<void>
    {
        this.registerScene("MainScene", new MainScene(this));
    }

    protected override async onInitialize(): Promise<void>
    {
        document.title = "SnakeAI";
        BaseGameSetup.addConsole(new ConsoleSettings());
        BaseGameSetup.registerInputMaps(...Object.values(InputMaps));
        BaseGameSetup.registerMacrosMaps(...Object.values(MacrosMaps));

        const isEditor = window.self !== window.top;
        if(isEditor)
        {
            EventBus.on(DebugEvent, e =>
                window.parent.postMessage({type: "debug-log", message: e.message, level: e.level, category: e.category}, "*"),
                true
            );
        }
    }

    protected async onGameStart(): Promise<void>
    {
        await this.changeScene("MainScene");
    }
}