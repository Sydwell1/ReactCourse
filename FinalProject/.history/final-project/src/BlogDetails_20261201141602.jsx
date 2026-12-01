import { useParams } from "react-router";
import useFetch from "./useFetch";
import React from "react";

const BlogDetails = () => {
  //   console.log("BlogDetails component rendered", useParams());
  //   const { id } = useParams();
  //   const {
  //     data: blog,
  //     error,
  //     isPending,
  //   } = useFetch("http://localhost:8000/blogs/" + id);

  return (
    <div className="blog-details">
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
