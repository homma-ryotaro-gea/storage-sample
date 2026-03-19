import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export async function POST(request: Request): Promise<NextResponse> {
	const { searchParams } = new URL(request.url);
	const filename = searchParams.get("filename");
	if (!filename) {
		return NextResponse.json(
			{ error: "Filename is required" },
			{ status: 400 },
		);
	}
	if (request.body === null) {
		return NextResponse.json(
			{ error: "Request body is required" },
			{ status: 400 },
		);
	}
	try {
		const blob = await put(filename, request.body, {
			access: "public",
			addRandomSuffix: true,
		});
		console.log("blob uploaded to server");
		return NextResponse.json(blob);
	} catch (err) {
		console.error("Blob upload failed:", err);
		return NextResponse.json(
			{ error: err instanceof Error ? err.message : "Upload failed" },
			{ status: 500 },
		);
	}
}
