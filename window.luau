--!nonstrict
local skins = require("./skins")

-- Tern has no theme-change event, so the window checks the kept dark theme on a short poll.
local POLL_MS = 1500
local applied = nil

-- The toggle, in order: label, theme. OFF goes back to the last non-PULSE dark theme.
local CHOICES = {
	{ id = "amber", label = "AMBER", theme = "dark-pulse-amber" },
	{ id = "lcars", label = "LCARS", theme = "dark-pulse-lcars" },
	{ id = "neon", label = "NEON", theme = "dark-pulse-neon" },
}
local FALLBACK = "dark-gruvbox"

-- Installs the themes (into omp's themes folder, which Tern follows), the reply-pill extension (omp's extensions folder)
-- and fonts (macOS user fonts) from the package, replacing copies that differ, so `tern plugin install` is the whole setup.
-- Once per VM.
local installed = false
local function install(cx)
	if installed then return end
	installed = true
	local home = tern.getenv("HOME")
	if not home then return end
	local omp = cx.settings:get("omp_dir")
	if not omp or omp == "" then omp = home .. "/.omp/agent" end
	omp = omp:gsub("^~", home)
	local function copy(from, dir, name)
		local data = tern.fs.read(from .. "/" .. name)
		local to = dir .. "/" .. name
		if tern.fs.exists(to) and tern.fs.read(to) == data then return false end
		tern.fs.mkdir(dir)
		tern.fs.write(to, data)
		return true
	end
	local ok, err = pcall(function()
		for _, name in tern.fs.list("themes") do copy("themes", omp .. "/themes", name) end
		copy("omp", omp .. "/extensions", "pills.ts")
		local fonts = home .. "/Library/Fonts"
		if not tern.fs.exists(fonts) then return end
		local added = false
		for _, name in tern.fs.list("fonts") do
			if name:match("%.[ot]tf$") and copy("fonts", fonts, name) then added = true end
		end
		if added then cx:toast("info", "PULSE skin fonts installed", "Run `tern restart` once so Tern picks them up.") end
	end)
	if not ok then cx:toast("error", "PULSE skin could not install its themes", tostring(err)) end
end

-- Puts the four widgets in the bar once; removing them afterwards (palette › Edit widgets…) sticks.
local function place(cx)
	if tern.kv.get("placed") then return end
	local bar = cx.settings:get("widgets") or {}
	local have = {}
	for _, w in bar do have[w.id] = true end
	for _, id in { "amber", "lcars", "neon", "off" } do
		if not have["pulse-skin/" .. id] then table.insert(bar, { id = "pulse-skin/" .. id }) end
	end
	cx.settings:set("widgets", bar)
	tern.kv.set("placed", true)
end

local function sync(cx)
	install(cx)
	local ok, err = pcall(place, cx)
	if not ok then tern.log.warn("PULSE skin could not place its toggle: " .. tostring(err)) end
	local name = cx.settings:get("theme_dark")
	local css = skins[name]
	if not css and name then tern.kv.set("previous-theme", name) end
	local key = css and name or false
	if key == applied then return end
	applied = key
	tern.css("skin", css or "")
	tern.chrome.refresh()
end

local function use(cx, theme)
	cx.settings:set("theme_dark", theme)
	sync(cx)
end

for _, c in CHOICES do
	tern.command({ id = c.id, title = "PULSE skin: " .. c.label, icon = "palette", run = function(cx) use(cx, c.theme) end })
end
tern.command({ id = "off", title = "PULSE skin: Off", icon = "palette", run = function(cx)
	use(cx, tern.kv.get("previous-theme") or FALLBACK)
end })

-- The toggle: one bar widget per choice, since Tern 0.9.17 folds every status segment into one "Plugin segments"
-- button whose click opens a menu. They sit in the bottom widget bar (toggle.css styles them).
local function choice(c)
	tern.chrome.widget(c.id, {
		name = "PULSE " .. c.label,
		description = "Switch to the PULSE " .. c.label .. " skin",
		render = function()
			local on = if c.theme then applied == c.theme else not applied
			return { text = c.label, tone = if on then "accent" else "muted", title = "PULSE skin: " .. c.label, command = "plugin.pulse-skin." .. c.id }
		end,
	})
end
for _, c in CHOICES do choice(c) end
choice({ id = "off", label = "OFF" })

local function tick(cx)
	if cx then sync(cx) end
	tern.timer(POLL_MS, tick)
end

-- A plugin reload skips window_start, so the poll starts when the VM loads; window_start only skins a new window at once.
tern.timer(0, tick)
tern.on("window_start", sync)
