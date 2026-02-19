import http, { createServer, IncomingMessage, ServerResponse } from 'http';
import { requestHandler } from './helpers/requestHandler';

/**
 * User API Server
 *
 */
const server: http.Server = createServer(
  async (req: IncomingMessage, res: ServerResponse) => {
    await requestHandler(req, res);
  }
);

const PORT: number = 5000;

server.listen(PORT, (): void => {
  console.log(`🚀 User API Server is running from Port: ${PORT}`);
});
