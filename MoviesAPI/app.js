import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import {movieRoute} from './api.js';
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/movies", movieRoute);


// Serve static files
app.use(express.static(path.join(process.cwd(), "public")));

// Serve files from 'public' folder
app.get("/", (req, res) => {
  res.sendFile(
    path.join(process.cwd(), "public", "index.html")
  );
});


async function start() {
  const MONGO_URI="mongodb://Sujith:%40Bhumika019@ac-djhpc4w-shard-00-00.cvnqs2v.mongodb.net:27017,ac-djhpc4w-shard-00-01.cvnqs2v.mongodb.net:27017,ac-djhpc4w-shard-00-02.cvnqs2v.mongodb.net:27017/?ssl=true&replicaSet=atlas-r4kw35-shard-0&authSource=admin&appName=Cluster0"
  await mongoose.connect(MONGO_URI)
  const port=3080
  app.listen(port,(err) => {
    console.log('Movies API started on port http://localhost:' + port)
  })
}


start()