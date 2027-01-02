# Food history reels

59-second animated stories (1080x1920, 30 fps) about real events behind a dish. One shared kit, one folder per story.

| Folder | Story | Dish |
| --- | --- | --- |
| `leiden/` | A starving city drowns its own land to beat an army, 1574 | hutspot |
| `kungpao/` | A governor beheads the Empress's favorite, 1869 | kung pao chicken |
| `hanoi/` | A widow keeps her rebel restaurant open | chả cá (Dish No. 76) |
| `haiti/` | A general loses his horse to a cannon and keeps charging, 1803 | soup joumou |
| `banda/` | A massacre over nutmeg, and the island traded for Manhattan, 1616-1667 | pumpkin pie spice |
| `neworleans/` | Two brothers feed a street war, 1929 | po-boy (Dish No. 47) |

`kit/` holds the cast sculptor, rigs, scenery, props, camera and sound tools. Each story has `score.js` (the single timeline for picture, captions and sound), `shots.js`, `spots.py` (sound effects), `cover.js` and `POST.md`.

To build a story (`leiden` here; the song is not in the repo):

    npm install && pip install numpy scipy scikit-image soundfile
    python3 kit/sculpt.py leiden spa mayor cook man1 man2 kid sea
    mkdir -p leiden/out && node -e "import('./leiden/score.js').then(s=>require('fs').writeFileSync('leiden/out/score.json',JSON.stringify(s)))"
    python3 kit/audio.py SONG.mp3 leiden/out/score.json leiden/out/mix.wav leiden/spots.py
    STORY=leiden GL=1 node render.mjs video leiden/out/video.mp4
    ffmpeg -i leiden/out/video.mp4 -i leiden/out/mix.wav -c:v libx264 -crf 18 -maxrate 20M -bufsize 40M -pix_fmt yuv420p -af volume=-1.5dB -c:a aac -b:a 320k -movflags +faststart -shortest leiden/out/reel.mp4

Casts for the others: `kungpao sol ding an anp emp exe vil vil2` `hanoi fre her him reb vn vil2 kid`, `haiti nap cap capb rebm reb2 mam boy own`, `banda voc cour ban elder banw bboy sea` and `neworleans gua con wrk wrk2 mart lady lady2 nkid`. The soldier always comes first.

Violence is carried by timing, light and sound. Nothing graphic is shown.

## Facts

**Leiden.** [Siege of Leiden](https://en.wikipedia.org/wiki/Siege_of_Leiden), [Earth Magazine](https://www.earthmagazine.org/article/benchmarks-october-2-1574-dutch-unleash-ocean-weapon-war/), [Hutspot](https://en.wikipedia.org/wiki/Hutspot)
- The mayor telling people they could eat his arm is a famous account, not a transcript. The caption is a paraphrase.
- The dikes were broken on 3 August 1574. More than 200 flat-bottomed boats sailed over the land and ran aground when the wind turned. Wind and rain around 1 October raised the water, and the army left on the night of 2 October.
- The second siege ran from 26 May to 3 October, a little over four months. Thousands died of hunger and plague.
- The boy and the pot are a legend, and the reel says so.

**Kung pao.** [An Dehai](https://en.wikipedia.org/wiki/An_Dehai), [China Daily](https://www.chinadaily.com.cn/cndy/2016-06/18/content_25753886.htm), [Kung Pao chicken](https://en.wikipedia.org/wiki/Kung_Pao_chicken)
- Palace eunuchs could not leave the capital without permission, on pain of death. Governor Ding Baozhen reported An Dehai, and the Grand Council ordered the execution (12 September 1869).
- The Empress Dowager's envoy arriving too late is told by China Daily. Wikipedia says she did not step in.
- The dish is believed to be named after Ding's title, Gongbao ("Palace Guardian"). Its birthplace is disputed between Sichuan, Guizhou and Shandong.

**Hanoi.** [VnExpress](https://e.vnexpress.net/interactive/2016/hanoi-bang-bang/part5.html), [Hanoi Poison Plot](https://en.wikipedia.org/wiki/Hanoi_Poison_Plot)
- The Doan family opened the restaurant in 1871 to hide a rebel meeting place. After two decades the French arrested Doan Phuc and cut off his head. His wife, Bi Van, kept it running. This comes from the family's own account.
- How he was executed is not recorded. The guillotine is our staging, based on the 1908 executions.
- On 27 June 1908 other cooks drugged nearly 200 French troops. None died of it. One cook confessed to a priest, and 13 plotters were guillotined.

**Haiti.** [Battle of Vertières](https://en.wikipedia.org/wiki/Battle_of_Verti%C3%A8res), [Soup joumou](https://en.wikipedia.org/wiki/Soup_joumou), [Smithsonian](https://www.smithsonianmag.com/travel/haitis-beloved-soup-joumou-serves-up-freedom-in-every-bowl-180981378/)
- The battle was on 18 November 1803. Independence was declared on 1 January 1804.
- Capois losing his horse, shouting "Forward!" and being saluted by the French is a famous account told in Haitian history. We did not find a first-hand record, so the post text calls it tradition.
- That enslaved people were kept from eating the soup is the widely told history behind the dish. UNESCO listed it in 2021.
- The blue and red flag is the one from 1803.

**Banda.** [Dutch conquest of the Banda Islands](https://en.wikipedia.org/wiki/Dutch_conquest_of_the_Banda_Islands), [Run](https://en.wikipedia.org/wiki/Run_Island), [Nutmeg](https://en.wikipedia.org/wiki/Nutmeg)
- Leaders were executed on 8 May 1621 by the company's hired Japanese swordsmen. Sources give between 8 and 48 victims, so the reel gives no number.
- Nathaniel Courthope landed on Run with 39 men on 25 December 1616. With the islanders they held out for about four years, until he was killed in October 1620.
- About 15,000 people lived on the islands before the conquest and about 1,000 survived there. The rest were killed, starved, enslaved, deported or fled.
- Treaty of Breda, 1667: England gave up Run and kept Manhattan, which it had already taken in 1664.

**New Orleans.** [1929 strike](https://en.wikipedia.org/wiki/1929_New_Orleans_streetcar_strike), [64 Parishes](https://64parishes.org/entry/po-boy-sandwich), [New Orleans Magazine](https://www.myneworleans.com/1929-2/)
- About 1,100 men struck on 1 July 1929. A streetcar was burned on Canal Street on 5 July in front of about 10,000 people. At least two people were killed, and there were attempts to dynamite the barns.
- The letter is real. In full: "We are with you till h--l freezes, and when it does, we will furnish blankets to keep you warm."
- The sandwich getting its name from the strikers is the accepted story, told by Benny Martin. Some historians doubt it.
