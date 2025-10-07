import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlogById } from "../api/Api";

const Blog = () => {
  const [blog, setBlog] = useState(null);
  const apiUrl = "http://localhost:3000/";
  let { id } = useParams();
  useEffect(() => {
    async function getBlog() {
      let result = await getBlogById(id);
      console.log(result);
      if (result) {
        setBlog(result.data);
      }
    }
    getBlog();
  }, []);
  return (
    blog && (
      <div className="flex justify-center items-center">
        <div className="flex w-[60%] flex-col">
          <h1 className="mt-1 text-4xl">{blog.title}</h1>
          <div className="flex mt-4 mb-4">
            <small>{blog.createdon}</small>
          </div>
          <img className="rounded-lg" src={apiUrl + blog.image} alt="" />
          <div>
            <h2>{blog.post}</h2>
          </div>
        </div>
      </div>
    )
  );
};

export default Blog;
