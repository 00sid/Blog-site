import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { filteredList } from "../api/Api";
import BlogCard from "../components/Blogcard";

const FilteredCategory = () => {
  let { category } = useParams();
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    async function getData() {
      const allBlogs = await filteredList(category);
      console.log(allBlogs.data);
      setBlogs(allBlogs.data);
    }
    getData();
  }, [category]);
  return (
    blogs &&
    (blogs.length == 0 ? (
      <div>
        <p>No Data Found</p>
      </div>
    ) : (
      <div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {blogs && blogs.map((val, index) => <BlogCard blogData={val} />)}
        </div>
      </div>
    ))
  );
};

export default FilteredCategory;
