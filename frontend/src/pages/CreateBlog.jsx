import React, { useState } from "react";
import { createBlog, uploadFile } from "../api/Api";

const CreateBlog = () => {
  const [img, setImg] = useState(null);
  const blankBlog = {
    title: "",
    image: "",
    post: "",
    category: "",
  };
  const [newBlog, setNewBlog] = useState(blankBlog);

  const handleUpload = async (file) => {
    const uploadedFile = await uploadFile(file);
    if (uploadedFile.path) {
      return uploadedFile.path; // ✅ return the path instead of setting state
    }
    throw new Error("File upload failed");
  };

  const handleSubmit = async () => {
    try {
      // ✅ Wait for upload and get the file path
      const uploadedPath = await handleUpload(img);

      // ✅ Use the returned image path directly
      const updatedBlog = { ...newBlog, image: uploadedPath };

      // ✅ Now call createBlog with the correct image
      const result = await createBlog(updatedBlog);

      if (result.status === "success") {
        setNewBlog(blankBlog);
        setImg(null);
        alert(result.message);
      }
    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    }
  };

  const menus = [
    { text: "Nature" },
    { text: "Travel" },
    { text: "Technology" },
    { text: "Politics" },
  ];

  return (
    <div className="flex items-center justify-center">
      <div className="p-5 bg-slate-200 rounded-xl w-[60%]">
        <h1 className="text-2xl mb-5">Create Blog Post</h1>
        <p>{JSON.stringify(newBlog)}</p>
        <div className="flex flex-col">
          <label className="text-gray-500">Title</label>
          <input
            type="text"
            value={newBlog.title}
            onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
            className="border-gray-300 rounded my-2 p-2"
          />

          <label className="text-gray-500">Category</label>
          <select
            value={newBlog.category}
            onChange={(e) =>
              setNewBlog({ ...newBlog, category: e.target.value })
            }
            className="h-10 border border-gray-300 my-2 p-2"
          >
            <option value="" disabled>
              Select Category
            </option>
            {menus.map((menu, index) => (
              <option value={menu.text} key={index}>
                {menu.text}
              </option>
            ))}
          </select>

          <label className="text-gray-500">Image</label>
          <input
            onChange={(e) => setImg(e.target.files[0])}
            type="file"
            className="border-gray-300 my-2 p-2"
          />

          <label className="text-gray-500">Post</label>
          <textarea
            value={newBlog.post}
            onChange={(e) => setNewBlog({ ...newBlog, post: e.target.value })}
            rows={3}
            className="rounded px-2 py-1"
          ></textarea>

          <hr />
          <button
            onClick={handleSubmit}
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
