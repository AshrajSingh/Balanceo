const dns = require("dns");

console.log("Node version:", process.version);

dns.getServers().forEach((server) => {
  console.log("DNS Server:", server);
});

dns.resolveSrv("_mongodb._tcp.cluster0.ggbgkwp.mongodb.net", (err, records) => {
  console.log("Error:", err);
  console.log("Records:", records);
});