const shortid = require("shortid");
const URL = require("../models/urls");

async function generateShortUrl(req, res) {

  if (!req.body.longurl)
    return res.status(400).json({ error: "url is required " });
  let id = shortid.generate();
  await URL.create({ shorturl: id, longurl: req.body.longurl , visited: [] });
  return res.json({ shorturl: id });
}

const getOriginalUrl = async (req, res) => {
  const shortId = req.params.shortUrl;
  const entry = await URL.findOneAndUpdate(
    { shorturl: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );
  res.status(301).redirect(entry.longurl);
};

module.exports = {
  generateShortUrl,
  getOriginalUrl,
};
