const NodeCache = require('node-cache');

// Initialize cache with a standard TTL (Time To Live) of 60 seconds.
// This means data expires automatically after 1 minute, ensuring eventual consistency
// even if we forget to invalidate it manually.
const cache = new NodeCache({ stdTTL: 60 });

module.exports = cache;