import app from "./app.ts";
import { Port } from "./config.ts";

app.listen(Port,()=>{
    console.log(`A szerver fut a ${Port} porton!`);
})