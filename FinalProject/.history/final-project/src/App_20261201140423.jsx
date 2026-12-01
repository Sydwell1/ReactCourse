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

      <h1>Router is working!</h1>
      <Switch>
        <Route path="/create">
          <Create />
        </Route>
        <Route path="/blogs/:id">
          <BlogDetails />
        </Route>

        <Route exact path="/">
          <Home />
        </Route>
      </Switch>
    </BrowserRouter>
  );
}

export default App;
