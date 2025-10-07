import axios from "axios";

const apiUrl = "http://localhost:3000";

export const getBlogs = async () => {
  try {
    const result = await axios.get(apiUrl + "/blogs");
    return result.data;
  } catch (error) {
    return error;
  }

  //   axios
  //     .get(apiUrl + "/blogs")
  //     .then((result) => {
  //       return result.data;
  //     })
  //     .catch((error) => {
  //       return error;
  //     });
};

export const createBlog = async (data) => {
  try {
    const result = await axios.post(apiUrl + "/blogs", data);
    return result.data;
  } catch (error) {
    return error;
  }
};

export const uploadFile = async (file) => {
  const formdata = new FormData();
  formdata.append("file", file);
  const config = {
    headers: {
      "content-type": "multipart/form-data",
    },
  };

  try {
    const result = await axios.post(apiUrl + "/blogimage", formdata, config);
    return result.data;
  } catch (error) {
    return error;
  }
};

export const getBlogById = async (id) => {
  try {
    const result = await axios.get(apiUrl + "/blogs/" + id);
    return result.data;
  } catch (error) {
    return error;
  }
};
export const filteredList = async (category) => {
  try {
    const result = await axios.get(apiUrl + "/" + category);
    return result.data;
  } catch (error) {
    return error;
  }
};
