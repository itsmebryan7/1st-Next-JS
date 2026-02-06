import Link from "next/link";
export default function Navigation() {
  return (
    <>
      <nav>
        <ul className="flex p-4 bg-gray-900 text-white gap-15 justify-center text-2xl">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
           <li>
            <Link href="https://www.youtube.com">My Youtube Channel</Link>
          </li>
           <li>
            <Link href="https://www.facebook.com">My Facebook Page</Link>
          </li>
          
        </ul>
      </nav>
    </>
  );
}
