# Wallpaper template

A starting point for animated scenes like the North Pole and the ski resort. `index.html` is a complete small example: a day at a lake house, four minutes long. Open it in a browser.

## Start a new scene

1. Copy `template/index.html` to `<scene name>/index.html`.
2. Change the title and section 1 (settings) in the copy: length of the day, when it starts, winter or not, horizon.
3. Replace section 4 (the scene). Keep the example until the new parts work, then delete what is left of it.
4. Run `SCENE=<scene name> node tools/check.js` after every change, and look at stills.

## What is in index.html

| Section | Contents | When you make a new scene |
| --- | --- | --- |
| 1. Settings | Loop length, start hour, winter, horizon, size of people | Change |
| 2. Engine | Time, light, shapes, still layers, people, playing | Leave alone |
| 3. Parts | Sky, sun, moon, clouds, plane, birds, northern lights, snow, fireflies, trees, houses, smoke, lamp posts, fire, water, people, dog, moose | Pick, add, delete |
| 4. The scene | Palettes, places, still layers, everybody's day, events, the order things are drawn in | Write new |

Each scene has its own copy of the engine. A fix has to be copied to the others by hand, but a new scene can never break an old one.

## How it works

- **One rule above all:** the picture depends only on the time. No `Math.random`, no `Date`, no counters between frames. That gives a seamless loop, a still from any second and video rendering in parallel parts.
- **Time** is written as clock hours: `hr(13.5)` is half past one, `span(T,22,5,6)` is 1 between 22 and 05 with 6 seconds of fading. Both work across the loop point.
- **Movement that repeats** uses `wob(T,speed)` and `turns(T,seconds)`. They adjust the speed slightly so that the loop closes.
- **Light:** colours written as `#rrggbb` get darker and bluer by themselves in the evening. `rgb(...)` colours stay as they are. Things that shine are drawn inside `em(...)`.
- **Still layers** (`still`, `put`) are drawn once per palette. Put as much detail in them as you like.
- **People** get a day: `day(mum,7,x,y).go([[x,y],...]).until(10,{sit:1}).go(...)`. Every step starts where the last one ended.
- **Depth:** everything that people can pass goes through `add(y,...)`, where y is where it touches the ground.
- **`blocked(x,y,who)`** tells the checker where nobody may walk.

## Tools

They are in `tools/` and shared by the scenes. They need Node and Edge or Chrome. Rendering also needs ffmpeg.

Run them from the root of the repo and set `SCENE` to the scene's folder: `SCENE=template node tools/check.js` in Git Bash, or `$env:SCENE='template'; node tools/check.js` in PowerShell. Put pictures and videos in `local/`, which is not in git.

| Command | Does |
| --- | --- |
| `node tools/check.js` | Finds people who jump, are late, are in two places or walk into things, a loop that does not close, and pictures that depend on more than the time. Also shows the longest time without people and the calmest moment |
| `node tools/still.js local/out/a 1 7:00 14:30 85` | Saves pictures. Times are clock times or seconds. 1 is 1080p, 2 is 4K |
| `node tools/render.js local/out.mp4 2 17` | Renders the whole loop to video: scale (2 is 4K) and quality (lower is better and bigger). Continues after an interruption |
| `node tools/render.js local/test.mp4 1 20 60 70` | Renders only second 60 to 70 |
| `node tools/crop.js local/out/a.png 85,960,700,300` | Close-ups: second, middle x, middle y, width |
| `node tools/motion.js 60 90` | Goes through every frame and reports sudden changes and flashing |
| `python tools/castloop.py <video> <device name>` | Plays a video on repeat on a Cast device. Needs pychromecast |

Set `QUERY='&winter'` to check or draw the example in its winter version, and `POOL=1` to use less of the computer while rendering.

In the browser: `?t=85` starts at a second and shows the time, `?speed=4` plays faster, `?winter` shows the example in snow. Arrow keys jump, space pauses, T shows the time, click, Enter or F is full screen.

## Before calling it done

- Do people pass behind and in front of lamp posts, tables and trees?
- Is there something to look at late at night and early in the morning?
- Do posts, beams and tracks end in the ground, and do paths lead somewhere?
- Do lights go out only after the last guest has left, and are vehicles and lifts dark when parked?
- Does everybody have a reason to be where they are, and carry what they need for it?
- Do things leave behind a hill, a tree or a door, instead of vanishing?
- Is anything drawn too close to something else, such as a sign over a door?
- Invented names only: no real brands or people.
- Watch it once from start to finish. The checks and stills do not show how the movement feels.

## Publish

Add the scene to the table in the repo's `README.md` and push to `main`. It is then live at `https://magnustjerneld.github.io/TinyScenario/<scene name>/`.

## More parts to borrow

`ski-resort/index.html` also has lifts, skiers and queues, snow guns, snowcats, helicopter, bus, garbage truck, fireworks, spotlights, snowman and yeti. They use the same drawing helpers, so most can be moved here with small changes.
