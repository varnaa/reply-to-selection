# Reply to selection

**Reply to one line of Claude's answer, from the terminal.**

Claude Desktop lets you highlight part of an answer and reply to it. Claude Code in the terminal doesn't. This mod adds it.

![Select text, press a key, reply](docs/demo.gif)

1. Select any text in Claude's answer with your mouse.
2. Press **Ctrl+Q**, or click **↩ Reply** above the prompt.
3. The text lands in your prompt as a quote, with the cursor ready after it:

```
> Payment is due 30 days after delivery. -- █
```

Type your question and send. Claude knows exactly which part you mean.

## Install

In Claude Code:

```
/plugin marketplace add varnaa/reply-to-selection
/plugin install reply-to-selection@reply-to-selection
```

Restart Claude Code. You'll see **↩ Reply** above the prompt.

## Requirements

- Claude Code with mods support (tested on 2.1.334).
- The fullscreen layout, where Claude Code tracks what you select with the mouse. If you see "Jump to bottom" while scrolling, you're in it.

## Optional: Cmd+Enter in WezTerm

Terminals don't pass Cmd keys to the app inside them. If you use WezTerm, [two lines in your config](extras/wezterm-cmd-enter.lua) turn Cmd+Enter into the reply key. They also stop WezTerm quitting on Ctrl+Q, which it does by default. Cmd+Q still quits.

## How it works

About 40 lines in [`register.tsx`](plugins/reply-to-selection/hooks/register.tsx). The mod reads your last mouse selection with `$.ui.selection()`, turns each line into a `>` quote, and puts it in your draft with `$.prompt.fill()`. It sends nothing anywhere and stores nothing.

## Similar projects

Other people have built their own take on this, and you might prefer one of them:

- [vakovalskii/quote-reply](https://github.com/vakovalskii/quote-reply): button above the prompt and a `/reply` command.
- [DiegoHermosilloP/reply-quote](https://github.com/DiegoHermosilloP/reply-quote): stacked quotes and token estimates.
- [vadegg/claude-cli-reply](https://github.com/vadegg/claude-cli-reply): a clipboard-based hotkey.
- [daniel7an/herdr-quote-reply](https://github.com/daniel7an/herdr-quote-reply): the same idea for herdr panes.

This one aims for the fewest keystrokes: one key, and the cursor waits on the quote's own line.

## Licence

MIT. Made by [Varnaa](https://houseofvarnaa.com).
