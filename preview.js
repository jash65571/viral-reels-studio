import { reels } from "./reels.js?v=thumbnails-2";

const params = new URLSearchParams(location.search);
if (params.has("style") || params.has("cover")) {
  location.replace(new URL("./geminids.html" + location.search, location.href));
} else {
  const video = document.querySelector("#video");
  const select = document.querySelector("#episode");
  const active = reels.find((reel) => reel.slug === params.get("reel")) ?? reels[0];
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  function showCovers(reel) {
    const covers = reel.covers ?? [];
    const tiles = covers.map(({ name, url, alt }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      const image = document.createElement("img");
      image.src = url;
      image.alt = alt;
      image.width = 1080;
      image.height = 1920;
      image.decoding = "async";
      const label = document.createElement("span");
      label.textContent = name;
      link.append(image, label);
      if (url === reel.poster) {
        link.classList.add("selected-cover");
        const badge = document.createElement("small");
        badge.textContent = "Selected";
        link.append(badge);
      }
      item.append(link);
      return item;
    });
    document.querySelector("#cover-grid").replaceChildren(...tiles);
    document.querySelector("#thumbnails").hidden = !tiles.length;
  }

  function show(reel) {
    showCovers(reel);
    document.title = reel.title + " · Matter & Motive";
    document.querySelector("#title").textContent = reel.title;
    document.querySelector("#description").textContent = reel.description;
    document.querySelector("#style").textContent = reel.style;
    const date = document.querySelector("#date");
    date.dateTime = reel.date;
    date.textContent = dateFormat.format(new Date(reel.date + "T00:00:00Z"));
    const credit = document.querySelector("#credit");
    const license = document.createElement("a");
    license.href = reel.photo.licenseUrl;
    license.textContent = reel.photo.license;
    credit.replaceChildren(reel.photo.credit + " ", license);
    const links = reel.sources.map(({ title, url }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      link.textContent = title;
      item.append(link);
      return item;
    });
    document.querySelector("#sources").replaceChildren(...links);
    document.querySelector("#error").hidden = true;
    document.querySelector("#file").href = reel.video;
    video.setAttribute("aria-label", reel.title);
    document.querySelector("#video-length").textContent = "9:16";
    video.poster = reel.poster;
    video.src = reel.video;
  }

  video.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(video.duration)) {
      document.querySelector("#video-length").textContent =
        Math.round(video.duration) + " seconds · 9:16";
    }
  });

  video.addEventListener("error", () => {
    document.querySelector("#error").hidden = false;
  });
  for (const reel of reels) select.add(new Option(reel.title, reel.slug));
  select.value = active.slug;
  document.querySelector("#episode-select").hidden = reels.length < 2;
  select.addEventListener("change", () => {
    const next = reels.find((reel) => reel.slug === select.value);
    const url = new URL(location.href);
    url.searchParams.set("reel", next.slug);
    history.replaceState(null, "", url);
    show(next);
  });
  show(active);
}
