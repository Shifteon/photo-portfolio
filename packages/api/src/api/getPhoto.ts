import { NextResponse } from "next/server";
import { getSupabaseClient } from "../utils/getSupabaseClient";
import { PhotoTransformer } from "@portfolio/types";

export default async function getPhoto(photoId: number) {
  const supabaseClient = getSupabaseClient();

  const { data: photo, error } = await supabaseClient
    .from("photos")
    .select("*")
    .filter("id", "eq", photoId)
    .maybeSingle();

  if (!photo) {
    return NextResponse.json({ error: "No photo found!" }, { status: 404 });
  }

  if (error) {
    console.error("Error fetching photo:", error);
    return NextResponse.json(
      { error: "Error fetching photo" },
      { status: 500 },
    );
  }

  const photoData = PhotoTransformer.safeParse(photo);
  if (photoData.error) {
    console.error("Error parsing photo: ", photoData.error);
    return NextResponse.json(
      { error: "An internal error occured" },
      { status: 500 },
    );
  }

  return NextResponse.json(photoData.data, { status: 200 });
}
