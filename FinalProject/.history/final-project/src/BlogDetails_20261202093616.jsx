import { useParams } from "react-router";
import useFetch from "./useFetch";

const BlogDetails = () => {
  const { id } = useParams();
  const {
    data: blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);

  const handleClick = () => {
    // const { id } = useParams();
    console.log("ID___:", id);
    // fetch("http://localhost:8000/blogs/" + blog.id, {
    //   method: "DELETE",
    // }).then(() => {
    //   // history.push('/');
    // });
  };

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
          <button onClick={handleClick}>Delete</button>
        </article>
      )}
    </div>
  );
};

export default BlogDetails;
