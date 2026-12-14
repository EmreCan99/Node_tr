// server.js

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;



// 1. Health check route (visit http://localhost:3001/api/check in your browser to test)
app.get("/api/check", (req, res) => {
    console.log("logging the server.js/");
    res.json({
      "what": "status message", 
      "message": "js-backend alive"
    });
});


app.listen(PORT, () => {
  console.log("JS backend running on http://localhost:3001");
});
