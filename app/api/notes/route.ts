import dbConnect from "@/lib/dbConnect";
import noteModel from "@/models/noteModel";
import { NextRequest, NextResponse } from "next/server";


// Post
export async function POST(req:NextRequest) {
    try {
        await dbConnect()
        let body = await req.json();
        let newNote = await noteModel.create(body);
        return NextResponse.json(newNote, {status:201})
    } catch (error) {
        console.log(error);
        return NextResponse.json( "Something went wrong in the server", {status: 500});
    }
}