const base = process.argv[2] ?? "http://127.0.0.1:43173";
const sample: Record<string, string> = {
  "[slug]": "sample",
  "[id]": "sample",
  "[username]": "me",
  "[thread]": "sample",
  "[section]": "account"
};

const routeFiles = [
  "/", "/login", "/reg", "/recover", "/help", "/help/[slug]", "/privacy", "/policies", "/policies/[slug]", "/terms",
  "/feed", "/watch", "/marketplace", "/groups", "/groups/[id]", "/profile/[username]", "/friends", "/messages", "/messages/[thread]",
  "/notifications", "/search", "/bookmarks", "/events", "/pages/[username]", "/gaming", "/stories", "/reels", "/settings", "/settings/[section]",
  "/home", "/me"
];

let failures = 0;
for (const template of routeFiles) {
  const path = template.replace(/\[(slug|id|username|thread|section)\]/g, (match) => sample[match] ?? "sample");
  const response = await fetch(`${base}${path}`, { redirect: "follow" });
  const ok = response.ok;
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${response.status} ${path}`);
}
console.log(`checked=${routeFiles.length} failed=${failures}`);
process.exit(failures === 0 ? 0 : 1);
