import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
const _dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(express.static(path.join(_dirname + "/public")));

app.get("/", (req, res) => {
  const fruits = ["apple", "orange", "mango", "banana"];

  res.render("info.ejs", { msg: fruits });
});

app.listen(port, () => {
  console.log(`Server running ${port}`);
});
