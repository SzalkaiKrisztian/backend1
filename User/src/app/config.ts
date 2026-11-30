import dotenv from "dotenv";

dotenv.config();

class Config{
    constructor(){
        return{
            host:process.env.DB_HOST,
            user:process.env.DB_USER,
            database:process.env.DB_NAME,
            password:process.env.DB_PASSWORD
        }
    }
}

const config : Config = new Config();

export default config;

export const Port = process.env.PORT;