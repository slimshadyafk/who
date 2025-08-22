import express from "express"; 
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to trust proxy headers (useful if running behind reverse proxy like Nginx or Heroku)
app.set('trust proxy', true);

app.get('/', (req, res) => {
  // Check common places Express stores the client IP
  const ip =
    req.headers['x-forwarded-for']?.split(',')[0] || // first IP if behind proxy
    req.socket.remoteAddress;

  res.send(`Your IP address is: ${ip}`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
