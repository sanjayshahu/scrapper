import express from "express";
import cors from "cors";
import { runScraper } from "./scrapper";

const app = express();

app.use(cors());

app.post("/scrape", async (_, res) => {
  const data = await runScraper();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server started");
});