// Auto-generated — do not edit
import {CollisionLayerMap} from "@engine/engine/core/systems/physics/CollisionLayer";

export const Layers = new CollisionLayerMap("Game")
    .addLayer("Default", ["Player", "Static", "Enemy", "Dynamic"])
    .addLayer("Player", ["Default", "Static", "Enemy", "Dynamic"])
    .addLayer("Enemy", ["Default", "Player", "Static", "Dynamic"])
    .addLayer("Static", ["Default", "Player", "Enemy", "Dynamic"])
    .addLayer("Dynamic", ["Default", "Player", "Enemy", "Static", "Dynamic"])
    .addLayer("Trigger", ["Default", "Player", "Enemy", "Dynamic"])
    .build();