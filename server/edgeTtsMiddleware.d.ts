import type { IncomingMessage, ServerResponse } from 'node:http';

export function edgeTtsMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void
): Promise<void>;
