import yourlangWorkerUrl from "../ls/yourlang-server?worker&url";
import yourlangVscodeConfig from "./yourlang-vscode-config.json?raw";
import yourlangTmGrammar from "./yourlang-tm-grammar.json?raw";
import type { EditorAppConfig } from "monaco-languageclient/editorApp";
import type { LanguageClientConfig } from "monaco-languageclient/lcwrapper";
import * as vscode from "vscode";

const extensionFilesOrContents = new Map<string, string | URL>();
extensionFilesOrContents.set(`/yourlang-vscode.json`, yourlangVscodeConfig);
extensionFilesOrContents.set(`/yourlang-grammar.json`, yourlangTmGrammar);

export const yourlangVscodeExtension = {
  config: {
    name: "yourlang",
    publisher: "dk",
    version: "1.0.0",
    engines: {
      vscode: "*",
    },
    contributes: {
      languages: [
        {
          id: "yourlang",
          extensions: [".yourlang"],
          aliases: ["yourlang"],
          configuration: `./yourlang-vscode.json`,
        },
      ],
      grammars: [
        {
          language: "yourlang",
          scopeName: "source.yourlang",
          path: `./yourlang-grammar.json`,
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
      uri: "/workspace/example.yourlang",
    },
  },
};

// Language client configuration
const languageClientConfig: LanguageClientConfig = {
  languageId: "yourlang",
  connection: {
    options: {
      $type: "WorkerDirect",
      worker: new Worker(yourlangWorkerUrl, { type: "module", name: "yourlang server" }),
    },
  },
  clientOptions: {
    documentSelector: ["yourlang"],
    workspaceFolder: {
      index: 0,
      name: "workspace",
      uri: vscode.Uri.file("/workspace"),
    },
  },
};

export const yourlangClientConfig = {
  languageClientConfig,
  editorAppConfig,
};
