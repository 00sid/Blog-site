const express = require("express");

const client = require("./db/connection.js");
const app = express();
const cors = require("cors");
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}.${file.originalname}`);
  },
});

const upload = multer({ storage: storage });
app.use(express.json()); //used to access the req.body sent by postman using post method
app.use("/uploads", express.static("uploads"));
app.use(cors());
app.get("/", (req, res) => {
  res.json({ message: "hello World" });
});
app.get("/blogs", async (req, res) => {
  const result = await client.query("SELECT * from blogs");
  res.json({ data: result.rows });
});
app.post("/blogs", async (req, res) => {
  const result = await client.query(
    "INSERT INTO blogs (title,image,post,category) VALUES ($1,$2,$3,$4)",
    [req.body.title, req.body.image, req.body.post, req.body.category]
  );

  res.json(
    result.rowCount === 1
      ? {
          status: "success",
          message: "Blog Added Successfully",
        }
      : {
          status: "failure",
          message: "Error",
        }
  );
});
app.post("/blogimage", upload.single("file"), function (req, res, next) {
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
  res.json(req.file);
});
//get blog by id
app.get("/blogs/:id", async (req, res) => {
  const result = await client.query(
    `SELECT * from blogs where id=${req.params.id}`
  );
  res.json({ data: result.rows[0] });
});
app.get("/:category", async (req, res) => {
  try {
    const category = req.params.category;
    const result = await client.query(
      "SELECT * FROM blogs WHERE category = $1",
      [category]
    );
    res.json({ data: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching blogs" });
  }
});

app.listen(3000, () => {
  console.log("Server is running");
});
