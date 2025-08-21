
import './App.css';

import Home from './Screens/Home'
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'




import {
  BrowserRouter as Router,
  Routes,
  Route
}from "react-router-dom"
import Login from './Screens/Login';
import SignUp from './Screens/SignUp';
import Cartprovider from './Components/ContextReducer.js';
import MyOrder from './Screens/MyOrder';  



function App() {
  return (
    <Cartprovider>
    <Router>
  
    <div>
    <Routes>
      <Route exact path="/Home" element={<Home />} />
      <Route exact path="/Login" element={<Login />} />
      <Route exact path="/SignUp" element={<SignUp />} />
           
      <Route exact path="/MyOrder" element={<MyOrder />} />

    </Routes>
    </div>
      </Router>
    </Cartprovider>
  );
}

export default App;
