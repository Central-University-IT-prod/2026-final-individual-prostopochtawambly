import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "./pages/HomePage.tsx";
import { StartPage } from "./pages/StartPage.tsx";
import { GamePage } from "./pages/GamePage.tsx";
import { DatasetSelectPage } from "./pages/DatasetSelectPage.tsx";
import { FinalPage } from "./pages/FinalPage.tsx";
import { ResultsPage } from "./pages/ResultsPage.tsx";
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/start" element={<StartPage />} />
      <Route path="*" element={<Navigate to="/" />} />
      <Route path="/game" element={<GamePage />} />
      <Route path="/select-dataset" element={<DatasetSelectPage />} />
      <Route path="/final" element={<FinalPage />} />
      <Route path="/results" element={<ResultsPage />} />
    </Routes>
  );
}
