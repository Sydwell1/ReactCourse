import { useParams } from "react-router";
import useFetch from "./useFetch";
import { useNavigate } from "react-router";
import React from "react";

const Update = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    data: api_blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);

  const [blog, setBlog] = React.useState(null);

  React.useEffect(() => {
    if (api_blog) {
      setBlog(api_blog);
    }
  }, [api_blog]);

  const confirm = (message) => {
    return window.confirm(message);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const confirmed = confirm("Are you sure you want to update this blog?");

    if (!confirmed) {
      return;
    }

    fetch("http://localhost:8000/blogs/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog),
    }).then(() => {
      navigate("/");
    });
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="create">
      <h2>Update Blog</h2>
      <form onSubmit={handleSubmit}>
        <label>Blog title:</label>
        <input
          type="text"
          required
          value={blog?.title}
          onChange={(e) => setBlog({ ...blog, title: e.target.value })}
        />
        <label>Blog body:</label>
        <textarea
          required
          value={blog?.body}
          onChange={(e) => setBlog({ ...blog, body: e.target.value })}
        ></textarea>
        <label>Blog author:</label>
        <select
          value={blog?.author}
          onChange={(e) => setBlog({ ...blog, author: e.target.value })}
        >
          <option value="mario">mario</option>
          <option value="yoshi">yoshi</option>
        </select>
        <button className="btn">Update Blog</button>
        <button className="btn" onClick={handleBack}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default Update;
