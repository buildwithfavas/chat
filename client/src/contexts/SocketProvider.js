import React, { useContext, useEffect, useState } from "react";
import io from "socket.io-client";

const SocketContext = React.createContext();

export function useSocket() {
  return useContext(SocketContext);
}

export function SocketProvider({ id, children }) {
  const [socket, setSocket] = useState();

  useEffect(() => {
    const newSocket = io("http://localhost:5000", { query: { id } });
    setSocket(newSocket);

    return () => newSocket.close();
  }, [id]);

  function checkUserExists(username) {
    return new Promise((resolve) => {
      if (socket == null) return resolve(false);

      const timeout = setTimeout(() => {
        resolve(false);
      }, 2000);

      socket.emit("check-user", username, (exists) => {
        clearTimeout(timeout);
        resolve(exists);
      });
    });
  }

  return (
    <SocketContext.Provider value={{ socket, checkUserExists }}>
      {children}
    </SocketContext.Provider>
  );
}
