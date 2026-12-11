import { Hono } from 'hono'
import { jwk } from 'hono/jwk'

// `hono/jwk` adds `jwtPayload` to `ContextVariableMap` with `declare module`.
// The augmentation must reach `hono` under `moduleResolution: NodeNext` too.
export const app = new Hono().use(jwk({ keys: [], alg: ['RS256'] })).get('/', (c) => {
  const jwtPayload: unknown = c.get('jwtPayload')
  return c.json({ hasPayload: !!jwtPayload })
})
