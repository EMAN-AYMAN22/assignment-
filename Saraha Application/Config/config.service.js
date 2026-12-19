import {resolve} from "node:path"
import dotenv from "dotenv"

const envPath={
    development:`dev.env`,
    production:`prod.env`
}

dotenv.config({path:resolve(`./Config/${envPath.development}`)})

export const PORT=process.env.PORT
export const DB_URI=process.env.DB_URI
export const SALT_ROUNDS=process.env.SALT_ROUNDS
export const ENCRYPTION_KEY=process.env.ENCRYPTION_KEY
