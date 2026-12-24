import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

// Cada rota vira um chunk próprio, enxugando o JS do carregamento inicial.
const Home = lazy(() => import("./pages/Home"));
const Journey = lazy(() => import("./pages/Journey"));
const Work = lazy(() => import("./pages/Work"));
const Infinider = lazy(() => import("./pages/Work/Infinider"));
const Chavetta = lazy(() => import("./pages/Work/Chavetta"));
const TeamManager = lazy(() => import("./pages/Work/TeamManager"));
const Kesia = lazy(() => import("./pages/Work/Kesia"));
const CaseStudy = lazy(() => import("./pages/Work/CaseStudy"));
const Contact = lazy(() => import("./pages/Contact"));

// Cases renderizados pela página genérica (dados em src/data/works.ts).
const caseStudyIds = [
  "mini-link",
  "react-step-flow",
  "ubuntu-clip-history",
  "daily-healthy-goals",
  "pack-flow",
];

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/infinider" element={<Infinider />} />
        <Route path="/work/chavetta" element={<Chavetta />} />
        <Route path="/work/team-manager" element={<TeamManager />} />
        <Route path="/work/kesia" element={<Kesia />} />
        {caseStudyIds.map((id) => (
          <Route
            key={id}
            path={`/work/${id}`}
            element={<CaseStudy workId={id} />}
          />
        ))}
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
