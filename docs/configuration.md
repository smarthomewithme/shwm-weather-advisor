# Configuration

Open the main CONFIG node, not the subflow internals.

| Setting | Meaning |
| --- | --- |
| Home Assistant | Existing HA server configuration |
| Language | auto, pl, en |
| Temperature sensor | Optional outdoor temperature sensor, °C/°F/K |
| Humidity sensor | Optional outdoor humidity sensor, % |
| Pressure sensor | Optional outdoor pressure sensor; supported units are converted to hPa |
| Current weather | Optional existing weather entity for current condition only; do not point to the generated Pogodynka |
| MQTT / HA sensors | Enable discovery and forecast publishing |
| MQTT broker | Existing broker; default placeholder does not connect |
| ICON region | Automatic recommended |
| Extra forecast | Optional comparison, not another independent family |
| Device name | MQTT device name |
| MQTT prefix | Discovery prefix, default homeassistant |

A real MQTT broker selected while MQTT publishing is disabled may still connect; no weather data is published by the disabled engine setting. The flow has a fixed namespace and must not run twice against the same broker namespace. Location/timezone come from HA.

## Card options

The visual editor defaults to an available HA `weather.*` entity. Select Custom for one explicit weather entity or the optional Node-RED engine's `sensor.shwm_weather_forecast` directly. Select individual local sensors only for readings to override, with defaults taken from the chosen source where available. Presets, current/hourly/daily fields and appearance are unchanged. For the standard card use `custom:shwm-weather-card`; for the badge use `custom:shwm-weather-badge`. Both are registered by the same Marketplace resource. Local sensor values take priority when valid; available selected-source values are the fallback. `station_sensors` maps fields to sensor entity IDs; Existing advanced YAML `weather_sources` configurations are retained for legacy compatibility; the normal editor offers Default or Custom only. `card_theme: auto|light|dark`, `scene_mode: auto|day|night`, and `animated` control appearance. The optional `current_fields`, `hourly_fields`, and `daily_fields` arrays choose values independently. See the visual editor for supported fields. Click a daily tile to open a detail dialog with every supported field actually provided by its daily forecast; this does not change the tiles or dashboard dimensions. Local sensors only override current observations, never future days. Missing values are omitted and no additional weather request is made. Local rain detection from a valid configured rain binary sensor (or the matching SHWM rain event) takes precedence in the current condition. Zero means no detected rainfall, not proof of a dry sky. If model rain conflicts with local absence, the card labels the model prediction separately. Optional `rain_sensor: binary_sensor.example` selects an explicit detector.

`weather_source: default` needs no `entity`; `weather_source: custom` uses `entity: weather.example` or `entity: sensor.shwm_weather_forecast`. Existing YAML with an explicit weather entity still works; `forecast_sensor` remains optional in weather-entity mode. For the direct sensor source, its `weather_hourly`, `weather_daily` and `valid_until` attributes supply forecasts and freshness; its `local_sensors` mapping supplies optional live readings when valid. Model data are in °C, km/h, hPa, km and mm. The card uses the current forecast hour and excludes today from the subsequent daily tiles, like the supplied weather template. RC11 engine supplies up to eight calendar days including today, so seven subsequent days are possible with complete data. If fewer days are available the card displays the received count. Set `language: auto|pl|en`, `animated`, `show_hourly`, `show_daily`, `show_details`, `show_consensus`, `hourly_hours` (1–24), `daily_days` (1–7, limited by actual data) and `name`. The hourly strip defaults to a width-adaptive overview of the configured period. Select Every hour to retain all hourly columns and scroll, or Overview to collapse; optional `hourly_view: full` starts in the full mode. The line uses every forecast temperature; compact labels are actual sampled hours, not averaged values. The card follows the HA theme and respects reduced-motion preference. It subscribes to HA forecast updates for weather entities; direct SHWM sensors only use state attributes. Neither sends requests to Open-Meteo.

## MQTT

Forecast attributes are published to `shwm/weather/shwm_weather/forecast_attributes`; HA discovery defaults to `sensor.shwm_weather_forecast`. MQTT command topic: `shwm/weather/shwm_weather/refresh` (payload PRESS). Forecast validity is limited to nine hours after retrieval. The card and optional template check expiry and use local sensors where configured.

## Native weather badge

Use `custom:shwm-weather-badge` in the view's `badges` list, or `custom:shwm-weather-badge-card` in a card grid for a centered pill. Both have a visual editor with badge-only display options and the same weather source, sensor mapping, presets, forecast and appearance settings as the full card. Options: `entity`, optional `forecast_sensor`, `name`, `language`, `animated`, `show_temperature`, `show_condition`, `show_humidity`, `show_pressure`, `show_wind`, `show_tomorrow`. The default shows only the weather icon and temperature. Tomorrow is the daily mean from a fresh SHWM diagnostic sensor. Default `tap_action: {action: popup}`, `hold_action: {action: more-info}`; optional `double_tap_action: {action: navigate, navigation_path: /lovelace/weather}`. Supported actions: popup, more-info, navigate (local path), none. The full-card display options can be set directly in the badge editor or YAML. Legacy `popup_card` overrides remain compatible, and editable nested display options are migrated on visual save. The optional SHWM forecast sensor is available under Custom weather source; it supplies existing diagnostic data, not a separate forecast request. The badge itself does not open a forecast subscription; the modal card subscribes only while mounted and only for weather-entity sources.

## Forecast wind and retired summary (RC10 / RC3)

The card's `show_forecast_wind` defaults to true. Hourly and daily rows show a single wind speed rounded to a whole unit in HA's wind unit; current conditions still show gusts. Daily SHWM values are the arithmetic mean speed and maximum gust, only if every hour of that local day has a valid value. Zero is valid. Missing metrics are omitted. No extra API calls. The old summary MQTT sensor is removed on refresh via an empty retained discovery message; output 1 still generates fresh text on demand. Check references to the retired entity before updating.
