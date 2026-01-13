import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ClusterExample from "./components/map-cluster-area";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <MyMap /> */}
      <ClusterExample />
    </>
  );
}

export default App;
