import {
  Routes,
  Route
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Detail from "./pages/Detail";
import Reader from "./pages/Reader";
import Shelf from "./pages/Shelf";
import Collections from "./pages/Collections";
import About from "./pages/About";

export default function App() {
  return (
    <div className="app-shell">

      <Header />

      <main>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/browse"
            element={<Browse />}
          />

          <Route
            path="/book/:id"
            element={<Detail />}
          />

          <Route
            path="/read/:id"
            element={<Reader />}
          />

          <Route
            path="/shelf"
            element={<Shelf />}
          />

          <Route
            path="/collections"
            element={<Collections />}
          />

          <Route
            path="/about"
            element={<About />}
          />

        </Routes>
      </main>

      <Footer />

    </div>
  );
}
