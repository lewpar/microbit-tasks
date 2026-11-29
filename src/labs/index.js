import { lazy } from "react";

/* Every lab page, by the folder name in its address (#/loops-lab/while-loops/w3).
   Each lab is its own chunk, loaded the first time it's opened, so the home page stays small. */
export const LAB_PAGES = {
  "practice-lab": lazy(() => import("./practice-lab/lab.jsx")),
  "selection-lab": lazy(() => import("./selection-lab/lab.jsx")),
  "loops-lab": lazy(() => import("./loops-lab/lab.jsx")),
  "datatypes-strings-lab": lazy(() => import("./datatypes-strings-lab/lab.jsx")),
  "lists-lab": lazy(() => import("./lists-lab/lab.jsx")),
  "file-lab": lazy(() => import("./file-lab/lab.jsx")),
  "plan-code-lab": lazy(() => import("./plan-code-lab/lab.jsx")),
  "practice-assessment": lazy(() => import("./practice-assessment/lab.jsx")),
  "practice-assessment-2": lazy(() => import("./practice-assessment-2/lab.jsx"))
};
