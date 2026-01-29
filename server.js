const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket 伺服器已在 port 8080 啟動...");

wss.on('connection', (ws) => {
    console.log("Minecraft 已連接！");

    // 傳送一個基礎指令範例：讓玩家說話
    const msg = {
        "header": {
            "version": 1,
            "requestId": "00000000-0000-0000-0000-000000000000",
            "messagePurpose": "commandRequest",
            "messageType": "commandRequest"
        },
        "body": {
            "version": 1,
            "commandLine": "say iPad WebSocket 已連線成功！",
            "origin": { "type": "player" }
        }
    };
    ws.send(JSON.stringify(msg));
});
