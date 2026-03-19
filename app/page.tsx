import Link from "next/link";

export default function Home() {
	return (
		<main className="w-full bg-white h-screen max-w-6xl mx-auto py-4 space-y-4">
			<div className="flex gap-2">
				<Link
					href="/server-actions-form"
					className="p-2 rounded-md bg-blue-500 text-white"
				>
					Server Actions Form
				</Link>
				<Link
					href="/routehandler-form"
					className="p-2 rounded-md bg-blue-500 text-white"
				>
					Route Handler Form
				</Link>
				<Link
					href="/client-form"
					className="p-2 rounded-md bg-blue-500 text-white"
				>
					Client Form
				</Link>
			</div>
		</main>
	);
}
