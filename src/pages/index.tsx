"use client";

import CommonHead from "@/components/CommonHead";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";

export default function Landing() {
  const { basePath } = useRouter();
  return (
    <>
      <CommonHead />

      <div className="flex h-screen items-center justify-center px-8">
        <div>
          <Image
            src={`${basePath}/everydle.png`}
            alt="Everydle logo"
            width="100"
            height="100"
            className="mx-auto w-16 md:w-28"
          />

          <h1 className="mt-2 text-5xl font-black md:text-8xl dark:text-neutral-200">
            Everydle
          </h1>
          <h2 className="mt-4 text-lg font-medium text-pretty text-neutral-700 md:text-2xl dark:text-neutral-300">
            Solve 40 Wordles at a time. Choose four, five or six letters.
          </h2>

          <Link
            className="mx-auto mt-8 block w-4/5 rounded-full bg-neutral-900 px-4 py-2 text-lg text-neutral-100 transition hover:bg-neutral-700 active:bg-neutral-800 md:w-2/3 md:py-3 md:text-xl dark:bg-neutral-100 dark:text-black dark:hover:bg-neutral-300 dark:active:bg-neutral-200"
            href="/5/"
          >
            Play 5-letter Everydle
          </Link>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm"><Link href="/4/">4-letter mode</Link><Link href="/6/">6-letter mode</Link></div>

          <div className="mt-8 flex items-center justify-center text-sm">
            <a
              className="text-neutral-600 transition hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
              href="https://github.com/jakeo-dev/everydle"
              target="_blank"
              rel="noopener noreferrer"
            >
              Forked from JakeO
            </a>
            <span className="mx-2 text-neutral-400">•</span>
            <a
              className="text-neutral-600 transition hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
              href="https://github.com/diannemcnamara/everydle"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
