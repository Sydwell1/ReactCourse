import { BrowserRouter, Route, Switch, Link } from "react-router-dom";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";
import Create from "./Create";
import BlogDetails from "./BlogDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Switch>
        <Route exact path="/">
          <Home />
        </Route>
        <Route path="/create">
          <Create />
        </Route>
        <Route path="/blogs/:id">
          <BlogDetails />
        </Route>
      </Switch>
    </BrowserRouter>
  );
}

export default App;
