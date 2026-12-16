import "../src/Components/index.css";

import App from "./Components/App.jsx";
import React from "react";
import ReactDOM from "react-dom/client";

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(
  <React.Fragment>
    <App />
  </React.Fragment>,
);
