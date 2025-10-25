// src/App.jsx
import * as React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Favorites from "./pages/Favorites.jsx";
import Nav from "./components/Nav.jsx";
import NavBar from "./components/NavBar.jsx";
import SearchAndFilter from "./pages/SearchAndFilter.jsx";

const theme = createTheme({ palette: { mode: "light" } });

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Nav />} />
          <Route path="/search" element={<SearchAndFilter />} />
          
          <Route
            path="/profile"
            element={
              <div
                style={{
                  color: "white",
                  background: "black",
                  height: "100vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Profile Page
              </div>
            }
          />
        </Routes>

        {/* Bottom nav lives inside Router so useNavigate works */}
        <NavBar />
      </Router>
    </ThemeProvider>
  );
}
