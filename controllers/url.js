const { nanoid } = require("nanoid");
const url = require("../models/url.js");

async function handleUrlgenerator(req, res) {
  const new_url = nanoid(8);
  const body = req.body;
  if (!body.url) return res.status(400).json({ message: "url is required" });
  await url.create({
    shorturl: new_url,
    redirecturl: body.url,
    visitHistory: [],
  });
  return res.json({ id: new_url });
}
async function handleUserRedirection(req, res) {
  const newurl = req.params.newurl;
  let entry = await url.findOneAndUpdate(
    { shorturl: newurl },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { new: true } // ✅ options
  );

  if (!entry) {
    return res.status(404).send("<h1>Short URL not found</h1>");
  }
  res.redirect(entry.redirecturl);
}

async function handleAnalytics(req, res) {
  const newurl = req.params.newurl;
  let result = await url.findOne({ shorturl: newurl });
  res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleUrlgenerator,
  handleUserRedirection,
  handleAnalytics,
};
