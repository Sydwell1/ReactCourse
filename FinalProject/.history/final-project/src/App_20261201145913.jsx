import { BrowserRouter, Routes, Route } from "react-router";

import { useParams } from "react-router";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";
import Create from "./Create";
import BlogDetails from "./BlogDetails";
// import { Switch } from "react-router-dom/cjs/react-router-dom.min";

function App() {
  const x = useParams();
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route exact path="/">
          <Home />
        </Route>
        <Route path="/create">
          <Create />
        </Route>
        <Route path="/blogs/:id">
          <BlogDetails />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
