class WebSocketService {
  constructor() {
    this.socket = null;
    this.url = null;
    this.onMessageCallback = null;
    this.reconnectInterval = 5000; // 5 seconds interval before attempting reconnection
  }

  connect(url, onMessage) {
    this.url = url;
    this.onMessageCallback = onMessage;

    this.socket = new WebSocket(url);

    this.socket.onopen = () => {
      console.log("WebSocket connected");
    };

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event?.data);
      console.log("on message event ",data);
      onMessage(data);
    };

    this.socket.onclose = () => {
      console.log("WebSocket closed. Attempting to reconnect...");
      // setTimeout(() => {
      // }, this.reconnectInterval);
      this.reconnect();
    };

    this.socket.onerror = (error) => {
      console.error("WebSocket error", error);
    };
  }

  reconnect() {
    if (this.url && this.onMessageCallback) {
      this.connect(this.url, this.onMessageCallback);
    }
  }

  sendMessage(message) {
    console.log("send message of web service",message);
    if (this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    }
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;
