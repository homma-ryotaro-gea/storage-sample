"use client";

import type { PutBlobResult } from "@vercel/blob";
import { useRef, useState } from "react";

const ServerFileUploadForm = () => {
	const inputFileRef = useRef<HTMLInputElement>(null);
	const [blob, setBlob] = useState<PutBlobResult | null>(null);
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-bold">
				ファイルアップロード（APIルートハンドラー利用）※10MB以上でも可能
				<br />
				<span className="text-sm text-gray-500">
					※一意のblob名になるようにオプションを設定
				</span>
			</h1>

			<form
				className="flex gap-2 justify-center"
				onSubmit={async (event) => {
					event.preventDefault();

					if (!inputFileRef.current?.files) {
						throw new Error("No file selected");
					}

					const file = inputFileRef.current.files[0];

					const response = await fetch(
						`/api/file-upload?filename=${file.name}`,
						{
							method: "POST",
							body: file,
						},
					);

					const data = await response.json().catch(() => ({}));
					if (!response.ok) {
						throw new Error(
							(data as { error?: string }).error ??
								`Upload failed (${response.status})`,
						);
					}
					setBlob(data as PutBlobResult);
				}}
			>
				<input
					name="file"
					ref={inputFileRef}
					type="file"
					accept="image/jpeg, image/png, image/webp"
					required
					className="border-2 border-gray-300 rounded-md p-1 cursor-pointer"
				/>
				<button
					type="submit"
					className="bg-blue-500 text-white rounded-md p-1 cursor-pointer"
				>
					アップロード
				</button>
			</form>
			{blob && (
				<div>
					Blob URL: <a href={blob.url}>{blob.url}</a>
				</div>
			)}
		</div>
	);
};

export default ServerFileUploadForm;
