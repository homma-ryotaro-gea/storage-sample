import Link from "next/link";
import ClientFileUploadForm from "@/components/ClientFileUploadForm";

const page = () => {
	return (
		<div className="space-y-4 max-w-6xl mx-auto py-4 text-center">
			<ClientFileUploadForm />
			<Link href="/" className="p-2 rounded-md bg-blue-500 text-white">
				Home
			</Link>
		</div>
	);
};

export default page;
