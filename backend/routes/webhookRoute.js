import express from "express";
import clerkWebhooks from "../controllers/webhooks.js";

const webhookRouter = express.Router();

webhookRouter.post('/clerk', clerkWebhooks);

export default webhookRouter;
