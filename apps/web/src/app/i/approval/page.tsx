import c from "config";
import Link from "next/link";
import { Button } from "@/components/shadcn/ui/button";

export default function Page() {
	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center bg-[#00072D] px-4 py-10 sm:px-6">
			<div className="fixed left-1/2 top-[calc(50%+7rem)] hidden h-[40vh] w-[800px] max-w-screen sm:block" />
			<h1
				className="mb-8 text-center text-3xl tracking-wide sm:mb-10 sm:text-6xl md:text-7xl"
				style={{
					fontFamily: "var(--font-dela-gothic), 'Dela Gothic One', sans-serif",
					color: "#538FDD",
					textShadow: `
						-2px -2px 0 #FFFDF7,
						 2px -2px 0 #FFFDF7,
						-2px  2px 0 #FFFDF7,
						 2px  2px 0 #FFFDF7,
						 4px  4px 0 #EFB5D5
					`,
				}}
			>
				{c.hackathonName}
			</h1>
			<div
				className="relative flex w-full max-w-[520px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-[#538FDD] bg-[#FFFDF7] p-6 text-center shadow-lg sm:gap-5 sm:p-9"
				style={{ fontFamily: "var(--font-zen-maru), 'Zen Maru Gothic', sans-serif" }}
			>
				<h2 className="text-lg font-bold text-[#142952] sm:text-2xl">
					Thank you for submitting your application for WEHack 2027!
				</h2>
				<p className="text-balance text-base font-medium text-[#142952]/85 sm:text-lg">
					Your registration has been submitted. We will review it soon and notify you when it is approved.
				</p>
				<Link href="/">
					<Button className="w-full rounded-full bg-[#538FDD] px-6 font-bold text-white transition-colors hover:bg-[#142952] sm:w-auto">
						Go Home
					</Button>
				</Link>
			</div>
		</main>
	);
}

export const runtime = "edge";