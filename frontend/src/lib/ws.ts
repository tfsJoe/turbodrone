import { wsUrl } from '../api';

export class WSClient {
  private ws: WebSocket;
  constructor(url = wsUrl("/ws")) {
    this.ws = new WebSocket(url);
  }
  send(obj: unknown) {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(obj));
    }
  }
}
