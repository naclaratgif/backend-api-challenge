import env from '#start/env'

export default {
  appKey: env.get('APP_KEY') as string,
  http: {
    allowMethodSpoofing: false,
    trustProxy: false,
    forceContentNegotiationTo: 'application/json',
  },
}
