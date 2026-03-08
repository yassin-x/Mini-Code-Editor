import ConsoleOutput from "@/features/Home/components/ConsoleOutput";
import ControlsButtons from "@/features/Home/components/ControlsButtons";
import Editor from "@/features/Home/components/Editor";
import Layout from "@/features/Home/components/Layout";
import { useState } from "react";

export default function Home() {
  const [code, setCode] = useState("");
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const runCode = () => {
    try {
      const output: string[] = [];
      const originalLog = console.log;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      console.log = (...args: any[]) => {
        output.push(args.join(" "));
      };

      new Function(code)();

      console.log = originalLog;
      setConsoleOutput(output);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setConsoleOutput([err.message]);
    }
  };

  const clearConsole = () => setConsoleOutput([]);

  return (
    <Layout>
      <main className="flex h-screen">
        <div className="w-7/10 border-r border-border bg-card">
          <Editor setCode={setCode} />
        </div>

        <div className="w-3/10 flex flex-col bg-popover text-popover-foreground p-4">
          <ControlsButtons runCode={runCode} clearConsole={clearConsole} />
          <ConsoleOutput consoleOutput={consoleOutput} />
        </div>
      </main>
    </Layout>
  );
}
