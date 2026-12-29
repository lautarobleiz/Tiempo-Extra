import { Routes, Route } from "react-router";
import Home from "./views/Home";
import NotFound from "./views/NotFound";
import League from "./views/League";

export default function App() {
  return (
    <Routes>
      <Route>
        <Route index element={<Home />} />
        <Route path="/league/:leagueId" element={<League />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
