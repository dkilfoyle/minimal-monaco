import mylangWorkerUrl from "../ls/mylang-server?worker&url";
import mylangVscodeConfig from "./mylang-vscode-config.json?raw";
import mylangTmGrammar from "./mylang-tm-grammar.json?raw";
import type { EditorAppConfig } from "monaco-languageclient/editorApp";
import type { LanguageClientConfig } from "monaco-languageclient/lcwrapper";
import * as vscode from "vscode";

const extensionFilesOrContents = new Map<string, string | URL>();
extensionFilesOrContents.set(`/mylang-vscode.json`, mylangVscodeConfig);
extensionFilesOrContents.set(`/mylang-grammar.json`, mylangTmGrammar);

export const mylangVscodeExtension = {
  config: {
    name: "mylang",
    publisher: "dk",
    version: "1.0.0",
    engines: {
      vscode: "*",
    },
    contributes: {
      languages: [
        {
          id: "mylang",
          extensions: [".mylang"],
          aliases: ["mylang", "Mylang"],
          configuration: `./mylang-vscode.json`,
        },
      ],
      grammars: [
        {
          language: "mylang",
          scopeName: "source.mylang",
          path: `./mylang-grammar.json`,
        },
      ],
    },
  },
  filesOrContents: extensionFilesOrContents,
};

// Editor configuration
const editorAppConfig: EditorAppConfig = {
  codeResources: {
    modified: {
      text: "person Dean\nHello Dean",
      uri: "/workspace/example.mylang",
    },
  },
};

// Language client configuration
const languageClientConfig: LanguageClientConfig = {
  languageId: "mylang",
  connection: {
    options: {
      $type: "WorkerDirect",
      worker: new Worker(mylangWorkerUrl, { type: "module", name: "mylang server" }),
    },
  },
  clientOptions: {
    documentSelector: ["mylang"],
    workspaceFolder: {
      index: 0,
      name: "workspace",
      uri: vscode.Uri.file("/workspace"),
    },
  },
};

export const mylangClientConfig = {
  languageClientConfig,
  editorAppConfig,
};
