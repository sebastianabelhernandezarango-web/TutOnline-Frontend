import { io, Socket } from "socket.io-client";

const URL = "tutonline-app.up.railway.app"; // tu server
export const socket: Socket = io(URL, { autoConnect: false });

export default socket;
