
import express from "express"
import fileroutes from "../router/router.js"

const app = express();

app.use(express.json());

app.use("/file",fileroutes)

export default app;