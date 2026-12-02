import { Link } from "react-router";
import React from "react";

const BlogList = ({ blogs }) => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filteredBlogs, setFilteredBlogs] = React.useState(blogs);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can perform any additional actions on form submission if needed
    const filteredBlogs = blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(searchTerm) ||
        blog.body.toLowerCase().includes(searchTerm) ||
        blog.author.toLowerCase().includes(searchTerm),
    );
    setFilteredBlogs(filteredBlogs);
  };
  };

  // const filteredBlogs = blogs.filter(
  //   (blog) =>
  //     blog.title.toLowerCase().includes(searchTerm) ||
  //     blog.body.toLowerCase().includes(searchTerm) ||
  //     blog.author.toLowerCase().includes(searchTerm),
  // );

  return (
    <div className="create">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <button type="submit">Search</button>
      </form>

      {filteredBlogs.map(
        (blog) => (
          console.log("BlogList component rendered:", blog),
          (
            <div className="blog-preview" key={blog.id}>
              <Link to={`/blogs/${blog.id}`}>
                <h2>{blog.title}</h2>
                <p>Written by {blog.author}</p>
              </Link>
            </div>
          )
        ),
      )}
    </div>
  );
};

export default BlogList;
