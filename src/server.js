import { WebSocketServer } from "ws";
import "dotenv/config";

const wss = new WebSocketServer({ port: process.env.PORT });

wss.on("connection", (ws) => {
  ws.on("error", (err) => console.log(err));

  ws.on("message", (data) => {
    wss.clients.forEach((client) => client.send(data.toString()));
  });

  console.log("client connected");
  // ws.on("message", (data) => {
  //   console.log("received: %s", data);
  // });
});
