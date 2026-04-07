import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/landing-page/LandingPage";

function App() {
  let mediaQuery = window.matchMedia(`(max-width: 680px)`);
  const [query, setQuery] = useState(mediaQuery.matches);

  useEffect(() => {
    const handleResize = () => {
      setQuery(mediaQuery.matches);
    };

    // Add resize event listener
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component is unmounted
    return () => {
      window.removeEventListener("resize", handleResize);
    };
    // eslint-disable-next-line
  }, [mediaQuery]);

  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage query={query} />} />
      </Routes>
    </div>
  )
}

export default App
