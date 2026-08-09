const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster0.ggbgkwp.mongodb.net",
  (err, addresses) => {
    console.log("Error:", err);
    console.log("Addresses:", addresses);
  }
);