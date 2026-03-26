import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes";
import Watermark from "./shared/ui/Watermark";
import GlobalControls from "./shared/ui/GlobalControls";
function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <GlobalControls />
      <AppRoutes />
      <Watermark />
    </BrowserRouter>
  );
}

export default App;
