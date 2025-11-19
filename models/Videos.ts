import mongoose, {Schema, model, models} from "mongoose";


export const VIDEO_DIMENSIONS = {
    width: 1080,
    heighth: 1920
} as const;

//define interface
export interface IVideo {
    _id?: mongoose.Types.ObjectId
    title: string;
    description:string;
    videoUrl: string;
    thumbnailUrl: string;
    controls ?: boolean;
    transformation ?: {
        height: number;
        width: number;
        quality?: number;
    }
}

const videoSchema = new Schema<IVideo> (
    {
        title: {type: String, required: true},
        description: {type: String, required: true},
        videoUrl: {type: String, required: true},
        thumbnailUrl: {type: String, required: true},
        controls: {type: Boolean, default: true},
        transformation: {
            height: {type: Number, default: VIDEO_DIMENSIONS.heighth},
            width: {type: Number, default: VIDEO_DIMENSIONS.width},
            quality: {type: Number, mins: 1, max: 100},
        },

    }, {
        timestamps: true
    }
)

const Video = models?.User || model <IVideo> ("Video", videoSchema)

export default Video


//mongoose from backend series from any YT is helpful.
//that knowledge wont have any issues, it will work fine.
//models ko kaaam sakiyo,


//YT video: 40:12 (chai aur code)

//database connection ko sansaar? why mongodb is tricky to connect?



//after 40:12
//majority leh tukka hanxa reh (NEXT js ko database connection garda)
//datanase connection be it mongodb or postgresql, this is the main issue why?
//cause they dont understand behind the scene, behind the line structure vujheko xah bhane its no hard.



// whenever u are trying to connect database, check if there is existing connection or not?
// if there is existing then is it for globally connected like for whole node ecosystem?...global variables, node ecosystem doesnt know global variables we created.
// connection has state: 1) connected 2) NOT CONNECTED 3) promise on the way(this case only comes in NEXT js)

//single application always runs in single standalone server, whatever reqs comes it connects, but in
// NEXT js its not that case like edge network, cause foundation is based upon next js and its behind the scene is weak


