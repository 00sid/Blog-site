import React from "react";

const Blog = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="flex w-[60%] flex-col">
        <h1 className="mt-1 text-4xl">Is it worth investing in real estate?</h1>
        <div className="flex mt-4 mb-4">
          <small>Jan 20, 2024</small>
        </div>
        <img
          className="rounded-lg"
          src="https://picsum.photos/300/200"
          alt=""
        />
        <div>
          <h2>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
            similique vero praesentium repellat excepturi aperiam quasi
            necessitatibus voluptatem explicabo eius aliquid sequi quo
            asperiores doloribus minima labore mollitia, harum consequatur odio
            ipsam quisquam! Aliquam ipsa porro molestiae corrupti voluptatum nam
            voluptas ea. Quod ducimus qui incidunt officia fuga alias,
            consequuntur possimus commodi, dignissimos nihil unde voluptatum
            architecto, inventore eaque consectetur!
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Blog;
