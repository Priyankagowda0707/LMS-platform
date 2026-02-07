import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/mongodb.js";
import connectCloudinary from "./configs/cloudinary.js";
import courseRouter from "./routes/courseRoute.js";
import userRouter from "./routes/userRoutes.js";
import webhookRouter from "./routes/webhookRoute.js"; // Added webhookRouter import

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Webhooks might need raw body, but assuming standard for now

// Connect DB
connectDB();
connectCloudinary();

// Routes
app.use('/api/course', courseRouter);
app.use('/api/user', userRouter);
app.use('/api/webhook', webhookRouter); // Added webhookRouter route

// Test route
app.get("/", (req, res) => {
  res.send("API working");
});



// PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
