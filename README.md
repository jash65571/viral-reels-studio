# Matter & Motive Shorts

[Watch the reels](https://jash65571.github.io/viral-reels-studio/) · [Main production reference](https://www.youtube.com/watch?v=mq-lTGn-ykM)

Each reel explains one surprising fact about a familiar place, object or system. The viewer includes the video, cover options and source credits.

- [Malaysia’s New Four-Hour Train Ride](https://jash65571.github.io/viral-reels-studio/?reel=east-coast-rail-link)
- [The Geminids motion study](https://jash65571.github.io/viral-reels-studio/geminids.html)

## Run locally

```sh
git clone --recurse-submodules https://github.com/jash65571/viral-reels-studio.git
cd viral-reels-studio
python -m http.server 8080 --bind 127.0.0.1
```

Open [localhost:8080](http://127.0.0.1:8080/). The first entry in `reels.js` is the featured video. Production and draft files live in the private studio.

The Geminids study uses [Anidoodle v0.10.2](https://github.com/alexgreensh/anidoodle/tree/4c782c89199ed27ab6394b9b1a744eb61e9fc159) and [NASA material](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/). See [licenses](licenses/) and each reel's on-page credits.
