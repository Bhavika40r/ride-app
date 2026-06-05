import { useEffect, useRef, useState } from "react";
import axios from "axios";
import socket from "../socket";

export default function Chat() {

   // CURRENT USER

   const currentUser = {
      id: "6835bdb2b6a34d2d31c6b111",
      name: "Rahul"
   };

   // CHAT USER

   const otherUser = {
      id: "6835bdb2b6a34d2d31c6b222",
      name: "Driver"
   };

   // STATES

   const [message, setMessage] = useState("");

   const [messages, setMessages] = useState([]);

   const [typing, setTyping] = useState(false);

   const [isOnline, setIsOnline] = useState(false);

   // AUTO SCROLL REF

   const messagesEndRef = useRef(null);

   // JOIN SOCKET

   useEffect(() => {

      socket.emit("join", currentUser.id);

   }, []);

   // FETCH OLD MESSAGES

   useEffect(() => {

      fetchMessages();

   }, []);

   const fetchMessages = async () => {

      try {

         const response = await axios.get(
            `http://localhost:3001/api/messages/${currentUser.id}/${otherUser.id}`
         );

         setMessages(response.data.messages);

      } catch (error) {

         console.log(error);

      }

   };

   // RECEIVE SOCKET EVENTS

   useEffect(() => {

      // RECEIVE MESSAGE

      socket.on("receive_message", (data) => {

         setMessages((prev) => [
            ...prev,
            data
         ]);

      });

      // TYPING

      socket.on("show_typing", () => {

         setTyping(true);

         setTimeout(() => {

            setTyping(false);

         }, 2000);

      });

      // ONLINE STATUS

      socket.on("user_online", (userId) => {

         if (userId === otherUser.id) {
            setIsOnline(true);
         }

      });

      socket.on("user_offline", (userId) => {

         if (userId === otherUser.id) {
            setIsOnline(false);
         }

      });

      // CLEANUP

      return () => {

         socket.off("receive_message");

         socket.off("show_typing");

         socket.off("user_online");

         socket.off("user_offline");

      };

   }, []);

   // AUTO SCROLL

   useEffect(() => {

      messagesEndRef.current?.scrollIntoView({
         behavior: "smooth"
      });

   }, [messages]);

   // SEND MESSAGE

   const sendMessage = () => {

      if (!message.trim()) return;

      const messageData = {

         senderId: currentUser.id,

         senderName: currentUser.name,

         receiverId: otherUser.id,

         message,

         time: new Date()

      };

      // SEND TO SOCKET

      socket.emit(
         "send_message",
         messageData
      );

      // UPDATE OWN UI

      setMessages((prev) => [
         ...prev,
         messageData
      ]);

      // CLEAR INPUT

      setMessage("");

   };

   // HANDLE TYPING

   const handleTyping = (e) => {

      setMessage(e.target.value);

      socket.emit("typing", {

         senderId: currentUser.id,

         receiverId: otherUser.id

      });

   };

   return (

      <div
         style={{
            width: "400px",
            margin: "30px auto",
            border: "1px solid gray",
            padding: "20px",
            borderRadius: "10px"
         }}
      >

         {/* HEADER */}

         <h2>
            Chat with {otherUser.name}
         </h2>

         <p>
            {
               isOnline
                  ? "🟢 Online"
                  : "⚫ Offline"
            }
         </p>

         {/* CHAT BOX */}

         <div
            style={{
               height: "400px",
               overflowY: "scroll",
               border: "1px solid lightgray",
               padding: "10px",
               marginBottom: "10px",
               borderRadius: "10px"
            }}
         >

            {
               messages.map((msg, index) => {

                  const isSender =
                     String(msg.senderId) ===
                     String(currentUser.id);

                  return (

                     <div
                        key={index}

                        style={{
                           textAlign:
                              isSender
                                 ? "right"
                                 : "left",

                           marginBottom: "15px"
                        }}
                     >

                        <div>

                           <strong>
                              {msg.senderName}
                           </strong>

                        </div>

                        <div
                           style={{
                              display: "inline-block",
                              padding: "10px",
                              borderRadius: "10px",
                              background:
                                 isSender
                                    ? "#DCF8C6"
                                    : "#ECECEC",
                              maxWidth: "70%"
                           }}
                        >

                           {msg.message}

                        </div>

                        <div>

                           <small>

                              {
                                 new Date(
                                    msg.createdAt ||
                                    msg.time
                                 ).toLocaleTimeString()
                              }

                           </small>

                        </div>

                     </div>

                  );

               })
            }

            {/* AUTO SCROLL TARGET */}

            <div ref={messagesEndRef}></div>

         </div>

         {/* TYPING */}

         {
            typing && (

               <p>
                  {otherUser.name}
                  {" "}
                  is typing...
               </p>

            )
         }

         {/* INPUT */}

         <div
            style={{
               display: "flex",
               gap: "10px"
            }}
         >

            <input
               type="text"

               placeholder="Type message"

               value={message}

               onChange={handleTyping}

               style={{
                  flex: 1,
                  padding: "10px"
               }}
            />

            <button
               onClick={sendMessage}
               style={{
                  padding: "10px 20px"
               }}
            >
               Send
            </button>

         </div>

      </div>

   );

}