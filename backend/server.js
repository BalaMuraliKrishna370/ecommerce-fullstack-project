const express = require("express");
const cors = require("cors");
require("dotenv").config({ override: true });
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/Cartroutes");
const authRoutes = require("./routes/Authroutes");

const app = express();


app.use(cors());
app.use(express.json());




connectDB();
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/auth", authRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});