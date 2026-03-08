import { useEffect, useRef } from "react";
import * as monaco from "monaco-editor";

interface EditorProps {
  setCode: (code: string) => void;
}

export default function Editor({ setCode }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const monacoInstanceRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(
    null,
  );
  useEffect(() => {
    if (editorRef.current) {
      monacoInstanceRef.current = monaco.editor.create(editorRef.current, {
        value: `// Welcome to the Mini Code Editor!\n\n/*\nconst test =1\nconst test2= 6\nconst test3= test + test2\nconsole.log("this is first test" + test3)\n\nconst x =1\nconst y= 6\nconst z = x + y * 2\nconsole.log("this is second test" + z)\n*/`,
        language: "javascript",
        theme: "vs-dark",
        automaticLayout: true,
        minimap: { enabled: false },
        wordWrap: "on",
        contextmenu: false,
      });

      const model = monacoInstanceRef.current.getModel();
      const disposable = model?.onDidChangeContent(() => {
        setCode(monacoInstanceRef.current?.getValue() || "");
      });

      return () => {
        disposable?.dispose();
        monacoInstanceRef.current?.dispose();
      };
    }
  }, [setCode]);

  return <div ref={editorRef} className="h-full w-full" />;
}
