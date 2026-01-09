import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { PokemonPage } from "./03-examples/PokemonPage";
// import { TrafficLightWithHook } from "./02-useEffect/TrafficLightWithHook"; 

import "./index.css";
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksApp } from "./05-useReducer/TaskApp";
import { ScrambleWords } from "./05-useReducer/ScrambleWords";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage />  */}
    {/* <FocusScreen/> */}
    {/* <TasksApp/> */}
    <ScrambleWords/>
  </StrictMode>
);
