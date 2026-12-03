-- Optional: reply with Cmd+Enter in WezTerm.
-- Terminals never pass Cmd keys to the app inside them, so WezTerm turns
-- Cmd+Enter into Ctrl+Q, which the plugin listens for.
-- Add these lines inside your config.keys = { ... } table.

{ key = 'Enter', mods = 'CMD', action = wezterm.action.SendKey { key = 'q', mods = 'CTRL' } },

-- WezTerm quits on Ctrl+Q by default. Free the key for the plugin
-- (Cmd+Q still quits):
{ key = 'q', mods = 'CTRL', action = wezterm.action.DisableDefaultAssignment },
