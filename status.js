export default function handler(req, res) {
  res.status(200).json({
    bot: "BakarniMusic",
    status: "online",
    ping: "OK"
  });
}