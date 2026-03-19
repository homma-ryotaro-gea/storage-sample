"use client";
import type { PutBlobResult } from "@vercel/blob";
import { upload } from "@vercel/blob/client";
import { useRef, useState } from "react";

const ClientFileUploadForm = () => {
	const inputFileRef = useRef<HTMLInputElement>(null);
	const [blob, setBlob] = useState<PutBlobResult | null>(null);
	const [error, setError] = useState<Error | null>(null);

	// イベントハンドラ内のエラーは Error Boundary で捕捉されないため、
	// state に保存してレンダー時に throw し、error.tsx を表示させる
	if (error) throw error;

	return (
		<div className="space-y-4">
			<h1 className="text-xl font-bold">
				ファイルアップロード（クライアント利用）※特に制限なし
				<br />
				<span className="text-sm text-gray-500">
					※bob名が一意になるオプションは設定していないため、同じファイルをアップロードするとエラーになる
				</span>
			</h1>

			<form
				className="flex gap-2 justify-center"
				onSubmit={async (event) => {
					event.preventDefault();
					setError(null);

					try {
						if (!inputFileRef.current?.files?.length) {
							throw new Error("No file selected");
						}

						const file = inputFileRef.current.files[0];
						const newBlob = await upload(file.name, file, {
							access: "public",
							handleUploadUrl: "/api/client-file-upload",
						});
						setBlob(newBlob);
					} catch (err) {
						setError(err instanceof Error ? err : new Error(String(err)));
					}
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
					<p className="text-green-500">ファイルアップロード完了！</p>
					<p>
						アップロードファイルURL:{" "}
						<a href={blob.url} target="_blank" rel="noopener noreferrer">
							{blob.url}
						</a>
					</p>
				</div>
			)}
		</div>
	);
};

export default ClientFileUploadForm;
