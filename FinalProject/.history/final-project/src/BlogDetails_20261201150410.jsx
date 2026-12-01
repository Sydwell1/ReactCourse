import { useHistory, useParams } from "react-router-dom";

import useFetch from "./useFetch";
const BlogDetails = () => {
  console.log("BlogDetails component rendered___:", id, useParams());

  //   const {
  //     data: blog,
  //     error,
  //     isPending,
  //   } = useFetch("http://localhost:8000/blogs/" + id);

  const { id } = useParams();

  return (
    <div className="blog-details">
      <h3>BlogDetails component rendered</h3>
      {isPending && <div>Loading...</div>}

      {error && <div>{error}</div>}

      {blog && (
        <article>
          <h2>{blog.title}</h2>
          <p>Written by {blog.author}</p>
          <div>{blog.body}</div>
        </article>
      )}
    </div>
  );
};

export default BlogDetails;
