import type { Provider } from "next-auth/providers"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import Facebook from "next-auth/providers/facebook"
import Twitter from "next-auth/providers/twitter"

type OAuthDefinition = {
  id: "google" | "github" | "facebook" | "twitter"
  clientId: string | undefined
  clientSecret: string | undefined
  provider: Provider
}

const definitions: OAuthDefinition[] = [
  {
    id: "google",
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    provider: Google,
  },
  {
    id: "github",
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    provider: GitHub,
  },
  {
    id: "facebook",
    clientId: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    provider: Facebook,
  },
  {
    id: "twitter",
    clientId: process.env.AUTH_X_ID,
    clientSecret: process.env.AUTH_X_SECRET,
    provider: Twitter,
  },
]

export const enabledOAuthProviderIds = definitions
  .filter(({ clientId, clientSecret }) => Boolean(clientId && clientSecret))
  .map(({ id }) => id)

export const enabledOAuthProviders = definitions
  .filter(({ clientId, clientSecret }) => Boolean(clientId && clientSecret))
  .map(({ provider }) => provider)
