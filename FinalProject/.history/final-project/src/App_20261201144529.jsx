import { BrowserRouter, Route } from "react-router-dom";
import { useParams } from "react-router";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";
import Create from "./Create";
import BlogDetails from "./BlogDetails";

function App() {
  const x = useParams();
  return (
    <BrowserRouter>
      <Navbar />

      <Route exact path="/">
        <Home />
      </Route>
      <Route path="/create">
        <Create />
      </Route>
      <Route path="/blogs/:id">
        <BlogDetails />
      </Route>
    </BrowserRouter>
  );
}

export default App;
