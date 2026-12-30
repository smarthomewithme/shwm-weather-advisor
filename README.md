# SHWM Weather Advisor

Multi-model weather forecasting for Home Assistant, Node-RED and an animated Lovelace dashboard. A [Smart Home With Me](https://smarthomewithme.com/) project.

**Public preview v0.20.0:** animated card and badge (built from RC20) · optional forecast engine 1.5 RC12. The compact badge stays clean; source attribution remains in the full card. Offline rendering regression checks passed. [GitHub Releases](https://github.com/smarthomewithme/shwm-weather-advisor/releases).

## Install the card

[Open in Home Assistant Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=smarthomewithme&repository=shwm-weather-advisor&category=plugin)

1. Open the repository in Home Assistant Marketplace and install the latest version. Marketplace installs both the weather card and badge from the same JavaScript module and registers the dashboard resource when resources are UI-managed.
2. Reload the browser normally after installing or updating; Marketplace versions its resource URL automatically. Edit a dashboard, add **SHWM Weather Advisor**, leave Weather set to **Default — Home Assistant**, then save. For Node-RED Weather Advisor, select **Custom** and choose `sensor.shwm_weather_forecast` directly. For another weather integration, choose its `weather.*` entity. If using the Default source and no weather entity is available, add an integration such as Met.no.
3. Optionally select an individual outdoor sensor to override each default reading in the visual editor. Choose one of three presets or customize individual conditions, hourly and daily fields.

No extra JavaScript download or Node-RED installation is required. Existing `custom:shwm-weather-card` and `custom:shwm-weather-badge` configurations retain their names; RC7 preview types are also accepted. Remove duplicate manually installed preview resources before reloading. On HA versions before 2026.11, add this repository in HACS as Dashboard (Lovelace/Plugin on older releases). If dashboard resources are managed in YAML, follow the Marketplace repair instructions.

### Optional advanced downloads

| Component | Download |
| --- | --- |
| Node-RED flow (RC12) | [JSON](node-red/shwm-weather-advisor.json) |
| Template weather entity | [YAML](home-assistant/weather-template.yaml) |
| Single card configuration | [YAML](home-assistant/card-example.yaml) |
| Weather badge configuration | [YAML](home-assistant/badge-example.yaml) |
| Complete dashboard example with optional engine | [YAML](home-assistant/dashboard.yaml) |

## What it does

- AIFS and DWD ICON temperature consensus. ICON-EU takes precedence over ICON Global per available hour, so ICON is one family, not two independent votes.
- Up to eight calendar days including today, with hourly temperatures. The card and optional HA template expose up to seven following days (when complete model data are available) and 24 hours.
- Weather conditions, precipitation, humidity, pressure, wind and visibility from Open-Meteo Best Match, not a consensus of those parameters.
- Optional local HA sensors, configured exclusively in the card or badge editor, with available model values as fallback. When all configured local measurements are unavailable, the full card identifies the model source (including the badge popup). Hourly model precipitation is explicitly labeled as forecast, never a measured rain total; valid local zero readings remain authoritative.
- Auto-location and timezone from HA; English or Polish messages.
- On-demand plain-text weather messages, no automatic unsolicited notifications or heating control.
- Optional MQTT discovery for the forecast sensor and diagnostics.
- Animated SVG weather icons, slim, width-adaptive hourly temperature overview, tappable daily forecasts and optional diagnostic display. Tap any day for an independent forecast detail dialog, including all available daily model fields, without expanding the dashboard. No extra API calls or external frontend library.

## Optional forecast engine

### 1. Engine

Install Node-RED and `node-red-contrib-home-assistant-websocket` (the exported flow declares 0.80.3). The author's environment used Node-RED 5.0.9. Internet access is required for Open-Meteo. Import the JSON into Node-RED. Open **SHWM Weather — CONFIG**, select your HA server, leave technical options at their defaults. Location, timezone and default language come from HA. No local sensor entity IDs are configured in the engine. For MQTT, enable **MQTT / HA sensors** and select your existing broker. MQTT integration and discovery must be enabled in Home Assistant. Only one engine instance per MQTT namespace.

Deploy. Click **Refresh now** and check the lower debug output for status and source errors. Click **Get weather message** for the upper output (`msg.payload` is text). Wire it to your own notification or TTS flow; no notifier is bundled. Messages describe model estimates, not live local sensor readings. A refresh does not send a user-facing message. The engine refreshes every six hours, with retry/date-rollover logic.

### 2. Select the sensor directly in the card or badge

Check that `sensor.shwm_weather_forecast` has state `ready` and forecast attributes. In the card or badge editor choose **Custom**, then select the forecast sensor itself. Its hourly/daily forecast and model diagnostics are used directly. In the card editor, optionally select your own temperature or humidity sensor; expand More sensors for other readings. Select only the individual sensors you want, regardless of station brand. Unassigned fields use the selected source where available. No `weather.*` template, HA restart or additional subscription is needed. The supplied dashboard also uses the sensor directly. Expired forecasts are not shown.

### 3. Optional weather entity for other applications

If you also want a native HA `weather.*` entity for other cards or automations, the existing [weather-template.yaml](home-assistant/weather-template.yaml) is still supported. Back up HA YAML, merge it into the existing template list, avoid duplicate `template:` keys or `unique_id: pogodynka`, check configuration and reload templates. Existing users can keep `weather.pogodynka`; select it under Custom if preferred. The diagnostic sensor is still supported for weather-entity mode.

For a separate dedicated dashboard, create an empty dashboard and use its raw configuration editor to paste [dashboard.yaml](home-assistant/dashboard.yaml). Avoid overwriting an existing dashboard. See [configuration](docs/configuration.md), [troubleshooting](docs/troubleshooting.md) and [changelog](CHANGELOG.md).

## Data and privacy

Open-Meteo receives HA latitude/longitude and forecast requests. No personal sensor readings are sent to the weather API by this flow. Current local sensor entity IDs are stored in the user's card configuration, not published by the forecast engine; keep MQTT private and use normal HA authentication. Forecast agreement is not a calibrated accuracy or confidence guarantee. Both temperature families share the same Open-Meteo delivery endpoint, so an API outage can affect both. Current model values are estimates, not physical measurements. Do not rely on this project for emergency weather warnings.

Source attribution: [Open-Meteo](https://open-meteo.com/), [ECMWF](https://www.ecmwf.int/), [DWD](https://www.dwd.de/). The public free API is intended for non-commercial use subject to Open-Meteo's current terms and limits; the MIT code license does not override data/API terms.

## License

MIT — see [LICENSE](LICENSE).

## Native weather badge

The same Marketplace JavaScript resource registers `custom:shwm-weather-card` and `custom:shwm-weather-badge`. No extra resource, Mushroom, or Browser Mod is needed. In a dashboard view, add a badge and select **SHWM Weather Badge**. To place the same centered pill within the card grid, select **SHWM Weather Badge (card)** instead (`custom:shwm-weather-badge-card`). Both share a visual editor with a live badge preview and a collapsible **Live full card preview**: choose the badge metrics, Default or Custom weather source, a single forecast source, individual local overrides, popup forecast sections and appearance. No Browser Mod or Mushroom dependency. Optional YAML:

```yaml
type: custom:shwm-weather-badge
weather_source: custom
entity: sensor.shwm_weather_forecast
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

Tap opens the existing full card in a native modal; hold opens HA more-info. Keyboard activation opens the popup, and Escape closes it. An optional `double_tap_action` can navigate to a dashboard path. Tomorrow shows the SHWM forecast's daily mean when a fresh diagnostic sensor is provided, otherwise a dash. The visual editor configures the popup's hourly/daily/current sections directly. Existing nested `popup_card` settings remain compatible. See [badge example](home-assistant/badge-example.yaml). Add the badge from your dashboard's badge picker; the YAML above is optional.

## RC12 engine / RC16 frontend upgrade

First update the Marketplace frontend and open the editor for each existing card or badge. If an old direct forecast source contains legacy local sensor mappings, use **Copy sensors to card** and save; verify your individual sensor choices before changing the flow. Then back up the old flow, disable the old instance and import the new RC12 flow (do not run duplicate engines). Select HA server, enable MQTT and select the broker, retaining any custom MQTT prefix or device name, then Deploy and Refresh now. Optional TTS now uses model estimates only. The engine requests up to eight forecast days and computes today plus up to seven complete future days. The existing MQTT sensor namespace and weather template are unchanged. If a provider returns fewer complete days, the frontend shows the available count rather than inventing days.

The local rain detector (automatically paired with SHWM station Rain Event when available, or selected explicitly in the card editor) controls observed rain in the card and badge. A zero tipping count is not proof of dry weather: conflicting model rain does not change the future forecast, while the current view shows the neutral cloudy scene without a negative rain message. Forecasts themselves remain unchanged. An available local anemometer controls the wind effect: wind speed ≥25 km/h or gust ≥40 km/h adds the wind effect independently of the model's sky and precipitation. These are display thresholds, not warnings. With no valid local wind reading, the model's wind condition is used. Snow and thunderstorms from the model remain visible when a local rain detector does not detect liquid rainfall. The popup title is shown only once on the landscape; the close button and accessible dialog name remain.

## RC10 / frontend RC3 upgrade

Disable the old flow before importing RC10. The next MQTT refresh removes the obsolete `sensor.shwm_weather_summary` by publishing an empty retained discovery message and clearing its old topics. Check any automations referencing that sensor before upgrading. Text notifications are still generated on demand on output 1. Hourly wind speed and gusts come from Best Match; daily wind is the arithmetic mean of all available hourly speeds for a complete day, and daily gust is the maximum of the complete set of hourly gusts. Missing hours suppress the corresponding daily metric rather than inventing zero. The corrected weather template (commit 711b7b3 or newer) already forwards these forecast fields; no replacement required if installed. Update the installed card through Marketplace (or HACS on older HA) and refresh the browser. Forecast wind display defaults on; set `show_forecast_wind: false` to hide it. This update has synthetic tests, not live HA acceptance.

### Frontend RC4

The hourly overview fits the whole configured period in the available card width. It labels a selection of actual model hours (including the first and last) while the temperature curve retains every hourly point. Values are not averaged. Choose Every hour to see every reading in the full scrollable strip, or Overview to return. YAML `hourly_view: full` starts in full mode. Daily forecast strips show the configured fields (wind speed rounded to a whole unit by default). Tap a day to see the full daily forecast from the selected weather source, including available gusts, humidity, wind direction, rain, pressure, feels-like temperature, dew point, clouds, UV and other supported values. Unsupported fields are omitted; current station observations never populate future predictions. Use Previous/Next or close the dialog to return to the compact card.
