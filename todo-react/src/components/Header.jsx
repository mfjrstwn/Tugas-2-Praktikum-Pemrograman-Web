import { FaClipboardList } from "react-icons/fa";

function Header() {
  return (
    <header className="text-center mb-8">

      <div className="flex justify-center mb-3">

        <div className="bg-blue-600 text-white p-4 rounded-full shadow-lg">

          <FaClipboardList size={30} />

        </div>

      </div>

      <h1 className="text-4xl font-bold text-slate-800">

        To do List

      </h1>

      <p className="text-gray-500 mt-2">

        Praktikum Pemrograman Web Tugas 2

      </p>

    </header>
  );
}

export default Header;