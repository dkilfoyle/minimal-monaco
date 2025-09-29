// MylangEditorComponent.tsx
import React, { useCallback } from "react";
import { MonacoEditorReactComp } from "@typefox/monaco-editor-react";
import type { MonacoVscodeApiWrapper } from "monaco-languageclient/vscodeApiWrapper";
import type { TextContents } from "monaco-languageclient/editorApp";
import type { LanguageClientsManager } from "monaco-languageclient/lcwrapper";
import { yourlangClientConfig } from "./yourlang-client-config";
import { vscodeApiConfig } from "../../monaco/vscodeApiConfig";

interface MylangEditorProps {
  initialValue?: string;
  onValueChange?: (value: string) => void;
}

export const YourlangEditorComponent: React.FC<MylangEditorProps> = ({ initialValue = "person Dean\nHello Amanda", onValueChange }) => {
  const handleTextChanged = useCallback(
    (textChanges: TextContents) => {
      const { modified } = textChanges;
      if (modified && onValueChange) {
        onValueChange(modified);
      }
    },
    [onValueChange]
  );

  const handleVscodeApiInitDone = useCallback((apiWrapper: MonacoVscodeApiWrapper) => {
    console.log("VS Code API initialized", apiWrapper);
  }, []);

  const handleLanguageClientsStartDone = useCallback((lcsManager: LanguageClientsManager | undefined) => {
    console.log("lcs start done", lcsManager);
  }, []);

  const handleError = useCallback((error: Error) => {
    console.error("Monaco editor error:", error);
  }, []);

  return (
    <div style={{ height: "400px", border: "1px solid #ccc" }}>
      <MonacoEditorReactComp
        vscodeApiConfig={vscodeApiConfig}
        editorAppConfig={yourlangClientConfig.editorAppConfig}
        languageClientConfig={yourlangClientConfig.languageClientConfig}
        style={{ height: "100%" }}
        onVscodeApiInitDone={handleVscodeApiInitDone}
        onLanguageClientsStartDone={handleLanguageClientsStartDone}
        onTextChanged={handleTextChanged}
        onError={handleError}
      />
    </div>
  );
};
