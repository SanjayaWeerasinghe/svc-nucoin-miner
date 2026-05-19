const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
var bodyParser = require("body-parser");
const assert = require("assert");
const { routes } = require("./routes/routes");
const app = express();
// Load config
const stage = process.env.NODE_ENV || "production";

if(process.env.NODE_ENV !== 'k8s') {
  const env = dotenv.config({
    path: `${stage}.env`,
  });
  assert.equal(null, env.error);
}

app.set("env", stage);
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use(helmet());

app.get("/", function (req, res) {
  res.send("node is running");
});



app.use("/api/", routes);

if (module === require.main) {
  var server = app.listen(process.env.PORT || 7000, function () {
    var port = server.address().port;
    console.log("Miner service running on port %s", port);
  });
}
