import React from "react";
import { Link } from "react-router-dom";

const BlogCard = (props) => {
  const apiUrl = "http://localhost:3000/";
  const blogData = props.blogData;
  return (
    <div key={blogData.title} className="bg-white shadow-md rounded-xl">
      <Link to={`/blog/${blogData.id}`}>
        <div className="flex flex-col w-full">
          <img className="" src={apiUrl + blogData.image} alt="" />
          <div className="p-2 flex flex-col  justify-start">
            <h2 className="mt-1 text-xl text-left">{blogData.title}</h2>
            <p className="text-sm text-left">{blogData.description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;
