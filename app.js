import fs from "node:fs/promises";

import bodyParser from "body-parser";
import express from "express";

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.static("images"));
app.use(bodyParser.json());

// CORS

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // allow all domains
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  next();
});

app.get("/places", async (req, res) => {
  const fileContent = await fs.readFile("./data/places.json");
  const placesData = JSON.parse(fileContent);
  res.status(200).json({ places: placesData });
});

app.get("/user-places/:id", async (req, res) => {
  const { id } = req.params;
  const fileContent = await fs.readFile("./data/user-places.json", "utf-8");
  const placesData = JSON.parse(fileContent);

  res.status(200).json({ places: placesData[id] ?? [] });
});

app.put("/user-places/:id", async (req, res) => {
  const { id } = req.params;
  const places = req.body.places;

  const fileContent = await fs.readFile("./data/user-places.json", "utf-8");
  const placesData = JSON.parse(fileContent);

  placesData[id] = places;
  await fs.writeFile("./data/user-places.json", JSON.stringify(placesData));

  res.status(200).json({ message: "User places updated!" });
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});



app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
