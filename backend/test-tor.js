import fetch from "node-fetch";
import { SocksProxyAgent } from "socks-proxy-agent";

const url = "http://check.torproject.org/";
const agent = new SocksProxyAgent("socks5h://127.0.0.1:9150");

(async () => {
  try {
    const res = await fetch(url, { agent });
    const text = await res.text();
    if (text.includes("Congratulations")) {
      console.log("✅ Tor is working");
    } else {
      console.log("❌ Not using Tor");
    }
  } catch (err) {
    console.error("Tor connection failed:", err.message);
  }
})();
