import React, { useState } from "react";

const CreateBlog = () => {
  const menus = [
    { text: "Nature", path: "/" },
    { text: "Travel", path: "/" },
    { text: "Technology", path: "/" },
    { text: "Politics", path: "/" },
  ];
  return (
    <div className="flex items-center justify-center">
      <div className="p-5 bg-slate-200 rounded-xl w-[60%]">
        <h1 className="text-2xl mb-5">Create Blog Post</h1>
        <div className="flex flex-col">
          <label htmlFor="" className="text-gray-500">
            Title
          </label>
          <input type="text" className="border-gray-300 rounded my-2 p-2" />
          <label htmlFor="" className="text-gray-500">
            Category
          </label>
          <select
            name=""
            id=""
            className="h-10 border border-gray-300 my-2 p-2"
          >
            {menus.map((menu, index) => (
              <option value={menu.text} key={index}>
                {menu.text}
              </option>
            ))}
          </select>
          <label htmlFor="" className="text-gray-500">
            Category
          </label>
          <input type="file" className=" border-gray-300 my-2 p-2" />
          <label htmlFor="" className="text-gray-500">
            Post
          </label>
          <textarea
            name=""
            id=""
            rows={2}
            cols={30}
            className="rounded px-2 py-1"
          ></textarea>
          <hr />
          <button
            type="submit"
            className="bg-slate-500 py-4 text-white mt-5 rounded-xl"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;
