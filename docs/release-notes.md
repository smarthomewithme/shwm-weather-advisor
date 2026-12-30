# SHWM Weather Advisor v0.20.0

First public preview release, based on the RC20 frontend tested on Home Assistant. The version is intentionally below 1.0; this is a normal Marketplace update, not a fully mature 1.0 release.

- Animated dashboard weather card and compact native badge with a full forecast popup.
- Visual configuration, live preview, optional local sensors, and native Home Assistant weather as the default source. Node-RED is optional.
- Current measurements fall back to available model data when local sensors are unavailable. The full card identifies model-based readings; the badge stays compact.
- Optional Node-RED forecast engine 1.5 RC12 is unchanged.
- Single version-pinned JavaScript asset, SHA-256 checksum, and original source archive. Existing card and badge type names are unchanged.

Install or update in Home Assistant Marketplace, then reload the browser normally. Marketplace versions the dashboard resource URL automatically; no manual JavaScript download or Developer Tools cache setting is normally required. Already-loaded custom elements cannot be swapped out inside the same open browser tab.

This release passed JavaScript syntax and five offline frontend regression scenarios. The card and badge have also been used on the author's Home Assistant test setup. Marketplace update propagation may take time; a fresh installation and update on every supported frontend version have not been independently verified.
