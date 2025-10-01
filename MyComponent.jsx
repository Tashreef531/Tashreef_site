import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import MyComponent from "./MyComponent";

const root=createRoot(document.getElementById("root"))
root.render( <h1>React is Great! </h1> )
export default function MyComponent() {
  
  return (
    <div>
      <MyComponent />;
      {/* Other components go here */}
    </div>
  );
}
