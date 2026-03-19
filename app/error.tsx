"use client"; // Error boundaries must be Client Components

import { useEffect, useState } from "react";

export default function ErrorPage({
	error,
	unstable_retry,
}: {
	error: Error & { digest?: string };
	unstable_retry: () => void;
}) {
	const [showStack, setShowStack] = useState(false);

	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="min-h-screen bg-linear-to-b from-red-50/80 to-white flex items-center justify-center p-4">
			<div className="w-full max-w-lg rounded-2xl border border-red-200/60 bg-white shadow-lg shadow-red-100/50 overflow-hidden">
				{/* ヘッダー */}
				<div className="bg-red-500 px-6 py-5">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
							<svg
								className="h-6 w-6 text-white"
								fill="none"
								viewBox="0 0 24 24"
								strokeWidth={2}
								stroke="currentColor"
								aria-hidden
							>
								<title>エラー</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div>
							<h1 className="text-lg font-semibold text-white">
								エラーが発生しました
							</h1>
							<p className="text-sm text-red-100">
								問題が発生したため、この画面を表示しています
							</p>
						</div>
					</div>
				</div>

				{/* 本文 */}
				<div className="px-6 py-5 space-y-4">
					<div>
						<p className="text-xs font-medium uppercase tracking-wider text-red-600/80 mb-1.5">
							エラーメッセージ
						</p>
						<p className="text-gray-800 rounded-lg bg-red-50/80 border border-red-100 px-4 py-3 text-sm leading-relaxed">
							{error.message}
						</p>
					</div>

					{error.digest && (
						<div>
							<p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-1.5">
								Digest
							</p>
							<p className="font-mono text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2 break-all">
								{error.digest}
							</p>
						</div>
					)}

					{typeof error.stack === "string" && (
						<div>
							<button
								type="button"
								onClick={() => setShowStack((s) => !s)}
								className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1"
							>
								{showStack
									? "スタックトレースを隠す"
									: "スタックトレースを表示"}
								<svg
									className={`h-3.5 w-3.5 transition-transform ${showStack ? "rotate-180" : ""}`}
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									aria-hidden
								>
									<title>スタックトレース</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M19 9l-7 7-7-7"
									/>
								</svg>
							</button>
							{showStack && (
								<pre className="mt-2 text-xs text-gray-300 bg-gray-900 rounded-lg p-4 overflow-auto max-h-48 font-mono whitespace-pre-wrap wrap-break-word border border-gray-700">
									{error.stack}
								</pre>
							)}
						</div>
					)}
				</div>

				{/* アクション */}
				<div className="px-6 pb-6">
					<button
						type="button"
						onClick={() => unstable_retry()}
						className="w-full rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
					>
						再試行
					</button>
				</div>
			</div>
		</div>
	);
}
