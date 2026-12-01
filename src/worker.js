export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/mobile") url.pathname = "/mobile.html";
    else if (url.pathname === "/about") url.pathname = "/about.html";
    return env.ASSETS.fetch(new Request(url, request));
  }
};
