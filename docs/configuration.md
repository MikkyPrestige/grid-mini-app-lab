# Configuration

| Variable      | Used by | Values                                 | Set in                                                                     |
| ------------- | ------- | -------------------------------------- | -------------------------------------------------------------------------- |
| `ENVIRONMENT` | Worker  | `development`, `preview`, `production` | `apps/api/wrangler.toml`; the `dev` script overrides it with `development` |

The Worker validates its configuration on every API request. Invalid values return
`500 INVALID_CONFIG` and log the variable names, never their values.

The web app has no environment variables. There are no secrets yet. Production secrets will use
Cloudflare secrets; local ones go in the ignored `apps/api/.dev.vars`. Never commit them.
