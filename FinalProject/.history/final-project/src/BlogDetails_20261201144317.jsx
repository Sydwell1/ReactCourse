import { useParams } from "react-router-dom";
import React from "react";
import Home from "./Home";
import Navbar from "./NavBar";
import Create from "./Create";
import useFetch from "./useFetch";

const BlogDetails = () => {
  //   const { id } = useParams();

  //   console.log("BlogDetails component rendered:", id);

  //   const {
  //     data: blog,
  //     error,
  //     isPending,
  //   } = useFetch("http://localhost:8000/blogs/" + id);

  return (
    <div className="blog-details">
      <h3>BlogDetails component rendered</h3>
      {/* {isPending && <div>Loading...</div>}

      {error && <div>{error}</div>}

      {blog && (
        <article>
          <h2>{blog.title}</h2>
          <p>Written by {blog.author}</p>
          <div>{blog.body}</div>
        </article>
      )} */}
    </div>
  );
};

export default BlogDetails;
