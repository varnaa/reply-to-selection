import type { Hook, Register } from 'claude-code'

// The handle every hook receives as its first argument.
type ClaudeCode = Parameters<Hook<'ui.key'>>[0]

// Ctrl+Q arrives as the character "q" with ctrl held.
const REPLY_KEY = 'q'

// Text placed after the quote. The cursor ends up right after it,
// so the reply is typed on the same line as the quote.
const QUOTE_END = ' -- '

// Turns the person's last mouse selection into "> " lines and puts
// them in the prompt at the cursor. Shows a short notice when nothing
// is selected.
async function quoteSelectionIntoPrompt($: ClaudeCode) {
  const selection = await $.ui.selection()
  const selectedText = selection?.text.trim()

  if (!selectedText) {
    $.ui.toast('Select some text in the chat first')
    return
  }

  const quotedLines = selectedText
    .split('\n')
    .map((line: string) => (line ? `> ${line}` : '>'))
    .join('\n')

  await $.prompt.fill({ text: quotedLines + QUOTE_END, mode: 'insert' })
}

export const register: Register = on => {
  // The keyboard shortcut. Every other key goes on to Claude Code.
  on('ui.key', { component: 'Prompt' }, async ($, keyPress, next) => {
    if (keyPress.ctrl && keyPress.key === REPLY_KEY) {
      await quoteSelectionIntoPrompt($)
      // An empty answer tells Claude Code the key was handled here.
      return {}
    }
    return next(keyPress)
  })

  // The Reply button, in the row above the prompt.
  on('ui.render', { component: 'AbovePrompt' }, async ($, render, next) => {
    if (render.props.hasSurvey) {
      return next(render)
    }

    const { Box, Button, Text } = $.ui.resolve(render)

    return (
      <Box>
        <Button key="reply" label="↩ Reply" onPress={() => quoteSelectionIntoPrompt($)} />
        <Text dimColor> select text, then Ctrl+Q</Text>
      </Box>
    )
  })
}
