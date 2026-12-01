import { BrowserRouter, Route, Switch, Link } from "react-router-dom";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";

function App() {
  return (
    <BrowserRouter>
      <h1>Router is working!</h1>
      <Route path="/" component={Home} />
    </BrowserRouter>
  );
}

export default App;
