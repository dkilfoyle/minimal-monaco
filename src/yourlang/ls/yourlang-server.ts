// Worker implementation (langium-server.ts)
import { DocumentState, EmptyFileSystem } from "langium";
import { startLanguageServer } from "langium/lsp";
import { BrowserMessageReader, BrowserMessageWriter, createConnection } from "vscode-languageserver/browser.js";
import { createYourlangServices } from "./yourlang-module";
import type { Model } from "./generated/ast";

const messageReader = new BrowserMessageReader(self as DedicatedWorkerGlobalScope);
const messageWriter = new BrowserMessageWriter(self as DedicatedWorkerGlobalScope);

const context = {
  connection: createConnection(messageReader, messageWriter),
  ...EmptyFileSystem,
};
const { shared, Yourlang } = createYourlangServices(context);

console.log("Starting Yourlang server");
startLanguageServer(shared);

shared.workspace.DocumentBuilder.onBuildPhase(DocumentState.Validated, (documents) => {
  // perform this for every validated document in this build phase batch
  for (const document of documents) {
    // if (document.diagnostics == undefined) {
    const model = document.parseResult.value as Model;
    console.log(model);
  }
});
