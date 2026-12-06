# Changelog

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
