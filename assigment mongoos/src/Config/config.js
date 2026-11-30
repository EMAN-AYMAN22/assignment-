import path from "node:path";
import dotenv from "dotenv";

// تحديد مسار ملف البيئة بناءً على قيمة NODE_ENV
const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

// لو ملف الـ config ج جوه مجلد src/Config، حط المسار الصحيح للملف بالنسبة لمجلد المشروع الرئيسي
dotenv.config({ path: path.resolve(process.cwd(), `src/Config/${envFile}`) });

export const PORT = process.env.PORT;
export const MONGO_URI = process.env.MONGO_URI;
export const DB_NAME = process.env.DB_NAME;