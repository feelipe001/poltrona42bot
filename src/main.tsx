import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "swiper/css";
import "./styles.css";

const App = lazy(() => import("./App"));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-night text-white">Poltrona 42</div>}>
      <App />
    </Suspense>
  </React.StrictMode>
);
