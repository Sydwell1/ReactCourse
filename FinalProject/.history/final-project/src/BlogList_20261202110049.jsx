import { Link } from "react-router";

const BlogList = ({ blogs }) => {
  return (
    <div className="create">
      <input
        type="text"
        placeholder="Search blogs..."
        onChange={handleSearch}
      />
      {blogs.map(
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
