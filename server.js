import express from "express";
import sum from "./sum.js";

const app = express();
const PORT = 8080;

app.get("/home", async (req, res) => {
  res.json({ message: "I am Root" });
});

app.get("/sum/:a/:b", async (req, res) => {
  const { a, b } = req.params;
  res.json({
    sum: sum(parseInt(a), parseInt(b)),
  });
});

app.listen(PORT, () => {
  console.log(`Sever is listening on ${PORT}`);
});
