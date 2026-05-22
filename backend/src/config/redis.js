// is file ka kaam hai server ko redis se connect karna aur uska client banana taki hum usko apne app me use kar sakein

const Redis = require("ioredis");

const redisClient = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD
});

redisClient.on("connect", () => {
    console.log("Server is Connected to redis");
});

redisClient.on("error", (err) => {
    console.log("Redis Error:", err);
});

module.exports = redisClient;