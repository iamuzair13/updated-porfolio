import { Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home16Page from "@/pages/Home16Page";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout headerStyle={1} footerStyle={1} />}>
        <Route path="/" element={<Home16Page />} />
        <Route path="/index-dark" element={<Home16Page />} />
        <Route path="/index-16" element={<Home16Page />} />
      </Route>
      <Route element={<MainLayout headerStyle={1} footerStyle={1} />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
