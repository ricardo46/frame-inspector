import { useEffect } from "react";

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

  return <h1>Frame Inspector</h1>;
}

export default App;
