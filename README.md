# NIT Silchar 3D World

An interactive 3D recreation of the National Institute of Technology Silchar campus that runs in the browser.

**Open it: https://jayinnovates.github.io/nit-silchar-3d-world/**

![The campus from the air](preview.jpg)

Fly around like a map, walk at street level, ride a bicycle, drive a speedboat on Indie Lake, or fly on the back of a giant great hornbill, a real bird of Northeast India (its size is made up for the game). The day runs by itself from morning to evening to night, and some mornings it rains. There are six riding levels, a 90-second boat stunt run, six night missions called Escape the Warden (three to the boys' hostels and three to the girls' hostels), calm lo-fi background music, and a Chhath Puja scene.

## Controls

| Key | Action |
|---|---|
| Drag, scroll | Move and zoom |
| B | Get on or off the bicycle |
| W A S D, Shift | Ride and boost |
| K | Choose your character, girl or boy |
| O | Speedboat on or off |
| V | Fly on the giant hornbill, on or off (W fly, A D turn, Space up, Shift dive, S slow down and land, Q E roll, C view, F call) |
| Space, Shift | Boat: drift and tricks in the air, turbo |
| T (in the boat) | 90-second stunt run |
| Y | Next time of day |
| U | Rain on or off |
| X | Headlight on or off, during a night mission |
| J | Chhath Puja at the lake, on or off |
| G | Levels and night missions |
| M | Campus map: find friends, drop a pin, follow the yellow arrows or go there at once |
| T | Walk on foot, or back up |
| , | Music and nature sounds on or off |
| H | All the keys |

On a phone, use the on-screen buttons.

## Play with friends

Press P to make a private room for up to 8 people and send the link, or press Random Match to meet somebody new on the open campus. Random Match is text chat only, and everybody on the same open campus can read it. Friends are seen walking, cycling, boating and flying with their nickname and year above them. Press Enter to chat, I to greet somebody near you, and choose Race friends in Levels to race. On foot, press 0 to invite somebody to a friendly cartoon match of punches and kicks, which starts only if they accept. Private rooms also have voice chat, which is off until you turn it on.

Nicknames, positions and the last chat line pass through a Firebase database while you play and are removed when you leave. Voice goes straight from browser to browser, so people in the same call could find out each other's IP address. The word filter does not catch everything.

## Chhath Puja

Press the sunrise button (or J) to see Chhath Puja at the lake near the main gate, where people of the campus celebrate it. In the evening the devotees offer arghya to the setting sun, at night families sit by the kosi, and at dawn they offer arghya to the rising sun. Press it again and the campus goes back to normal. The scene is made with respect: the people are made up and no deity is shown. The ghat, the decorations and the number of people are estimates.

Song: [Chhathi Maiya](https://archive.org/details/jamendo-616296) by [Kontraa](https://www.jamendo.com/en/artist/593864), from Jamendo, [CC BY-ND 3.0](https://creativecommons.org/licenses/by-nd/3.0/), used unchanged.

## What is real and what is estimated

This is an unofficial student project, not made or approved by the institute. Building outlines, roads and terrain come from open map data. Many heights, colours and door positions are estimates, so please report mistakes in the [feedback form](https://docs.google.com/forms/d/e/1FAIpQLSct6AzbLQLwF5e6U83bwNhvpXRNeF7t-UgV3HptZWql9GZ2Xg/viewform).

Everybody in the game is a made-up cartoon figure placed for fun. The professors, guards, warden and the friends at T-Point are generic cartoon figures, not portraits of real people. The jackal howls after dark are made by the game, not recorded. The ramps, rings and buoys on the lake, the parked scooty, the lamp light and the weather are also made up for the game.

## Visitor count

Visits are counted with [GoatCounter](https://www.goatcounter.com), without cookies. It records the page, the site a visitor came from, the country, browser and screen size, and which activities were tried, such as cycling or boating. Nicknames, chat, room codes and positions are never sent to it. Open the site once with `?nocount` at the end of the address to leave your browser out.

## How it was made

The code was written with Claude (Anthropic), directed, reviewed and corrected with campus knowledge by the repository owner.

Reused work:

- [three.js](https://threejs.org) (MIT licence, see `vendor/LICENSE.txt`)
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL), Overture Maps
- Buildings: Google Open Buildings, Microsoft
- Land cover: ESA WorldCover 2021, modified Copernicus Sentinel data 2026
- Terrain: Mapzen / AWS
- Background music: "Spring At Last" by HoliznaCC0, from [Free Music Archive](https://freemusicarchive.org/music/holiznacc0/spring-at-last-lofi-tape/spring-at-last/) (CC0), cut into a loop
- Chhath Puja song: "Chhathi Maiya" by Kontraa (CC BY-ND 3.0), unchanged
- Sky, textures and trees: [Poly Haven](https://polyhaven.com) (CC0)

The NIT Silchar logo belongs to the institute and is used only to show its signboards.
