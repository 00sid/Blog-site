import React, { useEffect, useState } from "react";
import BlogCard from "../components/Blogcard";
import { getBlogs } from "../api/Api";

const Home = () => {
  const [blogs, setBlogs] = useState(null);
  useEffect(() => {
    // setBlogs(allBlogs.data);

    async function fetchBlog() {
      const allBlogs = await getBlogs();
      setBlogs(allBlogs.data);
      console.log(allBlogs.data);
    }
    fetchBlog();
  }, []);
  const data = [
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/300/200",
      description:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nihil, animi accusantium inventore accusamus quo perferendis aliquam modi quibusdam cum architecto consectetur omnis reiciendis. Facilis nemo rerum alias itaque, nesciunt illum animi doloremque ex explicabo exercitationem ullam voluptates vel ab illo? Eaque voluptas possimus atque quae, at, libero eius officiis consequatur velit dolorem, totam commodi obcaecati sint. Doloribus, ea obcaecati!",
      createdOn: "24 Jan, 2024",
      comments: "0",
    },
  ];
  return blogs == null ? (
    <div>
      <p>There is no data at all.</p>
    </div>
  ) : (
    <div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {blogs.map((val, index) => (
          <BlogCard blogData={val} />
        ))}
      </div>
    </div>
  );
};

export default Home;
