import {Component, component, field, Input, Debug} from "@engine";

@component("ConsoleComponent", "Console Component")
export class ConsoleComponent extends Component
{
    @field({type: "string", default: "toggle_console", label: "Action"})
    public action: string = "toggle_console";

    public override update(): void
    {
        if(Input.isActionDown(this.action))
        {
            Debug.toggleConsole();
        }
    }
}
