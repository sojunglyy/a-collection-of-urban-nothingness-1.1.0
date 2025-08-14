//server side
import express from "express";

const app = express();
const PORT = 3000;

// app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.post("/map", (req, res) => {
  console.log(req.body); // Do something with it
  res.status(200).send({ message: "Data received" });
});
