import { StrictMode, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import Home, { LABS } from "./home/Home.jsx";
import { LAB_PAGES } from "./labs/index.js";

/* The whole site is one React app. Addresses use the part after # (#/loops-lab/while-loops/w3),
   so the built dist/ folder works on any static host or LMS without server set-up. */

const SITE_TITLE = "ICTPRG302 Python Labs";
const SITE_ICON = document.querySelector('link[rel="icon"]')?.getAttribute("href");

// The browser tab's title and icon for the page on screen
function usePageInfo(title, icon) {
  useEffect(() => {
    document.title = title;
    const link = document.querySelector('link[rel="icon"]');
    if (link && icon) link.setAttribute("href", icon);
  }, [title, icon]);
}

// Opening a different page starts at the top (moving around inside a lab handles its own scrolling)
function ScrollToTop() {
  const { pathname } = useLocation();
  const page = pathname.split("/")[1] || "";
  useEffect(() => { window.scrollTo({ top: 0 }); }, [page]);
  return null;
}

function HomeRoute() {
  usePageInfo(SITE_TITLE, SITE_ICON);
  return <Home />;
}

function LabRoute() {
  const { lab } = useParams();
  const Page = LAB_PAGES[lab];
  const info = LABS.find(l => l.folder === lab);
  usePageInfo(info ? `ICTPRG302 ${info.title}` : SITE_TITLE, info ? info.icon : SITE_ICON);
  if (!Page) return <NotFound />;
  // key: a different lab is a fresh page, not the last lab's state with new content
  return <Suspense fallback={<p className="page-loading">Loading…</p>}><Page key={lab} /></Suspense>;
}

function NotFound() {
  return (
    <main className="not-found">
      <h1>That page isn't here</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="btn primary" to="/">Go to all labs</Link>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Opt in to React Router v7's behaviour now, so upgrading later changes nothing */}
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/:lab/:topic?/:view?" element={<LabRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  </StrictMode>
);
