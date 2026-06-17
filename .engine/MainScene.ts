import {GameScene} from "@engine/engine/core/GameScene";
import {SceneLoader} from "@engine/engine/serialization/SceneLoader";
import {GameSceneSetup} from "@engine/engine/api/core/GameSceneSetup";
import {Colour} from "@engine/engine/core/Colour";
import sceneData from "../assets/scenes/MainScene.scene";

export class MainScene extends GameScene
{
    protected async onLoad(): Promise<void>
    {
        GameSceneSetup.registerCamera();
        GameSceneSetup.setCameraPosition(0, 0, 0);
        GameSceneSetup.setSky(new Colour(0.53, 0.81, 0.92));
        GameSceneSetup.setFog(new Colour(0.53, 0.81, 0.92), 0.01);
        GameSceneSetup.setLight(
            new Colour(1, 1, 1), 0.3,
            new Colour(1, 1, 1), [0.5, -1, 0.5], 1.0
        );
        SceneLoader.load(sceneData, this);
    }
}