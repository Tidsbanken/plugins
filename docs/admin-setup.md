# Tidsbanken Support: setup guide for admins

Tidsbanken Support connects Claude to Tidsbanken's public help content: the help articles in the support centre ([support.tidsbanken.net](https://support.tidsbanken.net)), product news, the webinar list and the public pages on [tidsbanken.no](https://www.tidsbanken.no).

There is nothing to configure.

- **Server address:** `https://api-support.tidsbanken.net/mcp`
- **Sign-in:** none. No account, API key or OAuth.
- **Tools:** `search`, `fetch`, `news` and `webinars`. All four are read-only.
- **Data access:** public content only. The connector cannot see or change anything in your company's Tidsbanken account: no employees, hours, shifts or settings.
- **Language:** the content is in Norwegian. Questions in other languages work, and Claude answers in the language of the question.

Once the connector is enabled, your users need no account and no setup of their own.

## Privacy and terms

See the [privacy statement](../plugins/tidsbanken-support/PRIVACY.md) and the [terms](../plugins/tidsbanken-support/TERMS.md) (in Norwegian). The service is rate limited to keep it available for everyone.

## Help

Tidsbanken customer service: [support@tidsbanken.no](mailto:support@tidsbanken.no)
