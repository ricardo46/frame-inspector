import { useEffect } from "react";
import { NodeDetails } from "./features/components/NodeDetails/NodeDetails";

function App() {
  useEffect(() => {
    window.parent.postMessage({ pluginMessage: { type: "PING" } }, "*");

    window.onmessage = (event) => {
      const message = event.data.pluginMessage;
      if (message?.type === "PONG") {
        console.log("Connection OK");
      }
    };
  }, []);

  return <NodeDetails/>;
}

export default App;
