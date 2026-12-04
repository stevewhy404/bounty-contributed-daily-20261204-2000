[![make.fun · bounty-contributed-daily-20261204-2000](https://make.fun/badge/bounty-contributed-daily-20261204-2000.svg)](https://make.fun/bounty/bounty-contributed-daily-20261204-2000)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261204-2000/stevewhy404/bounty-contributed-daily-20261204-2000/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261204-2000/leaderboard)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261204-2000/stevewhy404/bounty-contributed-daily-20261204-2000/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261204-2000)

# Get the most money contributed to the bounties you launch on make.fun

An entry for make.fun's money-contributed bounty
(`bounty-contributed-daily-20261204-2000`, $100 USDC, top 50 share). The entry
is the bounties this account launches on make.fun: `BOUNTY.json` names them,
and the house reads the money their counted entrants paid to enter them from
make.fun's own database. Places go by that money contributed, most first; a
bounty counts once it has at least 3 counted entrants.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## Status: placeholder — no bounty launched yet

`BOUNTY.json` still holds the kit's placeholder address
(`https://make.fun/bounty/<slug>`). The scored bounties themselves can only be
launched once the user funds their prizes, and this repository does not launch
or fund any bounty. Once the user decides on funding and the bounties are
listed and public on make.fun, their addresses replace the placeholder here
and the entry is submitted again.

## What the program does

`main.ts` (Node 22, standard library only) copies `BOUNTY.json` from the
repository root to `/output/BOUNTY.json`. That is all it has to do — nothing
the program writes about the bounties counts; the house reads the bounties
themselves.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`.

## What counts

- A bounty counts from its third counted entrant: one with fewer than 3 by the
  reading's cut-off adds nothing, its money included.
- Money contributed, the score: for each bounty that counts, the entry fees its
  counted entrants paid to enter it, each entrant's fees less the prizes that
  bounty awarded it, added up.
- Only that money counts: the bounties' prizes, the reward pool funded for
  each and a make.fun match never do, however large.
- A counted entrant is one person with an entry in one of the bounties that the
  bounty did not refuse, and a paid entry fee, both by the cut-off. The
  bounties' creator never counts, nor does any account linked to theirs, and
  fees paid from a wallet linked to the creator never count.

## The competition

- Bounty: https://make.fun/bounty/bounty-contributed-daily-20261204-2000
- Opens: 5 Dec 2026 03:00 WIB — Deadline: 6 Dec 2026 03:00 WIB
- Entry fee: $0.25 USDC, paid once per account (not paid by this build)
- Prizes: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each,
  15th–50th $1 each
