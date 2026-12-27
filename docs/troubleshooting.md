# Troubleshooting

- **No available HA weather entity:** Default selects an available weather entity automatically. If none exists or all are unavailable, add or repair a weather integration such as Met.no. For a specific source choose Custom and its `weather.*` entity or the SHWM forecast sensor directly. Ordinary sensors without forecast arrays are not offered.

- **No upper-output message:** click Refresh now first; check lower debug, then Get weather message. Connect the upper output to a notifier accepting plain-text payloads.
- **No MQTT forecast sensor:** ensure the HA MQTT integration and discovery are enabled; select the right broker in CONFIG, enable MQTT, deploy and refresh. Check broker and lower debug errors. If HA used a different entity ID, select the actual sensor in the card or badge.
- **Pogodynka unavailable:** check forecast sensor state, valid_until and weather_hourly attributes. Ensure HA time and location are correct. For sensor mode no template is required; if using the optional weather entity, verify its template configuration. Local readings are configured separately in the card.
- **Custom element not found:** confirm the Marketplace installation completed, reload the browser and avoid duplicate manually registered resources. If resources are managed in YAML, use the Marketplace repair instructions to set the module path.
- **Fewer days than expected:** the original RC10 engine computes five days including today, so four future days are available. Update to engine RC12, which computes today plus up to seven full future days. Missing/incomplete model hours may still reduce coverage; the card displays the real available count.
- **Different model temperatures:** agreement is diagnostic only; not a confidence guarantee. ICON Global is the fallback to ICON-EU. Single-family and cached forecasts are degraded.
- **Wrong current temperature:** check optional sensor entity IDs, states and units. Blank or invalid sensors fall back to model data.
- **API outage:** all forecast models use Open-Meteo; stale data must not be interpreted as current. Internet connectivity is required.

For issues include HA and Node-RED versions, engine/card version, sanitized debug status, and steps to reproduce. Never post credentials, coordinates, broker details or private entity data.

- **Badge not found:** update the repository in Marketplace (HACS on older HA), reload the browser and add `custom:shwm-weather-badge` under the view's badges or `custom:shwm-weather-badge-card` in the cards grid. Remove any older manually registered copy of the same JavaScript resource to avoid double registration.
- **Tomorrow shows a dash:** select a fresh SHWM sensor directly or set `forecast_sensor` for weather-entity mode. The badge does not invent a daily mean from a daily high/low forecast.

- **Text wind direction is not listed:** select More sensors → Wind direction (N, E, S, W), not the separate degree-bearing field. Unitless sensors with recognized compass states or direction identifiers are offered; missing/invalid readings fall back to valid bearing where available. To show it on the badge, select Wind direction in On the badge. The editor previews the actual badge.

- **Cannot see the expanded badge while editing:** expand Live full card preview under What to show in the popup, or use the preview shortcut. No Save is necessary. A weather provider must supply forecast data for the real preview to show it.
