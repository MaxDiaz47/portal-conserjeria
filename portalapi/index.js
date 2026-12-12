const express = require("express");
const cors = require("cors");
const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//routes
// login register route

app.use("/authAdmin", require("./routes/jwtAuthAdmin"));
app.use("/authJanitor", require("./routes/jwtAuthJanitor"));

app.use("/registerJanitor", require("./routes/janitorRegister"));

app.use("/menuAdmin", require("./routes/menuAdmin"))
app.use("/menuJanitor", require("./routes/menuJanitor"))


app.use("/visitsScanAdmin", require("./routes/visitsScanAdmin"))
app.use("/visitsScanJanitor", require("./routes/visitsScanJanitor"))

app.use("/visitsManualJanitor", require("./routes/visitsManualJanitor"))
app.use("/visitsManualAdmin", require("./routes/visitsManualAdmin"))

app.use("/deliveryJanitor", require("./routes/deliveryJanitor"))
app.use("/deliveryAdmin", require("./routes/deliveryAdmin"))

app.use("/vehiclesJanitor", require("./routes/vehiclesJanitor"))
app.use("/vehiclesAdmin", require("./routes/vehiclesAdmin"))

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
