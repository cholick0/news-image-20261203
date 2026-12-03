[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/cholick0/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/cholick0/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# The World in One Day — Thursday 3 December 2026

A make.fun entry for the bounty "Sum up 3 December's world news in one
image" (`news-image-20261203`). The program writes one 1024x1024 PNG
front page summing up the world news reported on Thursday 3 December
2026:

- **Russian strikes kill 25 across Ukraine; German embassy hit in Kyiv** —
  10 dead in Kyiv, 6 at a Kharkiv bus station, 90+ wounded, the National
  Opera damaged; NATO's Brussels meeting heard Marco Rubio warn the war
  risks spreading.
- **Kim ends first state visit to Beijing** — Kim Jong Un wrapped his
  first state visit to China as Xi Jinping pledged closer ties.
- **LNG tanker hit in Strait of Hormuz** — a projectile struck the MT
  Glasgow (crew safe); Iran vowed to break the US blockade; Saudi Arabia
  and Qatar signed a defence pact.
- **Norway ousts Nobel Peace chair** — Jørgen Watne Frydnes denied a
  second term, a first in 125 years, days before Navi Pillay's ceremony.
- **UN: famine risk in 3 African nations** — hunger deepening in Sudan,
  South Sudan and Somalia with aid under half funded; the UAE quit the
  Sudan peace group.
- **PNG rejects Bougainville bid** — parliament voted 81–25 against
  independence despite 97.7% backing it in 2019.

Also today: the Pentagon confirms China tested a weapon in low Earth
orbit; Japan rejects China's patrol claims near the Senkaku/Diaoyu
isles; a storm flooded 20,000 tents in Gaza.

Sources reported 3 December 2026: BBC, Reuters, AP, AFP, Al Jazeera,
UN, ABC.

## Run locally

Node 22, standard library only. The program copies `entry.png` to the
output folder after checking it against the gate limits (PNG signature,
at most 1 MiB, at most 1024x1024, intact IEND tail):

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`, as the
grader expects. Running it twice writes the same bytes both times.
