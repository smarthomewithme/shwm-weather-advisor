# Weather Advisor RC7 preview
This is a manual test preview, not the current Marketplace release. It does not replace the ordinary card or update existing dashboards.
1. Download shwm-weather-advisor-rc7.js and copy it to /config/www/ in Home Assistant.
2. Add /local/shwm-weather-advisor-rc7.js?v=1 to dashboard resources as a JavaScript module.
3. Refresh, add SHWM Weather Advisor RC7 Preview, choose an existing weather entity, save. For manual YAML use card-example.yaml (replace weather.forecast_home with your own weather entity).
4. Optional: select the detected SHWM station or individual sensors. Use presets and checkboxes to control fields; weather provider availability determines actual forecast data.
5. The optional weather engine remains 1.5 RC10. The full dashboard example needs that engine and its template weather entity. Create a separate empty dashboard before using it.
The standalone HTML uses sample data. No API credentials, personal sensors or paid weather service are required by the card.
Browser checks: 75 passed. Live HA acceptance pending. Remove only the preview card and resource to roll back.
