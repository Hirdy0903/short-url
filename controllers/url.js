const { nanoid } = require('nanoid');
const URL = require('../models/urls');

async function handleGenerateNewShortUrl(req, res) {
    try {
        if (!req.body || !req.body.url) {
            return res.status(400).json({ err: "URL is required" });
        }

        const shortId = nanoid(8);

        await URL.create({
            shortId: shortId,
            redirectURL: req.body.url,
            visitHistory: []
        });

        return res.json({ id: shortId });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ err: "Internal Server Error" });
    }
}

module.exports = {
    handleGenerateNewShortUrl
};