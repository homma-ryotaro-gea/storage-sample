"use client";

import { useActionState } from "react";
import { uploadImage } from "@/serveraction/fileupload";

const ServerActionsFileUploadForm = () => {
	const [state, formAction, isPending] = useActionState(uploadImage, {});
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-bold">
				ファイルアップロード（サーバーアクション利用）※1MBまで
			</h1>

			<form className="flex gap-2 justify-center" action={formAction}>
				<input
					name="file"
					type="file"
					accept="image/jpeg, image/png, image/webp"
					required
					className="border-2 border-gray-300 rounded-md p-1 cursor-pointer"
				/>
				<button
					type="submit"
					className="bg-blue-500 text-white rounded-md p-1 cursor-pointer disabled:opacity-50"
					disabled={isPending}
				>
					{isPending ? "アップロード中..." : "アップロード"}
				</button>
				{state?.error && (
					<p className="text-red-600 text-sm" role="alert">
						{state.error}
					</p>
				)}
			</form>
		</div>
	);
};

export default ServerActionsFileUploadForm;
