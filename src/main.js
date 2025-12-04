import express from "express";
import { config } from "dotenv";
config();

import { connectDB } from "./config/db.js";
import router from "./routers/index.route.js";
import { errorHandle } from "./middlewares/error-handle.js";
import { ApiError } from "./utils/custom-error.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
await connectDB();

app.use('/api', router);

app.use(errorHandle);

app.all(/(.*)/, (_req, _res, next) => {
    next(new ApiError('URL not found', 404))
});

app.listen(PORT, () => {
    console.log(('Server running on port ' + PORT))
})