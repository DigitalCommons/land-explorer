import { io, Socket } from "socket.io-client";
import constants from "../constants";
import type { AppThunk } from "@/store";
import { reloadCurrentMap } from "./MapActions";
import { updateReadOnly } from "./ReadOnlyActions";

const socket: Socket = io(constants.ROOT_URL as string, {
  autoConnect: false,
});

export const establishSocketConnection = (): AppThunk => {
  return (dispatch, getState) => {
    socket.removeAllListeners(); // to avoid duplicate listeners

    socket.on("connect", () => {
      console.log(`Websocket connected ${socket.id}`);
      const { currentMapId } = getState().mapMeta;
      socket.emit("currentMap", currentMapId);
    });

    // Add listener for mapLock event
    socket.on("mapLock", ({ mapId, userId, userInitials }) => {
      console.log("mapLock", { mapId, userId, userInitials });
      const { currentMapId } = getState().mapMeta;
      
      if (mapId === currentMapId) {
        if (userId === null) {
          dispatch({ type: "MAP_UNLOCKED" });
          dispatch(reloadCurrentMap());
        } else if (userId === getState().user.id) {          
          // if user with the lock is this user, we can treat this as if the map is unlocked
          dispatch({ type: "MAP_UNLOCKED" });
        } else {
          dispatch({ type: "MAP_LOCKED", payload: { userInitials } });
          dispatch(updateReadOnly());
          dispatch(reloadCurrentMap());
        }
      }
    });

    console.log("connecting websocket");
    socket.connect();
  };
};

export const notifyServerOfCurrentMap = (): AppThunk => {
  return (_dispatch, getState) => {
    const { currentMapId } = getState().mapMeta;
    socket.emit("currentMap", currentMapId);
  };
};

export const closeSocketConnection = (): AppThunk => {
  return () => {
    socket.removeAllListeners();
    socket.disconnect();
  };
};
