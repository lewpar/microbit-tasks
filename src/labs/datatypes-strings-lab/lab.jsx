// The Data Types & Strings Lab page: its content in the shared lab frame. Loaded when the lab is first opened.
import LabPage from "../../LabPage.jsx";
import { addPsKeywords } from "../../lib/highlight.js";
import * as lab from "./content.js";
import "../../styles.css";

addPsKeywords(lab.meta.psKeywords);

export default function Lab() {
  return <LabPage lab={lab} />;
}
