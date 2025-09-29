import "./App.css";
import { MylangEditorComponent } from "./mylang/monaco/MylangEditorComponent";
import { YourlangEditorComponent } from "./yourlang/monaco/YourlangEditorComponent";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "600px", width: "800px" }}>
      <YourlangEditorComponent></YourlangEditorComponent>
      <MylangEditorComponent></MylangEditorComponent>
    </div>
  );
}

export default App;
