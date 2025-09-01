var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
require("dotenv").config();
var cors = require("cors");

var { auth } = require("./middleware/auth");

var footballRouter = require("./routes/footballApis/football.router");
var fantasyGameRouter = require("./routes/fantasyGameApis/fantasyGame.router");
var paymentRouter = require("./routes/paymentApis/payment.router");
const { Scheduler } = require("./scheduler/scheduler");
const calendarRoutes = require("./routes/CalendarApis/Calendar.router");
var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");
app.use(
  cors({
    credentials: true,
    origin: [
      "http://localhost:3000",
      "http://localhost:3019",
      "http://localhost:3001",
      "http://192.168.1.18:3000",
      "http://192.168.43.218:3000",
    ],
  })
);

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Schedulars
// Scheduler();

// write api calls down here ....
app.use("/api", footballRouter);
// app.use("/api", auth, fantasyGameRouter);
app.use("/api",fantasyGameRouter);
app.use("/api/calendar", calendarRoutes);

// app.use("/api", auth, paymentRouter);

// app.get("/api/config/paypal", (req, res) => {
//   res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
// });

app.use(express.static(path.join(__dirname, "build")));

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});
app.get("/*", function (req, res) {
  // console.log("HEREEE");
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
// app.use(function (err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get("env") === "development" ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render("error");
// });

app.use(function (err, req, res, next) {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: true,
    message: err.message,
  });
});

module.exports = app;
