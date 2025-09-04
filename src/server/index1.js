import express from "express";
import authRoute from "../routes/authRoute.js";
 import  userRoutes from "../routes/user.js";
 import storeownerRoutes from "../routes/storeowner.js";
 import cors from 'cors';
// import storeownerRoutes from "../routes/storeowner.js";


const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use("/auth", authRoute);
 app.use("/users" , userRoutes);
 app.use("/store-owner",storeownerRoutes)
// app.use("/storeowner", storeownerRoutes);


const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
