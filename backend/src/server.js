
import app from "./app.js"
import { env } from "./config/env.js"
import connectDb from "./config/database.js"
async function bootstrap(){

    connectDb()

    app.listen(env.PORT,()=>{
        console.log("Server is Listening To Port : " + env.PORT)
    })

}

bootstrap()