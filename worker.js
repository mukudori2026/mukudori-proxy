export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = url.searchParams.get("url");
    if (!target) return new Response("missing url", { status: 400 });
    let t;
    try { t = new URL(target); } catch (e) { return new Response("bad url", { status: 400 }); }
    const ALLOW = ["search.yahoo.co.jp", "news.yahoo.co.jp", "news.google.com", "trends.google.com"];
    if (!ALLOW.includes(t.hostname)) return new Response("not allowed", { status: 403 });
    const res = await fetch(t.toString(), {
      headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36" }
    });
    const body = await res.text();
    return new Response(body, {
      status: res.status,
      headers: {
        "Content-Type": res.headers.get("Content-Type") || "text/html; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};
