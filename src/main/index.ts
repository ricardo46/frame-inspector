figma.showUI(__html__, { width: 400, height: 300 });

figma.ui.onmessage = (msg) => {
  if (msg.type === "PING") {
    figma.ui.postMessage({ type: "PONG" });
  }
};
