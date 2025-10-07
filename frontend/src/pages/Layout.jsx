import React from "react";
import { Outlet, Link, Links } from "react-router-dom";

const Layout = () => {
  const menus = [
    { text: "Nature", path: "/Nature" },
    { text: "Travel", path: "/Travel" },
    { text: "Technology", path: "/Technology" },
    { text: "Politics", path: "/Politics" },
  ];
  return (
    <div>
      {/* Header */}
      <div className="border-b">
        <div className="container px-5 py-5 flex justify-between ">
          <Link to="/">
            {" "}
            <span className="font-extrabold text-3xl">Blogger</span>
          </Link>
          <div className="flex  ">
            <ul className="flex gap-5  items-center">
              {menus.map((menu, index) => (
                <li key={index}>
                  <Link to={menu.path}>
                    <span>{menu.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button className="bg-slate-500 rounded-md text-white px-2 py-1 ml-10">
              <Link to="/create"> + New Post</Link>
            </button>
          </div>
        </div>
      </div>
      {/* Body */}
      <div className="flex mx-auto px-5 md:px-20">
        <div className="mt-5 mb-5 min-h-[500px] w-full">
          <Outlet></Outlet>
        </div>
      </div>
      {/* Footer */}

      <div className="flex bg-slate-800">
        <div className="flex items-center justify-center mx-auto text-gray-500 px-20 py-20">
          <h3>BLOGGER</h3>
        </div>
      </div>
    </div>
  );
};

export default Layout;
