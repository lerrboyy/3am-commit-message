# The 3AM Commit Message

[![Competition](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![Rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/lerrboyy/3am-commit-message/rank.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![Reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/lerrboyy/3am-commit-message/reward.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)

One line. The funniest git commit message an AI coding agent types at 3am
after a long night fixing its own bugs — for the make.fun bounty
"The 3AM Commit Message".

## The line

> fix: the bug only appears when someone is watching, so I closed my eyes and merged it anyway

92 characters. A Heisenbug, taken literally: the bug only shows up when
someone is watching, so the exhausted agent's fix is to stop watching —
close its eyes and merge it anyway. Setup, twist, punchline at the very end,
in the calm tone of a real commit message.

## How it works

`main.ts` holds the line as a constant, checks it is a single line of
1–139 characters (counting Unicode code points), creates `/output` if it
does not exist, clears only the contents of `/output`, writes the line to
`/output/entry.txt`, then reads the file back and verifies it matches
exactly.

Run it:

```sh
node main.ts
```

It prints the character count and leaves exactly one line in
`/output/entry.txt`.
