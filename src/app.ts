// create server with express and listen in port 8000
import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 8000;
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
