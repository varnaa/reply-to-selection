# Reply to selection

A Claude Code mod that lets you reply to part of Claude's answer in the terminal. Select the text, press Ctrl+Q, and it goes into your prompt as a quote with the cursor after it.

![Selecting a line in Claude's answer and replying to it](docs/demo.gif)

The demo presses Cmd+Enter in WezTerm ([see below](#cmdenter-in-wezterm)). In any terminal, Ctrl+Q does the same.

## What it does

**Quotes what you selected.** Select any text in Claude's answer with the mouse, then press **Ctrl+Q** or click **↩ Reply** above the prompt. The text goes into your prompt like this, and you type your reply where the cursor is:

```
> Payment is due 30 days after delivery. -- does this cover licences too?
```

**Keeps several lines together.** A selection of three lines becomes three `>` lines. The reply goes after the last one.

**Stays local.** It reads your selection and writes to your prompt. It sends nothing and saves nothing.

## Install

In Claude Code, run:

```
/plugin marketplace add varnaa/reply-to-selection
/plugin install reply-to-selection@reply-to-selection
```

Then restart Claude Code. The **↩ Reply** button appears above the prompt.

**Needs** the fullscreen layout of Claude Code, where it tracks mouse selection. If scrolling up shows a **Jump to bottom** button, you are in it. Tested on Claude Code 2.1.335.

## Cmd+Enter in WezTerm

Terminals do not pass Cmd keys to the program inside them. In WezTerm, [two lines in your config](extras/wezterm-cmd-enter.lua) make Cmd+Enter send Ctrl+Q. They also stop WezTerm from quitting on Ctrl+Q, which it does by default. Cmd+Q still quits.

## Where to start reading

All the code is in [`plugins/reply-to-selection/hooks/register.tsx`](plugins/reply-to-selection/hooks/register.tsx), under 60 lines. `quoteSelectionIntoPrompt` reads the last mouse selection with `$.ui.selection()` and writes the quote with `$.prompt.fill()`. The `ui.key` hook handles Ctrl+Q. The `ui.render` hook draws the Reply button.

## Similar projects

Other mods that do this:

- [vakovalskii/quote-reply](https://github.com/vakovalskii/quote-reply) adds a `/reply` command as well as a button.
- [DiegoHermosilloP/reply-quote](https://github.com/DiegoHermosilloP/reply-quote) stacks several quotes and estimates tokens.
- [vadegg/claude-cli-reply](https://github.com/vadegg/claude-cli-reply) works through the clipboard with a hotkey.
- [daniel7an/herdr-quote-reply](https://github.com/daniel7an/herdr-quote-reply) does it for herdr panes.

This one uses a single key and keeps your reply on the same line as the quote.

## Licence

MIT. By [Varnaa](https://houseofvarnaa.com).
