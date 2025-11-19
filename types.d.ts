//global file
// we declare types here

import {Connection} from "mongoose";

declare global {
    var mongoose: {
        conn: Connection | null;
        promise: Promise<Connection> | null
    }
}

export {}

