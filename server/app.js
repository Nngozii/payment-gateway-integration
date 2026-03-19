const express = require("express");

const onInitializeRoute = require("./routes/onInitialize.route")
const onVerifyRoute = require("./routes/onVerify.route")

require("dotenv").config();

const app = express();

app.use("/api", onVerifyRoute)
app.use("/api", onInitializeRoute)

port = process.env.PORT
app.listen(port, () => {
  console.log("server listening...");
});
