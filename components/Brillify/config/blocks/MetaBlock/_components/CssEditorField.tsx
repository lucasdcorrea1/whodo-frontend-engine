// CssEditorField.tsx
import React from "react";
import Editor from "@monaco-editor/react";

type CssEditorFieldProps = {
  value: string;
  onChange: (val: string) => void;
};

export function CssEditorField({ value, onChange }: CssEditorFieldProps) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 4, overflow: "hidden" }}>
      <Editor
        height="400px"
        defaultLanguage="css"
        theme="vs-dark"
        value={value}
        onChange={(v) => onChange(v || "")}
        options={{
          fontSize: 12,
          minimap: { enabled: false },
          automaticLayout: true,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}  

export function JSONEditorField({ value, onChange }: CssEditorFieldProps) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 4, overflow: "hidden" }}>
      <Editor
        height="400px"
        defaultLanguage="json"
        theme="vs-dark"
        value={value}
        onChange={(v) => onChange(v || "")}
        options={{
          fontSize: 12,
          minimap: { enabled: false },
          automaticLayout: true,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}