import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";
import App2 from "./App2";
import App3 from "./App3";
import AppTestArray from "./AppTestArray";
import AppTestInsert from "./AppTestInsert";
import AppOtherChanges from "./AppOtherChanges";
import AppUpdateArrs from "./AppUpdateArrs";
import AppImmer from "./AppImmer";

// The remainder of the file brings all the pieces together and injects the final product into index.html in the public folder.
const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    {/* <AppTestArray /> */}
    {/* <App /> */}
    {/* <App2 /> */}
    {/* <App3 /> */}
    {/* <AppTestInsert /> */}
    {/* <AppOtherChanges /> */}
    {/* <AppUpdateArrs /> */}
    <AppImmer />
  </StrictMode>
);