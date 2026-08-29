const socketHandler = (io) => {

  io.on(
    "connection",
    (socket) => {

      console.log(
        `User connected: ${socket.id}`
      );


      socket.on(
        "join-project",
        (projectId) => {

          socket.join(
            `project-${projectId}`
          );

          console.log(
            `User joined project: ${projectId}`
          );
        }
      );


      socket.on(
        "leave-project",
        (projectId) => {

          socket.leave(
            `project-${projectId}`
          );
        }
      );


      socket.on(
        "disconnect",
        () => {

          console.log(
            "User disconnected"
          );
        }
      );

    }
  );

};


export default socketHandler;