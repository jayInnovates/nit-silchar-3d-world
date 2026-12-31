# NIT Silchar 3D World

An interactive 3D recreation of the National Institute of Technology Silchar campus that runs in the browser.

**Open it: https://jayinnovates.github.io/nit-silchar-3d-world/**

![The campus from the air](preview.jpg)

Fly around like a map, walk at street level, ride a bicycle, or drive a speedboat on Indie Lake. The day runs by itself from morning to evening to night, and some mornings it rains. There are six riding levels, a 90-second boat stunt run, three night missions called Escape the Warden, calm lo-fi background music, a Chhath Puja scene, and a destruction mode where buildings break apart with physics and are put back when you switch it off.

## Controls

| Key | Action |
|---|---|
| Drag, scroll | Move and zoom |
| B | Get on or off the bicycle |
| W A S D, Shift | Ride and boost |
| K | Choose your character, girl or boy |
| O | Speedboat on or off |
| Space, Shift | Boat: drift and tricks in the air, turbo |
| T | Boat: 90-second stunt run |
| Y | Next time of day |
| U | Rain on or off |
| X | Headlight on or off, during a night mission |
| J | Chhath Puja at the lake, on or off |
| T | Destruction mode on or off (not in the boat) |
| 1 to 5, click or Space | Destruction mode: choose the weapon, drop it |
| G | Levels and night missions |
| M | Music and nature sounds on or off |

On a phone, use the on-screen buttons.

## Chhath Puja

Press the sunrise button (or J) to see Chhath Puja at the lake near the main gate, where people of the campus celebrate it. In the evening the devotees offer arghya to the setting sun, at night families sit by the kosi, and at dawn they offer arghya to the rising sun. Press it again and the campus goes back to normal. The scene is made with respect: the people are made up and no deity is shown. The ghat, the decorations and the number of people are estimates.

Song: [Chhathi Maiya](https://archive.org/details/jamendo-616296) by [Kontraa](https://www.jamendo.com/en/artist/593864), from Jamendo, [CC BY-ND 3.0](https://creativecommons.org/licenses/by-nd/3.0/), used unchanged.

## Destruction mode

Press the bomb button (or T), choose a grenade, one of three bombs or the bomber plane, and click a building. Each building is cut into hundreds of pieces that fly, fall and pile up. Everything is put back when you switch the mode off. It is only a cartoon game: the campus is empty in this mode, no people are shown, and the APJ Abdul Kalam statue, the school (Kendriya Vidyalaya), the Chhath Puja ghat and Food Court stage, the Health Centre, temples and everything outside the campus cannot be hit. The damage is made up for fun and says nothing about how strong the real buildings are.

## What is real and what is estimated

This is an unofficial student project, not made or approved by the institute. Building outlines, roads and terrain come from open map data. Many heights, colours and door positions are estimates, so please report mistakes in the [feedback form](https://docs.google.com/forms/d/e/1FAIpQLSct6AzbLQLwF5e6U83bwNhvpXRNeF7t-UgV3HptZWql9GZ2Xg/viewform).

The people in the game are cartoon figures placed for fun. No real person has endorsed this project. The professors, guards, warden and the friends at T-Point are generic cartoon figures, not portraits of real people. The jackal howls after dark are made by the game, not recorded. The ramps, rings and buoys on the lake, the parked scooty, the lamp light and the weather are also made up for the game.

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
