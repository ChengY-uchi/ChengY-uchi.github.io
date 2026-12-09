const destination = document.querySelector("#destination[href]");
if (destination && destination.getAttribute("href").trim() && ["https:", "http:"].includes(destination.protocol) && destination.href !== window.location.href) {
  window.location.replace(destination.href);
}
