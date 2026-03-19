import Link from "next/link";
import ServerActionsFileUploadForm from "@/components/ServerActionsFileUploadFom";

const page = () => {
	return (
		<div className="space-y-4 max-w-6xl mx-auto py-4 text-center">
			<ServerActionsFileUploadForm />
			<Link href="/" className="p-2 rounded-md bg-blue-500 text-white">
				Home
			</Link>
		</div>
	);
};

export default page;
