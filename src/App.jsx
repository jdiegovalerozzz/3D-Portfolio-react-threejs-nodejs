import { AuthProvider } from "./AuthContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Auth from "./Auth.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import PortfolioPage from "./PortfolioPage.jsx";


const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Auth />} />

          <Route element={<PrivateRoute />}>
            <Route path="/portfolio" element={<PortfolioPage />} />
          </Route>
        </Routes>
        
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
