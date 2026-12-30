# Changelog

## v0.20.0 — initial public preview

- First regular, versioned GitHub release based on the tested RC20 frontend; no change to rendering, weather selection, sensor logic or the optional RC12 forecast engine.
- Marketplace installs the single bundled frontend JavaScript and versions its dashboard resource URL. Reload the browser normally after install/update; developer cache controls are not standard installation steps.
- Add reproducible release metadata, automated syntax and runtime regression checks, and SHA-256 release asset verification.

## Frontend 1.0 RC20

- Keep the compact badge free of source labels; retain model fallback information in the full card and popup. The weather source and fallback logic are unchanged. Offline rendering regression checks passed.

## Frontend 1.0 RC19

- Identify model fallback when configured local measurements go offline, consistently across card, badge and popup.
- Show available hourly model precipitation as an explicitly labeled forecast when the local rain-event reading is unavailable; preserve measured zero and never substitute a model forecast for the cumulative measured total.
- Reject implausible SHWM station wind readings above the station's supported range, allowing model fallback without affecting other sensors.
- Offline rendering regression checks passed; live HA acceptance pending. Forecast engine RC12 unchanged.

## Frontend 1.0 RC18

- Use the ordinary current-condition label Deszcz / Rain for detected local rainfall, retaining local source attribution and the same rain and wind rules. No added sensor or flow configuration.

## Frontend 1.0 RC17

- Full live animated card preview inside both visual editors, including the native badge and compact badge-card editor. Changes to unsaved daily/hourly fields, appearance and sources immediately affect the actual card. The section opens by default for badges; ordinary card editors can expand it. Shortcut opens it without saving. Closing it disposes forecast subscriptions.
- Valid local wind speed ≥25 km/h or gust ≥40 km/h controls wind effect and supplementary condition text independently of the model sky. Unit conversions, stale data and model fallback are handled. Local rain detection still takes precedence, with model snow and thunderstorms preserved when liquid rain is absent. Card, badge, popup and preview share the condition logic.
- 153 browser assertions passed (95 regression and 58 new), including live preview, daily field changes, animation, both badge variants, subscription cleanup and local weather transitions. RC12 forecast engine unchanged.

## Frontend 1.0 RC16

- Individual sensor selection only; removed the whole-station selector without changing existing mappings or the legacy-flow migration option.
- Optional cardinal wind-direction sensor accepts text such as N, SE and Polish compass directions. Defaults to valid bearing from the local sensor or selected model. Degree readings remain separate.
- Removed the negative rain message; confirmed rain remains visible. Same current-condition rules for card, badge and popup.
- Both badge editors show a real, non-interactive live preview as configuration or HA readings change. Optional direction on the badge itself.
- 142 browser assertions passed, including individual selection, compass parsing and fallback, dry/rain transitions and both badge preview variants. RC12 engine unchanged; live HA acceptance pending.

## Frontend 1.0 RC15 / Engine 1.5 RC12

- Forecast engine and current local sensors are independent; only the card/badge editor maps measurements. The MQTT sensor, namespace, refresh button and output positions are unchanged.
- Direct forecast source never silently imports local overrides. One-step migration of old MQTT sensor mappings is offered before upgrading the engine. New flow has no outdoor entity or extra weather-source settings; on-demand TTS uses model estimates.
- Simpler editor: automatic ready mode, one-step SHWM station mapping, temperature and humidity at the top, remaining sensors in a compact expandable group. Legacy explicit YAML remains supported. Known stale station measurements fall back to the selected source where available.
- 125 browser assertions and 98 engine replay assertions passed; live HA acceptance pending.

## Frontend 1.0 RC14 / Engine 1.5 RC11

- Badge popup no longer repeats the visible landscape title. Accessible dialog title and close button are retained.
- Local detected rain overrides model current conditions and scene. Zero rain means no event detected, not necessarily dry weather: conflicting model rain is indicated separately. Automatic paired SHWM binary sensor, explicitly selectable binary sensor and numeric rain-event fallback; unavailable/stale local readings do not override the model. Forecast values are unchanged.
- Engine requests eight forecast days and computes today plus up to seven future calendar days with full local-day coverage (including DST). Single-family fallback remains labelled; missing days are omitted, not fabricated. When fewer days are available, the frontend displays their count. Existing topics, entity IDs and optional HA template unchanged.
- 114 browser assertions (94 regression + 20 new) and 62 engine replay checks passed. Live model API and HA installation not tested in this release.

## Frontend 1.0 RC13

- Custom weather source accepts the engine's existing `sensor.shwm_weather_forecast` (or another sensor with its hourly/daily forecast and expiry schema) directly in cards and badges. No template weather entity or additional forecast API call required. The source's local sensor mapping is used by default, with card-specific overrides taking priority; expired forecasts are withheld and there is no silent fallback to a different weather provider.
- The example dashboard now uses the sensor; the existing HA weather template is optional and unchanged. Default HA weather selection and existing weather-entity configurations remain supported.
- 126 browser assertions passed (94 regression + 32 direct-source checks), including sensor-only HA, popup, switching sources, expiry, recovery, local overrides and subscription cleanup. Live HA acceptance pending.

## Frontend 1.0 RC12

