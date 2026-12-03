import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";

const LinkaPage = lazy(() => import("./pages/LinkaPage").then((m) => ({ default: m.LinkaPage })));
const BakesFriendPage = lazy(() =>
  import("./pages/BakesFriendPage").then((m) => ({ default: m.BakesFriendPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="linka" element={<LinkaPage />} />
            <Route path="bakesfriend" element={<BakesFriendPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
