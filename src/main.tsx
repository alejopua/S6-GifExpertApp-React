import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { GifsApp } from "./GifsApp";
// import { CounterApp } from "./counter/components/CounterApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GifsApp />
    {/* <CounterApp /> */}
  </StrictMode>
);