- Native SHWM Weather Badge now has a visual editor with independent badge metrics and the shared full-card weather source, station sensors, forecast sections, presets and appearance. A centered SHWM Weather Badge (card) variant works in the standard dashboard card picker. Both open the native forecast popup without Mushroom or Browser Mod.
- Optional SHWM forecast diagnostic sensor and hourly overview/full choice are available in the visual editor. Legacy nested popup settings are preserved and editable display settings are migrated on save.
- 122 browser assertions passed (94 regression + 28 badge/editor checks). Engine and Marketplace manifest unchanged. Live HA acceptance pending.

## Frontend 1.0 RC11

- Default hourly overview fits the entire period on the card, adapting to its width. It samples actual hours for labels/columns while retaining all temperatures in the curve. First and last hours included, no invented averages. Every hour / Overview switches between views; `hourly_view: full` is optional YAML.
- 162 browser assertions passed (94 regression + 68 overview/detail checks). No engine, weather template or installer changes; live HA acceptance pending.

## Frontend 1.0 RC10

- Click or keyboard-activate any daily tile to open a compact, responsive detail dialog with the selected weather entity’s available daily forecast fields. Previous/next navigation, Escape/backdrop close, local timezone, missing data omitted and zero values preserved. The daily display selection controls the tiles, not the complete detail view.
- 46 px hourly chart (previously 64 px), thinner smooth temperature trace and quieter fill; all configured hours and values retained.
- 195 browser assertions passed (94 regression, 51 responsive-layout, 50 day-detail and graph checks). No engine, YAML or Marketplace manifest changes; live HA acceptance pending.

## Frontend 1.0 RC9

- Compact responsive layout: lower animated landscape, three-column readings on phones, side-by-side scene and readings on wider cards, smaller forecast chart and five-day strip. All existing selectable fields and sensor mappings retained.
- Current weekday and date in the landscape using HA timezone. Removed the redundant current-conditions heading and visible HA-weather source labels; local readings remain marked and source details available to assistive technology or on hover.
- 145 browser assertions passed (94 regression + 51 layout checks). The full example is 42% shorter at 390 px and 50% shorter at 840 px than RC8. No changes to engine or weather template. Live RC9 appearance acceptance pending.

## Frontend 1.0 RC8

- Default weather source automatically selects an available Home Assistant weather entity; no hardcoded placeholder, no second installation. Shows a clear message if none is available.
- Custom chooses one explicit `weather.*` entity (including an optional Node-RED weather template). The additional-model editor panel is removed. Legacy YAML configurations with explicit sources remain compatible.
- Per-reading default/override selections are directly visible, including cloud coverage and visibility; unsupported readings are not invented. Existing display presets and appearance retained.
- 94 browser assertions passed, including unavailable and late-arriving sources, default/custom transitions, sensor reset, and existing configurations. Live HA acceptance pending.

## Frontend 1.0 RC7

- Marketplace installs the complete animated card and badge in one module, with the canonical existing card/badge types and compatibility aliases for RC7 preview configurations.
- Visual editor with Compact, Standard and All data presets, individually selectable forecast and current fields, optional station/sensor mapping, HA weather fallbacks, and theme/animation settings.
- Existing RC10 engine and weather template unchanged. 79 browser assertions passed, including compatibility registration and legacy configuration. Live HA installation acceptance pending.

## Frontend 1.0 RC4

- Simplify hourly and daily forecasts: one wind speed value per period, rounded to whole units.
- Keep gusts in current conditions and preserve all wind data in the engine and weather entity.
- No Node-RED or YAML changes required. Synthetic HTML and registration checks passed; live HA visual acceptance pending.


## Engine 1.5 RC10 / frontend 1.0 RC3

- Retire redundant MQTT summary sensor and duplicate cached report text; on-demand TTS/PUSH unchanged.
- Clear only retired summary discovery and its legacy MQTT topics on refresh.
- Daily wind: full-day average speed and maximum gust, missing values omitted; existing hourly wind preserved.
- Display hourly and daily wind speed/gusts in the card and popup; `show_forecast_wind` defaults on.
- Existing corrected weather template unchanged. Synthetic engine and JS registration checks passed; live HA acceptance pending.


## Frontend 1.0 RC2 — native weather badge

- Same HACS resource now registers the existing full card and a compact native Lovelace badge.
- Animated weather icon, optional condition, humidity, pressure, wind and tomorrow's mean from fresh SHWM diagnostics.
- Tap opens full card popup, hold opens more-info, optional double tap navigates; native dialog, keyboard and reduced-motion support.
- Add badge example and update complete Sections dashboard. Engine RC9 and weather template unchanged.
- Live HACS/HA badge and popup acceptance pending.


## Initial public preview — 2026-12-06

- Engine 1.5 RC9: preserved the owner-tested weather consensus and message code; public export removes unrelated notification subflow and phone action, clears optional local sensors, uses generic config nodes and remaps Node-RED IDs.
- Template: trigger-based weather entity preserving Pogodynka name and unique ID; MQTT forecast attributes and optional local measurements.
- Card 1.0 RC1: original standalone JS, distributed under a repository-matching filename for HACS.
- Dashboard 1.0 RC1: full Sections dashboard example and standalone card YAML.
- Documentation: default-branch HACS custom repository installation and manual installation.
- This is a preview, not a tagged stable release. Public export and HACS installation still need live testing.
