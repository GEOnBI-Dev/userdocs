---
sidebar_position: 4
title: API keys
---

# API keys

API keys let websites show your maps. Every map embedded on another site needs one, both for embeds created in a map's Share dialog and for developer integrations with the SDK. Keys are managed in **Tenant management → API keys** by users who can edit tenant settings.

Each key is limited to:

- **Allowed domains**: the websites that may use it,
- **Maps**: up to 100 chosen maps (public or private), or **All maps (including maps created later)**,
- **Permissions**: view (always), toggle layers, annotate,
- an optional **expiry**.

:::warning All maps
An All-maps key can open every map in your organization, private ones included, from its allowed domains. Prefer a list of maps unless a site really needs all of them.
:::

The full key is shown only once, when it is created. You can disable, edit, rotate, or delete a key at any time. Disabling or rotating a key stops every website and embed that uses it.

See the [Developer Portal: Create an API key](https://geonbi-dev.github.io/developerdocs/getting-started/create-api-key) for the full walkthrough.
