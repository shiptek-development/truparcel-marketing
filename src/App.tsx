import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { Suspense } from "react";
import { ChunkErrorBoundary } from "./components/ChunkErrorBoundary";


function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <ChunkErrorBoundary>
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <AppRoutes />
          </Suspense>
        </ChunkErrorBoundary>
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
