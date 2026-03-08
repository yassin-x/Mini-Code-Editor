interface ConsoleOutputProps {
  consoleOutput: string[];
}
export default function ConsoleOutput({ consoleOutput }: ConsoleOutputProps) {
  return (
    <div className="flex-1 bg-card rounded p-3 font-mono text-sm overflow-auto shadow-inner">
      {consoleOutput.length === 0 ? (
        <div className="text-muted-foreground italic">Console is empty</div>
      ) : (
        consoleOutput.map((line, i) => (
          <div key={i} className="text-foreground">
            {line}
          </div>
        ))
      )}
    </div>
  );
}
