const Blog = require("");

exports.getAllBlogs = async (req, res) => {
  // const blogs = await Blog.find().populate("author", "name");
  // res.json(blogs);
};

exports.createBlog = async (req, res) => {
  // const { title, content, author } = req.body;
  // const newBlog = new Blog({ title, content, author });
  // await newBlog.save();
  res.status(201).json({ message: "Blog created successfully" });
};

exports.getUserBlogs = async (req, res) => {
  // const { userId } = req.params;
  // const blogs = await Blog.find({ author: userId }).populate("author", "name");
  // res.json(blogs);
};
