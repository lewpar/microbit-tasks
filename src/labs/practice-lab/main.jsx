import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LabPage from "../../LabPage.jsx";
import { addPsKeywords } from "../../lib/highlight.js";
import * as content from "./content.js";
import kinds from "./custom.jsx";
import "../../styles.css";

// This lab's one-off activities (custom.jsx) sit alongside the shared activity kinds
const lab = { ...content, kinds };
addPsKeywords(lab.meta.psKeywords);
createRoot(document.getElementById("root")).render(<StrictMode><LabPage lab={lab} /></StrictMode>);
