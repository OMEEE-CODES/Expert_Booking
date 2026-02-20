import { io } from 'socket.io-client';

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    // Use relative URL for same-origin deployment
    const socketUrl = process.env.REACT_APP_SOCKET_URL || window.location.origin;
    socket = io(socketUrl);
  }
  return socket;
};

export const subscribeToSlotUpdates = (callback) => {
  if (!socket) connectSocket();
  
  socket.on('slotBooked', callback);
  
  return () => {
    socket.off('slotBooked', callback);
  };
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export default socket;
