import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";
import {
  CommandsReference,
  Features,
  HowItWasBuilt,
  NextjsFeatures,
  NextjsImports,
  ReactFeatures,
  Stats,
  TechStack,
  Tools,
} from "./components/tutorial";
import { TUTORIAL_URL } from "./components/tutorial/data";

export const metadata = {
  title:
    "NextJs-FullStack-App-Blog — Fullstack Next.js 16 CRUD App with React 19, Prisma & Postgres",
  description:
    "A fullstack blog application built with Next.js 16, React 19, Prisma ORM, PostgreSQL, NextAuth.js, Server Actions, and TypeScript. Register, sign in, create, update, and delete posts.",
};

export default async function Home() {
  const session = await auth();
  const postCount = await prisma.post.count();
  const userCount = await prisma.user.count();

  return (
    <>
      {/* Author */}
      <p className="mb-4 text-sm font-bold text-gray-700">
        Created by{" "}
        <a
          href="https://hpweb.dev/about"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 underline hover:text-teal-800"
        >
          Hamed Panjeh
        </a>
      </p>

      {/* Hero */}
      <h1 className="mb-2 text-4xl font-bold text-gray-900">
        {session
          ? `Welcome back, ${session.user?.name || session.user?.email}!`
          : "Welcome to NextJs-FullStack-App-Blog-APP"}
      </h1>
      <p className="mb-4 text-lg text-gray-600">
        A fullstack blog application built with Next.js 16, React 19, Prisma
        ORM, PostgreSQL, and NextAuth.js — with TypeScript, Tailwind CSS, Server
        Actions, and JWT authentication.
      </p>
      <p className="inline-block px-4 py-2 mb-4 text-sm text-teal-800 border border-teal-200 rounded-md bg-teal-50">
        Want to build this app from scratch?{" "}
        <a
          href={TUTORIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-teal-600 underline hover:text-teal-800"
        >
          Follow the 31-step tutorial series
        </a>
      </p>

      {/* Quick actions */}
      {session ? (
        <p className="mb-8 text-sm text-gray-500">
          You are signed in as <strong>{session.user?.email}</strong>. You can{" "}
          <Link href="/posts/new" className="text-teal-600 hover:underline">
            create a new post
          </Link>{" "}
          or{" "}
          <Link href="/posts" className="text-teal-600 hover:underline">
            browse all posts
          </Link>
          .
        </p>
      ) : (
        <p className="mb-8 text-sm text-gray-500">
          <Link href="/register" className="text-teal-600 hover:underline">
            Create an account
          </Link>{" "}
          or{" "}
          <Link href="/login" className="text-teal-600 hover:underline">
            sign in
          </Link>{" "}
          to create and manage blog posts and do experiment with a NextJs
          fullstack app!
        </p>
      )}

      <Stats postCount={postCount} userCount={userCount} />
      <Features />

      <TechStack />
      <Tools />
      <NextjsFeatures />
      <ReactFeatures />
      <NextjsImports />
      <HowItWasBuilt />
      <CommandsReference />
    </>
  );
}
