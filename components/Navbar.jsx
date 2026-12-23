import Link from "next/link";
import Mark from "@/components/Mark";

const links = [
	{ href: "/projects", label: "Work" },
	{ href: "/#skills", label: "Skills" },
	{ href: "/#certificates", label: "Certificates" },
	{ href: "/#about", label: "About" },
	{ href: "/#contact", label: "Contact" },
];

export default function Navbar() {
	return (
		<header className="nav">
			<div className="wrap">
				<Link href="/" className="wordmark" aria-label="Andra, home">
					<Mark />
				</Link>
				<nav aria-label="Main">
					<ul>
						{links.map((l) => (
							<li key={l.href}>
								<Link href={l.href}>{l.label}</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
}
