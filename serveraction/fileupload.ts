"use server";

import { put } from "@vercel/blob";
import { revalidatePath } from "next/cache";

type State = { error?: string };

export async function uploadImage(
	_prevState: State,
	formData: FormData,
): Promise<State> {
	try {
		const imageFile = formData.get("file") as File;
		await put(imageFile.name, imageFile, {
			access: "public",
			addRandomSuffix: true,
		});
		revalidatePath("/");
		return {};
	} catch (err) {
		return { error: (err as Error).message };
	}
}
