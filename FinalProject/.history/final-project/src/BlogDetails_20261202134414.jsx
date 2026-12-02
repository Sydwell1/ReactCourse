import { useParams } from "react-router";
import useFetch from "./useFetch";
import { useNavigate } from "react-router";
import Update from "./Update";
import "./index.css";

const BlogDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    data: blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);

  const handleUpdate = () => {
    navigate("/update/" + id);
  };

  const handleDelete = () => {
    fetch("http://localhost:8000/blogs/" + id, {
      method: "DELETE",
    }).then(() => {
      navigate("/");
    });
  };

  const handleLike = () => {
    setBlog((prevBlog) => ({
      ...prevBlog,
      likes: prevBlog.likes + 1,
    }));
    // fetch("http://localhost:8000/blogs/" + id, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ likes: blog["likes"] + 1 }),
    // })
    //   .then(() => {
    //     // Update the local state to reflect the new like count
    //     navigate(0); // Refresh the page to show updated likes
    //   })
    //   .catch((error) => {
    //     console.error("Error updating likes:", error);
    //   });
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="blog-details">
      <h3>BlogDetails component rendered</h3>
      {isPending && <div>Loading...</div>}

      {error && <div>{error}</div>}

      {blog && (
        <article>
          <h2>{blog.title}</h2>
          {/* <h5>{blog ? blog.likes : null} Likes</h5> */}
          <p>Written by {blog.author}</p>
          <div>{blog.body}</div>
          <button className="btn" onClick={handleDelete}>
            Delete
          </button>
          <button className="btn" onClick={handleUpdate}>
            Update
          </button>
          <button className="btn" onClick={handleBack}>
            Back
          </button>

          <button className="btn" onClick={handleLike}>
            Like
          </button>
        </article>
      )}
    </div>
  );
};

export default BlogDetails;
