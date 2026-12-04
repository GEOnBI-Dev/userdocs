---
sidebar_position: 4
title: Embed on a website
---

# Embed a map on a website

Map admins can put a view-only copy of a map on another website. Every embed is protected by an **API key**: without one, the map does not load.

## Create the embed

1. Open **Share → Embed on a website** and click **New embed**.
2. List the websites allowed to show it, for example `https://www.your-site.com`.
3. Choose the layers and display options (title bar, layer list, annotations, legend, initial view).
4. Choose an expiry, from 4 hours to never.
5. Open **Get code** and copy either the **HTML iframe** or the **JavaScript SDK** snippet.

## Add the API key

Both snippets have an empty key placeholder (`YOUR_API_KEY`, or `apiKey: ""`). The website owner replaces it with an API key from **Tenant management → API keys**. The key must:

- include this map (or be an **All maps** key),
- allow the website's domain.

The Share dialog lists the keys that already cover the map. It shows a warning when none does: ask a tenant admin to [add the map to a key](../admin/api-keys.md).

Private maps can be embedded too, because the key controls who can open them.

You can disable, re-time, or delete an embed at any time. Disabling or rotating the key also stops every embed that uses it.

For full details, see the [Developer Portal](https://geonbi-dev.github.io/developerdocs/getting-started/create-embed).
