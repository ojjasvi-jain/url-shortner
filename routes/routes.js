let express = require('express');
const {
  generateShortUrl,
  getOriginalUrl,
} = require("../controllers/controllers");

let routes = express.Router();


routes.post("/url", generateShortUrl);

routes.use("/:shortUrl", getOriginalUrl);

module.exports = routes;