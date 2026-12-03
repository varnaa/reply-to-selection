import type { Register } from 'claude-code'

// Select text in the chat, then press Cmd+Enter or Ctrl+Q (or click the button above the
// prompt): the selection lands in the prompt as "> " quote lines.
async function reply($: any) {
  const selected = await $.ui.selection()
  const text = selected?.text?.trim()
  if (!text) {
    $.ui.toast('Select some text in the chat first')
    return
  }
  const quote = text.split('\n').map((line: string) => `> ${line}`).join('\n')
  await $.prompt.fill({ text: `${quote} -- `, mode: 'insert' })
}

export const register: Register = on => {
  on('ui.key', { component: 'Prompt' }, async ($, e, next) => {
    if (e.ctrl && e.key === 'q') {
      await reply($)
      return {}
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Button key="reply" label="↩ Reply" onPress={() => reply($)} />
        <Text dimColor> select text, then ⌘ Enter</Text>
      </Box>
    )
  })
}
