import { socket } from "@/core/config/socket";
import { RootState } from "@/core/store/store";
import { setBulkInvite, setInviteState } from "@/features/user/slice/inviteState.slice";
import { clearPrivateRoom, PrivateRoomState, removeSongFromQueue, RoomMember, setPrivateRoom, setRoomSongQueueData, SongData } from "@/features/user/slice/privateRoomSlice";
import {  useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export const usePrivateRoomListners = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!user?.id) return;

    const restoreRoomState = (roomData: PrivateRoomState) => {
      if (roomData) dispatch(setPrivateRoom(roomData));
    };

    const handleRoomDeleted = () => {
      dispatch(clearPrivateRoom());
      navigate("/home");
    };

    const handleRoomMembersUpdated = (type: string,updatedRoom: PrivateRoomState,leftUserId?: string) => {
      
      if ((type === "left" || type === "remove") && leftUserId === user.id) {
        dispatch(clearPrivateRoom());
        if (type === "left") dispatch(setBulkInvite({}));
        else navigate("/home");
        return;
      }

      // Ignore broadcasts for a room this listener no longer belongs to.
      if (updatedRoom?.hostId !== user.id && !updatedRoom?.members?.some(member => member.id === user.id)) return;
      dispatch(setPrivateRoom(updatedRoom));

      if (type === "join") {
        console.log("room mem", updatedRoom.members);

        updatedRoom.members.filter((m: RoomMember) => m.id !== user.id)
          .forEach((m: RoomMember) => {
            dispatch(setInviteState({ friendId: m.id, state: "connected" }));
          });
      }

      if ((type === "left" || type === "remove") && leftUserId) {
        dispatch(setInviteState({ friendId: leftUserId, state: "none" }));
      }
    };

    const queueUpdation = (updatedQueue: SongData)=>{
       dispatch(setRoomSongQueueData(updatedQueue));
    }

    const songRemove = (songId:string)=>{
      dispatch(removeSongFromQueue(songId))
    }

    socket.on("restore_room_state", restoreRoomState);
    socket.on("room_deleted", handleRoomDeleted);
    socket.on("room_members_updated", handleRoomMembersUpdated);

    socket.on("queue_updated", queueUpdation)
    socket.on("song_removed", songRemove)

    return () => {
      socket.off("restore_room_state", restoreRoomState);
      socket.off("room_deleted", handleRoomDeleted);
      socket.off("room_members_updated", handleRoomMembersUpdated);

      socket.off("queue_updated", queueUpdation);
      socket.off("song_removed", songRemove)
    };
  }, [user?.id, dispatch, navigate]);

  
};
