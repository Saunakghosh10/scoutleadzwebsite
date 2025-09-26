import Link from "next/link";
import Image from "next/image";

export default function ConnectionsSection() {
    return (
        <div className="bg-gradient-to-b from-white to-blue-50 py-16 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main heading */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold">
                        <span className="text-blue-500">Make connections</span>{" "}
                        <span className="text-[#1e293b]">that move<br />your business forward.</span>
                    </h2>
                </div>

                {/* Register Now button - positioned in the center */}
                <div className="flex justify-center mb-8">
                    <Link
                        href="/register"
                        className="bg-blue-500 text-white rounded-full py-3 px-8 font-medium hover:bg-blue-600 transition-colors shadow-md"
                    >
                        Register Now
                    </Link>
                </div>
            </div>

            {/* CTA SVG from assets - full width */}
            <div className="w-full mt-8">
                <Image
                    src="/assets/CTA.svg"
                    alt="Connection CTA"
                    width={1920}
                    height={400}
                    className="w-full"
                    priority
                />
            </div>
        </div>
    );
}