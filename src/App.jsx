import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import UserSignup from "./client/pages/usersignup";
import RegisterLanding from "./client/pages/RegisterLanding";
import StoreOwnerSignup from "./client/pages/StoreownerSignup";
function App() {
  

  return (
     <Router>
      <Routes>
        <Route path="/" element={<RegisterLanding/>} />
        <Route path="/signup" element={<UserSignup/>} />
        <Route path="/store-signup" element={<StoreOwnerSignup />} />
      </Routes>
    </Router>
  )
}

export default App;
