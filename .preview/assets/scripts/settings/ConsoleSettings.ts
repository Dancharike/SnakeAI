import {DebugConsole, UIWindowButtons, Anchor, Colour, Screen} from "@engine";

export class ConsoleSettings extends DebugConsole
{
    public constructor()
    {
        super(Anchor.BottomLeft, Screen.logicalWidth, Screen.logicalHeight / 3, UIWindowButtons.None);
        this.visible = false;
        this.fillWidth = true;
        this.relHeight = 1/3;
        this.isDraggable = false;
        this.isResizable = false;

        this.bgColour = new Colour(0.08, 0.08, 0.10, 0.97);
        this.headerColour = new Colour(0.10, 0.10, 0.13, 1.0);
        this.borderColour = new Colour(0.22, 0.22, 0.28, 1.0);
        this.titleColour = new Colour(0.55, 0.75, 1.0, 1.0);

        this.btnBorderColour = Colour.transparent;
        this.minimizeBtnBgColour = Colour.transparent;
        this.minimizeBtnHoverColour = new Colour(1, 1, 1, 0.08);
        this.minimizeBtnTextColour = new Colour(0.6, 0.6, 0.65, 1);
        this.maximizeBtnBgColour = Colour.transparent;
        this.maximizeBtnHoverColour = new Colour(1, 1, 1, 0.08);
        this.maximizeBtnTextColour = new Colour(0.6, 0.6, 0.65, 1);
        this.closeBtnBgColour = Colour.transparent;
        this.closeBtnHoverColour = new Colour(0.8, 0.1, 0.1, 0.4);
        this.closeBtnTextColour = new Colour(0.6, 0.6, 0.65, 1);

        this.inputFieldBgColour = new Colour(0.05, 0.05, 0.07, 1.0);
        this.historyPanelColour = Colour.transparent;
        this.suggestPanelColour = new Colour(0.10, 0.10, 0.14, 1.0);

        this.inputTextColour = new Colour(0.55, 0.75, 1.0, 1.0);

        this.welcomeColour = new Colour(0.5, 0.5, 0.55, 1.0);
        this.highlightColour = new Colour(0.55, 0.75, 1.0, 1.0);
        this.historyColour = new Colour(0.85, 0.85, 0.90, 1.0);
        this.suggestionColour = new Colour(0.45, 0.45, 0.50, 1.0);
        this.suggestionHover = new Colour(0.55, 0.75, 1.0, 1.0);
        this.commandGroupColour = new Colour(0.55, 0.75, 1.0, 1.0);
        this.commandDescColour = new Colour(0.4, 0.4, 0.45, 1.0);

        this.scrollTrackColour = new Colour(0.07, 0.07, 0.09, 1.0);
        this.scrollThumbColour = new Colour(0.25, 0.25, 0.35, 1.0);

        this.onClose(() => this.hide());
        this.printWelcome();
    }
}
