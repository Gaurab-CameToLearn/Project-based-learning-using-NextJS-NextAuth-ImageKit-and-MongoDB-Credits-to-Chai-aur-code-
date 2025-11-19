//for database connection from mongoose

import mongoose from "mongoose";

//typescript lai maneko
const MONGODB_URL = process.env.MONGODB_URL!


//precaution used here
if(!MONGODB_URL) {
    throw new Error("Please define mongo_uri in env variables");
}

let cached = global.mongoose

if(!cached) {
    cached = global.mongoose = {
        conn: null, promise: null
    }
}

//small function
export async function connectToDatabase() {
    if(cached.conn) {
        return cached.conn
    }


    //if there is no promise on the way then start the promise
    if(!cached.promise) {

        //this options decide which plan u have, free or paid (production)
        const opts = {
            bufferCommands: true, //in prod, we do this.
            maxPoolSize: 10 //sometime we have moer than 5-6 database connection running at same time, value means how many database conn.
        }


        mongoose
        .connect(MONGODB_URL, opts)
        .then(() => mongoose.connection)

    }

    try {
        cached.conn = await cached.promise
    } catch (error) {
        cached.promise = null
        throw error
    }

    return cached.conn
}


//end of 56:50 yt

//we have models ready, database conn is ready, now lets make first user to authenticate
//authentication is easy but when use third party it becomes tricky, 
//mechanism of auth = >  CLERK, passport, nextAuth has sis and bros too.

//nextAuth how to use it? 58:00

