import fetch from "node-fetch";
import { SocksProxyAgent } from "socks-proxy-agent";
import fs from "fs";
import * as cheerio from "cheerio";

const agent = new SocksProxyAgent("socks5h://127.0.0.1:9150");

// Seed URLs from file
const seeds = fs.readFileSync("seeds.txt", "utf-8").split("\n").filter(Boolean);

console.log("🚀 Crawler Started...");

for (const url of seeds) {
  (async () => {
    try {
      console.log("🌐 Crawling:", url);
      const res = await fetch(url, { agent });
      const html = await res.text();

      // Parse HTML
      const $ = cheerio.load(html);
      const links = [];
      $("a").each((i, el) => {
        links.push($(el).attr("href"));
      });

      console.log("🔗 Links found:", links.length);

      // Email extract
      const emails = html.match(
        /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g
      );
      console.log("📧 Emails found:", emails ? emails.length : 0);
    } catch (err) {
      console.error(`❌ Error fetching ${url}: ${err.message}`);
    }
  })();
}
