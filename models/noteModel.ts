import mongoose from "mongoose"

export interface Inote{
    name:string,
    note:string
}

const noteSchema = new mongoose.Schema<Inote>({
    name:{
        type:String,
        required:true,
    },
    note:{
        type:String,
        required:true
    }
})

export default mongoose.models.notes || mongoose.model<Inote>('notes', noteSchema)