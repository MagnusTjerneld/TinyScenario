# New Year's Eve in a Nordic harbour city

`index.html` is the whole scene: a film of exactly one hour on a canvas, 1920x1080 world, sharp at any size. It is the source, edit it directly.

* Second 0 is 23:45:00 on New Year's Eve and the clock runs in real time through the whole film, to 00:45:00. Start it at 23:45:00 and midnight is exactly 15:00 into it.
* The small digital clock on the right end of the stage roof shows the time with seconds (`ledClock`, place and size in `WATCH`), so the film can be lined up with a real clock. The film catches up by itself after a slow moment.
* The film fades to black at the end (`LOOP`) and starts again at 23:45:00. The scene's own clock goes on after that (`DAY`), with New Year's Day and the next evening. They are drawn but not shown.

## The hour

| Film | Clock | What happens |
| --- | --- | --- |
| 0:00 | 23:45 | The square fills up, the band plays, the lanterns are released |
| 10:00 | 23:55 | Countdown on the board, from 5:00 |
| 15:00 | 00:00 | Fireworks for almost five minutes |
| 20:00 | 00:05 | The mirror ball rises, first disco |
| 25:35 | 00:10 | The band. Conga through the square at 27:30 |
| 30:12 | 00:15 | Slow dance in light snow, more lanterns, and a moose looks at THE TIPSY MOOSE |
| 33:40 | 00:18 | DJ SANTA |
| 40:00 | 00:25 | The band again. New Year's dip at about 40:30, conga at 42:00 |
| 45:00 | 00:30 | Half past: more fireworks and confetti |
| 46:15 | 00:31 | Disco until 53:00 |
| 53:12 | 00:38 | LAST DANCE |
| 55:00 | 00:40 | The curtain closes and people walk home |
| 56:30 | 00:41 | Sweepers, a snowball fight, a fox, fresh snow and the tractors |
| 60:00 | 00:45 | GOOD NIGHT |

* The sets are in `SETS` (disco, band or slow), the words on the board after midnight in `SAYS`.
* About a third of the crowd goes home a few at a time during the party and new guests take their places (`goneAt`, `HOLES`).
* The northern lights come and go from about 00:06 (`AURORA`).
* `again(600, f)` lets everything that `f` sets up happen once more, 600 seconds later. The dock crews, the ferry guests, the photographer and the swimmers use it.
* M/S Solveig comes twice (`ferT`): 10:35 to 21:30 for midnight, and 44:30 to 55:25 as the last ferry home. Between her visits other boats use the quay (`DOCK`).
* Boats that only pass by are in `PASS`, whales in `WHALES`. The yellow submarine comes at 8:40 and 37:00 (`subX`).
* A bronze bell hangs in the church tower and one at the top of the town hall tower (`bells`). They ring at midnight and swing gently at each quarter.
* The hot dog seller packs up at about 56:00 and pushes the cart home (`cartAt`).
* The tug LITTLE OX tows the red lightship SEAL REEF across the harbour at 7:00 (`lighthouse`, `lightX`). It anchors to the right and stays there.
* Snowball lanterns stand on three of the ice floes (`ICELAMP`) and drift with them.
* Behind the back row there is a dark skyline, far away, so the fireworks go off in front of it (`skyline`, drawn once) with moving parts on top (`farCity`: big wheel, red lights, smoke).
* The board says HAPPY NEW YEAR all evening, shows the minutes left at every full minute, counts down from 5:00 for the last five minutes, and shows big numbers for the last 60 seconds.
* No year is shown, so the video can be used every year.

## Tools (Node, a Chromium browser and ffmpeg)

Run them from the root of the repo with `SCENE=new-year` set. Pictures and videos go in `local/`, which is not in git.

* `node tools/check.js` looks for people walking into things or on water, empty moments and a jump where the film starts again.
* `node tools/still.js local/new-year/out/x 1 904 1027` draws whole pictures at the given seconds.
* `node tools/crop.js local/new-year/out/x.png 1393,1210,640,260` draws close-ups: second, middle x, middle y, width.
* `node tools/motion.js 880 940` goes through every frame and reports sudden changes and flashing.
* `node tools/render.js local/new-year/video/new-year-4k.mp4 2 17` renders the 4K video.
