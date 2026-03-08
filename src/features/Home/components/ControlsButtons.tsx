import { Button } from "@/components/ui/button";
interface ControlsButtonsProps {
  runCode: () => void;
  clearConsole: () => void;
}

export default function ControlsButtons({
  runCode,
  clearConsole,
}: ControlsButtonsProps) {
  return (
    <div className="flex flex-col gap-3 mb-4">
      <div className="flex items-center gap-2">
        <Button
          onClick={runCode}
          variant="default"
          className="bg-primary text-primary-foreground hover:bg-primary/80"
        >
          Run
        </Button>
        <span className="text-muted-foreground text-sm">
          Execute the code in the editor
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={clearConsole}
          variant="destructive"
          className="bg-destructive text-destructive-foreground hover:bg-destructive/80"
        >
          Clear
        </Button>
        <span className="text-muted-foreground text-sm">
          Clear the console output
        </span>
      </div>
    </div>
  );
}
