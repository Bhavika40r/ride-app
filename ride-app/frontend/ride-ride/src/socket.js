import { io } from "socket.io-client";
import { SOCKET_URL } from "./utils/api.js";

const socket = io(SOCKET_URL);

export default socket;
