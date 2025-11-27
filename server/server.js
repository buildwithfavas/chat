const io = require("socket.io")(5000);

const users = new Set();

io.on("connection", (socket) => {
  const id = socket.handshake.query.id;
  socket.join(id);
  users.add(id);

  socket.on("check-user", (username, callback) => {
    callback(users.has(username));
  });

  socket.on("send-message", ({ recipients, text }) => {
    recipients.forEach((recipient) => {
      const newRecipients = recipients.filter((r) => r !== recipient);
      newRecipients.push(id);
      socket.broadcast.to(recipient).emit("receive-message", {
        recipients: newRecipients,
        sender: id,
        text,
      });
    });
  });
});
