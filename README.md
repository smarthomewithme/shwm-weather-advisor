# SHWM Weather Advisor

Multi-model weather forecasting for Home Assistant, Node-RED and an animated Lovelace dashboard. A [Smart Home With Me](https://smarthomewithme.com/) project.

**Preview / release candidate:** engine 1.5 RC9 · animated card and badge 1.0 RC2 · dashboard example 1.0 RC2. The engine has been used successfully in the author's Home Assistant. The public export and HACS installation still require an independent end-to-end installation test.

## Downloads

| Component | Download |
| --- | --- |
| Node-RED flow (RC9) | [JSON](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/node-red/shwm-weather-advisor.json) |
| Template weather entity | [YAML](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/home-assistant/weather-template.yaml) |
| Animated weather card + badge (RC2) | [JavaScript](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/dist/shwm-weather-advisor.js) |
| Single card configuration | [YAML](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/home-assistant/card-example.yaml) |
| Weather badge configuration | [YAML](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/home-assistant/badge-example.yaml) |
| Complete dashboard example | [YAML](https://raw.githubusercontent.com/smarthomewithme/shwm-weather-advisor/main/home-assistant/dashboard.yaml) |

## What it does

- AIFS and DWD ICON temperature consensus. ICON-EU takes precedence over ICON Global per available hour, so ICON is one family, not two independent votes.
- Five calendar days including today, with hourly temperatures. The supplied HA template exposes up to four following days and 24 hours.
- Weather conditions, precipitation, humidity, pressure, wind and visibility from Open-Meteo Best Match, not a consensus of those parameters.
- Optional local HA temperature, humidity and pressure sensors with model fallback.
- Auto-location and timezone from HA; English or Polish messages.
- On-demand plain-text weather messages, no automatic unsolicited notifications or heating control.
- Optional MQTT discovery for the forecast sensor and diagnostics.
- Animated SVG weather icons, scrollable hourly chart, daily forecasts and optional diagnostic display. No external frontend library.

## Quick installation

### 1. Engine

Install Node-RED and `node-red-contrib-home-assistant-websocket` (the exported flow declares 0.80.3). The author's environment used Node-RED 5.0.9. Internet access is required for Open-Meteo. Import the JSON into Node-RED. Open **SHWM Weather — CONFIG**, select your HA server, choose language and optionally enter outdoor sensor entity IDs. Leave those fields blank to use model values. For MQTT, enable **MQTT / HA sensors** and select your existing broker. MQTT integration and discovery must be enabled in Home Assistant. Only one engine instance per MQTT namespace.

Deploy. Click **Refresh now** and check the lower debug output for status and source errors. Click **Get weather message** for the upper output (`msg.payload` is text). Wire it to your own notification or TTS flow; no notifier is bundled. A refresh does not send a user-facing message. The engine refreshes every six hours, with retry/date-rollover logic.

### 2. Weather entity (optional, required for the supplied dashboard)

Check that `sensor.shwm_weather_forecast` has state `ready` and forecast attributes. Back up your HA YAML. Merge [weather-template.yaml](home-assistant/weather-template.yaml) as a list item under your existing `template:` key, or into the included templates file. Never add a duplicate `template:` key or duplicate `unique_id: pogodynka`. The file preserves `weather.pogodynka` when replacing the author's previous template. If HA assigns another entity ID, adjust the card/dashboard accordingly. Check configuration and reload template entities or restart HA.

### 3. Card via HACS (custom repository)

In HACS, open the menu → **Custom repositories** → add `https://github.com/smarthomewithme/shwm-weather-advisor` as **Dashboard** (older versions: Lovelace / Plugin). Download SHWM Animated Weather Card from the default branch. Reload the browser. HACS installs only the JS card; it does not install Node-RED, MQTT or YAML.

Manual alternative: download [the JS file](dist/shwm-weather-advisor.js), put it in `/config/www/shwm-weather-advisor.js`, register `/local/shwm-weather-advisor.js?v=1.0-rc2` as a JavaScript module in dashboard resources, and refresh. Do not register both copies. HACS installation has not yet been live-tested.

### 4. Add a card or a complete dashboard

Paste the contents of [card-example.yaml](home-assistant/card-example.yaml) into a manual card. For a separate dashboard, create an empty dashboard and use its raw configuration editor to paste [dashboard.yaml](home-assistant/dashboard.yaml). Do not overwrite an existing dashboard without a backup. The card can also use another HA weather entity that supports daily/hourly forecasts; the SHWM diagnostic sensor is optional.

```yaml
type: custom:shwm-weather-card
entity: weather.pogodynka
forecast_sensor: sensor.shwm_weather_forecast
name: Weather
language: auto
animated: true
show_hourly: true
show_daily: true
show_details: true
show_consensus: true
hourly_hours: 24
daily_days: 5
```

See [configuration](docs/configuration.md), [troubleshooting](docs/troubleshooting.md) and [changelog](CHANGELOG.md).

## Data and privacy

Open-Meteo receives HA latitude/longitude and forecast requests. No personal sensor readings are sent to the weather API by this flow. MQTT forecast attributes include configured local sensor entity IDs; keep your broker private and use normal HA authentication. Forecast agreement is not a calibrated accuracy or confidence guarantee. Both temperature families share the same Open-Meteo delivery endpoint, so an API outage can affect both. Current model values are estimates, not physical measurements. Do not rely on this project for emergency weather warnings.

Source attribution: [Open-Meteo](https://open-meteo.com/), [ECMWF](https://www.ecmwf.int/), [DWD](https://www.dwd.de/). The public free API is intended for non-commercial use subject to Open-Meteo's current terms and limits; the MIT code license does not override data/API terms.

## License

MIT — see [LICENSE](LICENSE).

## Native weather badge (frontend RC2)

The same HACS JavaScript resource registers `custom:shwm-weather-card` and `custom:shwm-weather-badge`. No extra resource, Mushroom, or Browser Mod is needed. In a dashboard view, add a badge (not a card), select SHWM Weather Badge or use YAML:

```yaml
type: custom:shwm-weather-badge
entity: weather.pogodynka
forecast_sensor: sensor.shwm_weather_forecast
language: auto
animated: true
show_temperature: true
show_condition: false
show_humidity: false
show_pressure: false
show_wind: false
show_tomorrow: false
tap_action:
  action: popup
hold_action:
  action: more-info
```

Tap opens the existing full card in a native modal; hold opens HA more-info. Keyboard activation opens the popup, and Escape closes it. An optional `double_tap_action` can navigate to a dashboard path. Tomorrow shows the SHWM forecast's daily mean when a fresh diagnostic sensor is provided, otherwise a dash. Optional `popup_card` settings configure the card's hourly/daily sections. See [badge example](home-assistant/badge-example.yaml). For existing HACS installations, update repository information and redownload `main`, then refresh the browser. RC2 is not a tagged release and the badge still needs a live HA UI test.
