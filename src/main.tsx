import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "./components/layout/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { IndustriesPage } from "./pages/IndustriesPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { CaseStudyDetailPage } from "./pages/CaseStudyDetailPage";
import { InsightsPage } from "./pages/InsightsPage";
import { InsightArticlePage } from "./pages/InsightArticlePage";
import { WhoWeArePage } from "./pages/WhoWeArePage";
import { CareersPage } from "./pages/CareersPage";
import { DemoPage } from "./pages/DemoPage";
import { PartnershipsPage } from "./pages/PartnershipsPage";
import { PartnerPage } from "./pages/PartnerPage";

import "./styles/tokens.css";
import "./styles/enquo.css";
import "./styles/wow.css";
import "./styles/pages.css";
import "./styles/client-pass.css";
import "./styles/wave2.css";
import "./styles/theme-light.css";
import "./styles/motion.css";
import "./styles/wireframe.css";

// `basename` makes BrowserRouter aware of the GitHub Pages sub-path.
// Vite injects BASE_URL ("/enquo/" in prod, "/" in dev) at build time.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

/* One route table, mounted three times: at "/" (designed site, English),
   under "/es" (same pages in Spanish — copy resolved through useLang) and
   under "/wireframe" (same pages, design stripped by wireframe.css). One
   source of routes guarantees all three stay in sync. */
const pageRoutes = (
  <>
    <Route index element={<HomePage />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="services/:slug" element={<ServiceDetailPage />} />
    <Route path="industries" element={<IndustriesPage />} />
    <Route path="case-studies" element={<CaseStudiesPage />} />
    <Route path="case-studies/:slug" element={<CaseStudyDetailPage />} />
    <Route path="insights" element={<InsightsPage />} />
    <Route path="insights/:slug" element={<InsightArticlePage />} />
    <Route path="who-we-are" element={<WhoWeArePage />} />
    <Route path="careers" element={<CareersPage />} />
    <Route path="demo" element={<DemoPage />} />
    <Route path="partnerships" element={<PartnershipsPage />} />
    <Route path="partnerships/:slug" element={<PartnerPage />} />
    {/* Catch-all → home */}
    <Route path="*" element={<HomePage />} />
  </>
);


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={basename || "/"}>
      <ScrollToTop />
      <Routes>
        <Route path="/wireframe" element={<Layout />}>
          {pageRoutes}
        </Route>
        <Route path="/es" element={<Layout />}>
          {pageRoutes}
        </Route>
        <Route path="/" element={<Layout />}>
          {pageRoutes}
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
