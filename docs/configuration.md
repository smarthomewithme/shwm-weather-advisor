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

`entity` is required; `forecast_sensor` is optional. Set `language: auto|pl|en`, `animated`, `show_hourly`, `show_daily`, `show_details`, `show_consensus`, `hourly_hours` (1–24), `daily_days` (1–7, limited by actual data) and `name`. The card follows the HA theme and respects reduced-motion preference. It subscribes to HA forecast updates rather than contacting Open-Meteo.

## MQTT

Forecast attributes are published to `shwm/weather/shwm_weather/forecast_attributes`; HA discovery defaults to `sensor.shwm_weather_forecast`. MQTT command topic: `shwm/weather/shwm_weather/refresh` (payload PRESS). Forecast validity is limited to nine hours after retrieval. The template checks expiry and uses local sensors where configured.
