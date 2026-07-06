import Link from "next/link";

export default function Header( ) {
    return(
        <header className="bg-gray-400 text-xl p-3" >
            <nav className="flex justify-center gap-5 font-bold">
                <Link href={'/'}>Note App</Link>
            </nav>
        </header>
    )
}