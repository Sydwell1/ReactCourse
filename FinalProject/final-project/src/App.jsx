import { BrowserRouter, Routes, Route } from "react-router";

import { useParams } from "react-router";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";
import Create from "./Create";
import BlogDetails from "./BlogDetails";
import "./index.css";
import NotFound from "./NotFound";
import Update from "./Update";
// import { Switch } from "react-router-dom/cjs/react-router-dom.min";

function App() {
  const x = useParams();
  return (
    <BrowserRouter className="create">
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update/:id" element={<Update />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
