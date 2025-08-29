const app = require("./src/config/express.config");

app.listen(3000, "127.0.0.1", (error) => {
  if (!error) {
    console.log("serverrrr running");
  } else {
    console.log("error found");
  }
});
