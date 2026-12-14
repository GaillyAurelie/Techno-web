import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/my-first-page" className="hover:text-gray-400">
            My First Page
          </Link>
        </li>
        <li>
          <Link href="/my-cv" className="hover:text-gray-400">
            My CV
          </Link>
        </li>
        <li>
          <Link href="/todo" className="hover:text-gray-400">
            My To Do List
          </Link>
        </li>
        <li>
          <Link href="/my-blog" className="hover:text-gray-400">
            My blog
          </Link>
        </li>
      </ul>
    </nav>
  );
}
