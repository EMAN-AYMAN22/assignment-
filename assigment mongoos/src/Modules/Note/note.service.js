import noteModel from "../../DB/model/note.model.js";
import UserModel from "../../DB/model/user.model.js";

export const addNote= async (req, res) => {
    try {
        const { title, content} = req.body;
        const {userId } = req.query;

        const userExist =await UserModel.findById(userId);
        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }
        // Continue with note creation logic
        const newNote=await noteModel.create({ title, content, userId });
        res.status(201).json({
  message: "Note added successfully",
  note: {
    _id: newNote._id,
    title: newNote.title,
    content: newNote.content
  }
});
    } catch (error) {
        res.status(500).json({ message: "Error adding note", error });
    }
}
export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { userId } = req.query;

        const userExist = await UserModel.findById(userId);
        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }

        const updatedNote = await noteModel.findOneAndUpdate(
            { userId: userId },
            { title, content },
            { new: true }
        );

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating note", error });
    }
};
export const replaceNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        const { userId } = req.query;
        const { title, content } = req.body;

        const note = await noteModel.findById(noteId);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        if (note.userId.toString() !== userId) {
            return res.status(403).json({ message: "You are not the owner" });
        }

        const replacedNote = await noteModel.findOneAndReplace(
            { _id: noteId, userId },
            { title, content, userId },
            { new: true, runValidators: true }
        );

        return res.status(200).json(replacedNote);
    } catch (error) {
        return res.status(500).json({ message: "Error replacing note", error });
    }
}
export const updateAllNotesTitle = async (req, res) => {
  try {
    const { title } = req.body;
    const { userId } = req.query; 

    const result = await noteModel.updateMany(
      { userId }, 
      { $set: { title } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "No note found" });
    }

    return res.status(200).json({ message: "All notes updated" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
export const deleteNote = async (req, res) => {
    try {
        const {userId}=req.query
        const {noteId}=req.params
        const user=await UserModel.findById(userId)
        if(!user)
          return res.status(404).json({ message: "User not found" })
        const noteDeleted= await noteModel.findByIdAndDelete(noteId)
        if(!noteDeleted)
         return res.status(404).json({ message: "Note not found" })
        return res.status(200).json({ message: "Note deleted successfully" , note: noteDeleted });

    
    } catch (error) {
        return res.status(500).json({ message: "Error deleting note", error });
    }
}
export const paginateAndSortNotes = async (req, res) => {
  try {
    const { userId } = req.query; //string
    const page = parseInt(req.query.page) || 1; //transform string to number || default value
    const limit = parseInt(req.query.limit) || 3;
    const skip = (page - 1) * limit; // Calculate the number of documents to skip ex: page 1 => skip 0, page 2 => skip 3,
    
    const userExist = await UserModel.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }
    const notes = await noteModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
      

    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving notes",
      error: error.message,
    });
  }
};
export const getNote= async (req,res)=>{
  try {
    const {userId}=req.query

    const exitUser= await UserModel.findById(userId)
    if(!exitUser)
     return res.status(404).json({ message: "User not found" }); 
    const note= await noteModel.findOne({userId})
    return res.status(200).json(note);
  } catch (error) {
   return res.status(500).json({
      message: "Error retrieving notes",
      error: error.message,
    })
  }
}
export const getNoteByContent= async (req,res)=>{
  try {
    const {userId}=req.query
    const {content}=req.query

    const exitUser= await UserModel.findById(userId)
    if(!exitUser)
     return res.status(404).json({ message: "User not found" }); 
    const note= await noteModel.findOne({content})
    if(!note)
      return  res.status(404).json({ message: "Note not found" }); 
    return res.status(200).json(note);
  } catch (error) {
   return res.status(500).json({
      message: "Error retrieving notes",
      error: error.message,
    })
  }
}
export const getNotesWithUser = async (req, res) => {
  try {
    const { userId } = req.query;

    const notes = await noteModel
      .find({ userId })
      .select("title userId createdAt")
      .populate("userId", "email -_id");

    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving notes with user",
      error: error.message,
    });
  }
};
import mongoose from "mongoose";

export const aggregateNotes = async (req, res) => {
  try {
    const { userId, title } = req.query;

    const matchStage = {};

    if (userId) {
      matchStage.userId = new mongoose.Types.ObjectId(userId);
    }

    if (title) {
      // بحث مرن غير حساس لحالة الأحرف (case-insensitive)
      matchStage.title = { $regex: title, $options: "i" };//regex--> search for text, i=insensetive char
    }

    const notes = await noteModel.aggregate([
      {
        $match: matchStage,
      },
      {
        $lookup: {
          from: "users", // اسم الـ collection في MongoDB كما ظهر في Compass
          localField: "userId",
          foreignField: "_id",
          as: "userInfo", //become array
        },
      },
      {
        $unwind: "$userInfo",// transform array (userInfo) to object
      },
      {
        $project: {
          _id: 0,
          title: 1,
          userId: 1,
          createdAt: 1,
          user: {
            name: "$userInfo.name",
            email: "$userInfo.email",
          },
        },
      },
    ]);

    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({
      message: "Error aggregating notes",
      error: error.message,
    });
  }
}; //important
export const deleteAllNotes = async (req, res) => {
  try {
    const { userId } = req.query;

    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const notesDeleted = await noteModel.deleteMany({ userId });

    if (notesDeleted.deletedCount === 0) {
      return res.status(404).json({ message: "No notes found" });
    }

    return res.status(200).json({ message: "Notes deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting note",
      error: error.message,
    });
  }
};