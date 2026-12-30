import { onRequestPost as send } from './functions/api/send.js';
import { onRequestPost as verify } from './functions/api/verify.js';

const routes = { '/api/send': send, '/api/verify': verify };

export default {
  async fetch(request, env) {
    const handler = routes[new URL(request.url).pathname];
    if (handler && request.method === 'POST') return handler({ request, env });
    return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
  }
};
