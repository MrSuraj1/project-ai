
import Home from "./pages/home";
import { Routes, Route } from 'react-router-dom';
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import AddExpanse from "./pages/addExpanse";

function App() {
  return (
    <>
  

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/dashboard/AddExpanse" element={<AddExpanse/>} />
      </Routes>

    </>
  );
}

export default App;
