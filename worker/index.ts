// No account identifiers, secrets, enquiry database or email bindings are required.
interface Env { ASSETS: { fetch(request: Request): Promise<Response> } }
export default { fetch(request: Request, env: Env) { return env.ASSETS.fetch(request) } }
