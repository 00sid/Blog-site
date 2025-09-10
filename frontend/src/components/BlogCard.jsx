import React from "react";

const BlogCard = (props) => {
  const blogData = props.blogData;
  return (
    <div key={blogData.title} className="bg-white shadow-md rounded-xl">
      <div className="flex flex-col w-full">
        <img className="" src={blogData.image} alt="" />
        <div className="p-2 flex flex-col  justify-start">
          <h2 className="mt-1 text-xl text-left">{blogData.title}</h2>
          <p className="text-sm text-left">{blogData.description}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
