# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/prosky1/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1-entry/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/prosky1/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1-entry/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the [make.fun bounty "Friday 5 PM Hotfix: the sharpest one-line commit message"](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1).

## The commit subject

> fix: revert 4:59pm deploy that emailed customers each other's invoices

70 characters: a real commit subject that names what broke (the 4:59pm deploy
emailing customers each other's invoices) and that it is fixed (revert), with
the humour drawn from the hour itself.

## How it works

`main.ts` validates the subject against the competition gate (1–100
characters, exactly one line, not blank) and the brief (commit-type prefix,
breakage and fix both named, no exclamation filler), then writes it to
`/output/entry.txt`.

Run it with Node 22 or later:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
