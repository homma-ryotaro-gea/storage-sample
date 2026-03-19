import Link from "next/link";
import ServerFileUploadForm from "@/components/ServerFileUploadFom";

const page = () => {
	return (
		<div className="space-y-4 max-w-6xl mx-auto py-4 text-center">
			<ServerFileUploadForm />
			<Link href="/" className="p-2 rounded-md bg-blue-500 text-white">
				Home
			</Link>
		</div>
	);
};

export default page;
