import messageModel
from "../models/message.model.js";

export const getMessages =
async (req, res) => {

   try {

      const { user1, user2 } =
         req.params;

      const messages =
         await messageModel.find({

            $or: [

               {
                  senderId: user1,
                  receiverId: user2
               },

               {
                  senderId: user2,
                  receiverId: user1
               }

            ]

         }).sort({ createdAt: 1 });

      return res.status(200).json({
         messages
      });

   } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:
            "Failed to fetch messages"
      });

   }

};