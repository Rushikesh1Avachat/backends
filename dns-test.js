const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.taskmanager.56f7ulc.mongodb.net",
  (err, records) => {
    console.log("Error:", err);
    console.log("Records:", records);
  }
);