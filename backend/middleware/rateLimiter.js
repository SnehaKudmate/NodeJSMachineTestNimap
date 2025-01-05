const rateLimiter = require("express-rate-limit");

const limiter = rateLimiter({
  db: "memory",
  duration: 60000,
  max: 10,
  id: (req) => req.ip,
  headers: {
    remaining: "Rate-Limit-Remaining",
    reset: "Rate-Limit-Reset",
    total: "Rate-Limit-Total",
  },
});

module.exports = limiter;

//apply using headers instead of ip 