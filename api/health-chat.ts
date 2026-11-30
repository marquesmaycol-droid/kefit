import type {IncomingMessage, ServerResponse} from 'node:http';
import {runHealthChat, type HealthChatRequestBody} from '../server/geminiChat.ts';

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (data: unknown) => void;
}

async function readJsonBody(req: VercelLikeRequest): Promise<HealthChatRequestBody> {
  if (req.body && typeof req.body === 'object') {
    return req.body as HealthChatRequestBody;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as HealthChatRequestBody;
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw) as HealthChatRequestBody;
  } catch {
    return {};
  }
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({error: 'Método no permitido'}));
    return;
  }

  const body = await readJsonBody(req);
  const result = await runHealthChat(body);

  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result.payload));
}
