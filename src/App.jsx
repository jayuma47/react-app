import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Popular from "./components/Popular.jsx";
import TopRated from "./components/TopRated.jsx";
import ConcessionList from "./components/ConcessionList.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const name = "JJ's Theater";

  return (
    <>
      <header>
        <h1>Welcome to {name}</h1>
        <p>
          React Web Application
        </p>
      </header>

      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/topRated" element={<TopRated />} />
          <Route path="/concession" element={<ConcessionList />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;

