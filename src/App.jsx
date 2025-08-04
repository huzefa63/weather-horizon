import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
// import "boxicons/css/boxicons.min.css";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";
import PricingPage from "./pages/PricingPage";
import AppLayout from "./pages/AppLayout";
import Map from "./components/Map";
import WeatherInfo from "./components/WeatherInfo";
import Weekly from "./components/Weekly";
import ProtectedRoutes from "./components/ProtectedRoutes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />

        <Route
          path="/app"
          element={
            <ProtectedRoutes>
              {" "}
              <AppLayout />{" "}
            </ProtectedRoutes>
          }
        >
          <Route
            index
            element={
              <Navigate to="forecast" replace element={<WeatherInfo />} />
            }
          />
          <Route path="map" element={<Map />} />
          <Route path="forecast" element={<WeatherInfo />} />
          <Route path="forecast/:id" element={<WeatherInfo />} />
          <Route path="weekly" element={<Weekly />} />
          <Route path="weekly/:id" element={<Weekly />} />
        </Route>

        <Route path="*" element={<h1>page not found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
