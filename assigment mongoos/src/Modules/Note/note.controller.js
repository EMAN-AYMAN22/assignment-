import {Router} from "express";
import * as noteService from "./note.service.js";
const router = Router();
 router.post("/add", noteService.addNote); 
 router.patch("/update", noteService.updateNote);
 router.put("/replace/:noteId", noteService.replaceNote);
 router.patch("/all", noteService.updateAllNotesTitle);
 router.delete("/delete/:noteId", noteService.deleteNote);
 router.get("/paginate-sort", noteService.paginateAndSortNotes);
 router.get("/note",noteService.getNote)
 router.get("/content",noteService.getNoteByContent)
 router.get("/note-with-user", noteService.getNotesWithUser);
 router.get("/aggregate", noteService.aggregateNotes);
 router.delete("/delete-all",noteService.deleteAllNotes)

export default router; 