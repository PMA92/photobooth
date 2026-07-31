// Swap these imports for your own pictures — drop the files in src/assets/
// and point the paths at them.
import framedPhoto from "@/assets/sophiaPaulJackets.jpg"
import framedPhoto2 from "@/assets/her10.jpeg"

function Header() {
    return (
        <header className="flex items-center justify-center gap-48">
            <div className="-rotate-6 rounded-sm bg-white p-2 pb-6 shadow-xl">
                <img
                    src={framedPhoto}
                    alt="Paul and Sophia"
                    className="size-24 object-cover"
                />
            </div>
            <h1 className="font-heading text-center text-7xl font-bold text-white">
                Paul and Sophia's Photo Booth
            </h1>
            <div className="rotate-6 rounded-sm bg-white p-2 pb-6 shadow-xl">
                <img
                    src={framedPhoto2}
                    alt="Paul and Sophia"
                    className="size-24 object-cover"
                />
            </div>
        </header>
    )
}

export default Header;
