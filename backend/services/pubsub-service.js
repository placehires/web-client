const { RedisPubSub } = require("graphql-redis-subscriptions");
const Redis = require("ioredis");

exports.pubsub = new RedisPubSub({
  publisher: new Redis(process.env.REDIS_URL),
  subscriber: new Redis(process.env.REDIS_URL)
});
