import { useState } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

function ErrorMessage({ message }) {
  return (
    <>
    {message? <>
      <div
        style={{
          width: "40%",
          margin: "0 auto",
          border: "1px solid black",
          textAlign: "center",
          marginTop: "20px",
          background: "red",
          color: "white",
        }}
      >
        <h3>{message}</h3>
      </div>
      </>
      : <div></div>
    }
  );
}

const Home = () => {
  const {
    error,
    isPending,
    data: blogs,
  } = useFetch("http://localhost:8000/blogs");

  const handleDelete = (id) => {
    const newBlogs = blogs.filter((blog) => blog.id !== id);
    setBlogs(newBlogs);
  };

  return (
    <>
      {/* <div className="home">
        <BlogList blogs={blogs} title="All Blogs" handleDelete={handleDelete} />
      </div> */}

      <div className="home">
        {<ErrorMessage message={error} /> && (
          <div>
            <ErrorMessage message={error} />
          </div>
        )}
        {isPending && <div>Loading...</div>}
        {blogs && <BlogList blogs={blogs} handleDelete={handleDelete} />}
      </div>
    </>
  );
};

export default Home;
