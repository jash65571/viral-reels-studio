# Viral Reels Studio

[Watch the latest Matter & Motive reel](https://jash65571.github.io/viral-reels-studio/). The [Geminids motion study](https://jash65571.github.io/viral-reels-studio/geminids.html) compares four ways to animate the same one-minute story, with interactive styles, scenes and covers.

This is a public, read-only demonstration. It runs in the browser. No account, API key, analytics, upload control or scheduling service is needed.

## Malaysia’s New Four-Hour Train Ride

[Watch the reel and browse the full-size covers](https://jash65571.github.io/viral-reels-studio/?reel=east-coast-rail-link#thumbnails).

| A · Departure board | B · Tunnel window **(selected)** | C · Route ticket |
| --- | --- | --- |
| <a href="previews/east-coast-rail-link/cover-a-c5e59de23c53.png"><img width="180" src="previews/east-coast-rail-link/cover-a-c5e59de23c53.png" alt="Departure board showing seven hours by road and four hours by train"></a> | <a href="previews/east-coast-rail-link/cover-c5e59de23c53.png"><img width="180" src="previews/east-coast-rail-link/cover-c5e59de23c53.png" alt="Selected tunnel window cover showing the ECRL train"></a> | <a href="previews/east-coast-rail-link/cover-c-c5e59de23c53.png"><img width="180" src="previews/east-coast-rail-link/cover-c-c5e59de23c53.png" alt="Route ticket showing the 523-kilometer railway"></a> |

Cover photography by [kaya-yu](https://commons.wikimedia.org/wiki/File:ECRL_EMU-001_at_China_National_Railway_Test_Centre_(Jul_2026).jpg), cropped under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## The Geminids

[Open the interactive motion study](https://jash65571.github.io/viral-reels-studio/geminids.html).

| A · Night edition **(selected)** | B · Contact sheet | C · Skywatch |
| --- | --- | --- |
| <a href="covers/1.png"><img width="180" src="covers/1.png" alt="Selected blue Night edition Geminids cover"></a> | <a href="covers/2.png"><img width="180" src="covers/2.png" alt="Orange Geminids cover with a radar contact sheet"></a> | <a href="covers/3.png"><img width="180" src="covers/3.png" alt="Cream Skywatch cover showing a circular view of meteors"></a> |

## The drawing engine

The [Anidoodle submodule](https://github.com/alexgreensh/anidoodle/tree/4c782c89199ed27ab6394b9b1a744eb61e9fc159) contains the complete v0.10.2 release. The site uses its ruling pen, drafting, woodcut and halftone modules for original astronomical drawings. Anidoodle is copyright 2026 Alex Greenshpun, Apache 2.0. See the license and notice in [licenses](licenses/).

To run the site and pull the complete drawing engine, use a recursive clone.

~~~sh
git clone --recurse-submodules https://github.com/jash65571/viral-reels-studio.git
cd viral-reels-studio
python -m http.server 8080 --bind 127.0.0.1
~~~

Open http://127.0.0.1:8080/ in a browser. GitHub Pages serves the public previews and the motion study. The reel index lives in `reels.js`, with the featured reel first. Production tools and drafts stay in the private studio.

## Credits

The dated example refers to the 2026 [Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/). Images include [3200 Phaethon radar imagery](https://www.jpl.nasa.gov/images/pia22185-arecibo-observatory-radar-imagery-of-phaethon-asteroid/) from Arecibo Observatory, NASA and NSF, a NASA MSFC archival meteor composite and the Blue Marble from NASA's Apollo 17 crew. Illustrations simplify motion and scale. No agency endorsement is implied.

Synthetic narration with Kokoro. Interactive playback with React and Remotion Player. Additional attribution and software terms are included in [licenses](licenses/).
