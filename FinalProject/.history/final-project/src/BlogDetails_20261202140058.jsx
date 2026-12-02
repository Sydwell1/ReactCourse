import { useParams } from "react-router";
import useFetch from "./useFetch";
import { useNavigate } from "react-router";
import Update from "./Update";
import "./index.css";
import React from "react";
const BlogDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    data: blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);

  const [api_blog, setApiBlog] = React.useState(null);

  React.useEffect(() => {
    if (blog) {
      setApiBlog(blog);
    }
  }, [blog]);

  const handleUpdate = () => {
    navigate("/update/" + id);
  };

  const confirm = (message) => {
    return window.confirm(message);
  };

  const handleDelete = () => {
    const confirmed = confirm("Are you sure you want to delete this blog?");

    if (!confirmed) {
      return;
    }

    fetch("http://localhost:8000/blogs/" + id, {
      method: "DELETE",
    }).then(() => {
      navigate("/");
    });
  };

  const handleLike = () => {
    setApiBlog((api_blog) => ({
      ...api_blog,
      likes: api_blog.likes + 1,
    }));

    fetch("http://localhost:8000/blogs/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(api_blog),
    });
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="blog-details">
      <h3>BlogDetails component rendered</h3>
      {isPending && <div>Loading...</div>}

      {error && <div>{error}</div>}

      {api_blog && (
        <article>
          <h2>{api_blog.title}</h2>
          <h5>{api_blog ? api_blog.likes : null} Likes</h5>
          <div>
            <button className="btn" onClick={handleLike}>
              Like
            </button>
          </div>
          <p>Written by {api_blog.author}</p>
          <div>{api_blog.body}</div>
          <button className="btn" onClick={handleDelete}>
            Delete
          </button>
          <button className="btn" onClick={handleUpdate}>
            Update
          </button>
          <button className="btn" onClick={handleBack}>
            Back
          </button>
        </article>
      )}
    </div>
  );
};

export default BlogDetails;
