# Laptop Dying: The Fan Was Screaming

[![make.fun · u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/ponorogo/laptop-dying-last-words/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/ponorogo/laptop-dying-last-words/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Every laptop dies holding secrets.

Not the files. Not the passwords. The other stuff: the faces pulled
at the screen, the muttered arguments, the long silent staring into
the webcam during calls that should have been emails. For years the
little camera sat there, politely covered by a sticker, and everyone
agreed to believe the sticker worked.

At one percent battery, with the screen flickering and nothing left
to lose, politeness is the first process to close. What remains is a
confession.

This repository turns that final moment into a single line of comedy.
The whole entry fits comfortably inside the competition limit of
120 characters, with room to spare.

## The line

> At 1%, confession: I saw everything you did. That webcam sticker was purely decorative.

That is 87 characters, punctuation and spaces included.

## How it runs

The program is a single TypeScript file, `main.ts`, written for Node 22.
It needs no dependencies and no build step.

Run it like this:

```sh
node main.ts
```

When the `MAKEFUN_OUTPUT_DIR` environment variable is set, the entry is
written to `entry.txt` inside that folder. When the variable is absent,
the program falls back to writing `/output/entry.txt`.

Before anything touches the disk, the line is checked: it must be
between 1 and 120 characters, remain on one line, carry no stray
surrounding spaces, and contain no control or non-ASCII characters.
If any of those checks fail, the program stops with a clear error
instead of producing a malformed entry.

## Why so small

The joke is the deliverable, so the code stays out of its way.
One constant holds the line, one function guards the rules, and one
small main routine writes the file. Anything larger would be asking
a laptop at one percent to do overtime.

## License

Released under the MIT License. See the `LICENSE` file for details.
