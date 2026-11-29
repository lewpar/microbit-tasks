// The Selection Lab page: its content in the shared lab frame. Loaded when the lab is first opened.
import LabPage from "../../LabPage.jsx";
import { addPsKeywords } from "../../lib/highlight.js";
import * as content from "./content.js";
import kinds from "./custom.jsx";
import "../../styles.css";

// This lab's one-off activities (custom.jsx) sit alongside the shared activity kinds
const lab = { ...content, kinds };
addPsKeywords(lab.meta.psKeywords);

export default function Lab() {
  return <LabPage lab={lab} />;
}
