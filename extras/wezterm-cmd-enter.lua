-- Reply with Cmd+Enter in WezTerm.
--
-- Terminals do not pass Cmd keys to the program inside them, so WezTerm
-- sends Ctrl+Q instead, which the mod listens for.
-- Add these lines inside your config.keys = { ... } table.

{ key = 'Enter', mods = 'CMD', action = wezterm.action.SendKey { key = 'q', mods = 'CTRL' } },

-- WezTerm quits on Ctrl+Q by default. This frees the key. Cmd+Q still quits.
{ key = 'q', mods = 'CTRL', action = wezterm.action.DisableDefaultAssignment },
