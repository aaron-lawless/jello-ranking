"use client";

import { Box, Button, Flex, Link, Spinner } from "@chakra-ui/react";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/ratings", label: "Ratings" },
  { href: "/raters", label: "Raters" },
];

export default function Header() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const sessionControls = !mounted || status === "loading" ? (
    <Spinner size="sm" color="white" />
  ) : session ? (
    <Button
      size={{ base: "sm", md: "md" }}
      bg="#a91b24"
      color="white"
      border="2px solid white"
      _hover={{ bg: "#89151d" }}
      onClick={() => signOut()}
    >
      Sign out
    </Button>
  ) : (
    <Button
      asChild
      size={{ base: "sm", md: "md" }}
      bg="#a91b24"
      color="white"
      border="2px solid white"
      borderRadius="md"
      px={{ base: 3, md: 6 }}
      _hover={{ bg: "#89151d" }}
    >
      <Link href="/register" _hover={{ textDecoration: "none" }}>Get Started</Link>
    </Button>
  );

  return (
    <Box as="header" bg="#d72828" color="white" height="72px" px={{ base: 4, md: 10 }} position="relative" zIndex="20">
      <Flex align="center" justify="space-between" height="full">
        <Link href="/" aria-label="Jello Rankings home" _hover={{ opacity: 0.8 }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 3C9.8 3 5 7.6 5 13.2c0 6.7 5.1 15.8 11 15.8 6.1 0 11-9.1 11-15.8C27 7.6 22.2 3 16 3Z" stroke="#fff" strokeWidth="1.8"/>
            <path d="M8 10.5c1.5-3 4.3-4.7 7.8-4.7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="11" cy="14" r="1.2" fill="#fff"/><circle cx="18" cy="12" r="1.2" fill="#fff"/>
            <circle cx="21" cy="18" r="1.2" fill="#fff"/><circle cx="13" cy="22" r="1.2" fill="#fff"/>
          </svg>
        </Link>

        <Flex align="center" gap={{ base: 2, md: 10 }}>
          <Flex as="nav" gap={{ base: 4, md: 8 }} display={{ base: "none", md: "flex" }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                fontWeight="700"
                color="white"
                borderBottom={pathname === item.href ? "2px solid white" : "2px solid transparent"}
                pb={1}
                _hover={{ textDecoration: "none", opacity: 0.85 }}
              >
                {item.label}
              </Link>
            ))}
          </Flex>

          {sessionControls}
          <Button
            display={{ base: "inline-flex", md: "none" }}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            bg="transparent"
            color="white"
            minW="40px"
            px={2}
            _hover={{ bg: "rgba(255,255,255,.15)" }}
          >
            {menuOpen ? "✕" : "☰"}
          </Button>
        </Flex>
      </Flex>
      {menuOpen && (
        <Flex
          display={{ base: "flex", md: "none" }}
          as="nav"
          direction="column"
          position="absolute"
          left={0}
          right={0}
          top="72px"
          bg="#d72828"
          px={5}
          py={4}
          gap={4}
          boxShadow="0 8px 18px rgba(0,0,0,.18)"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              fontWeight="700"
              color="white"
              _hover={{ textDecoration: "none", opacity: 0.85 }}
            >
              {item.label}
            </Link>
          ))}
        </Flex>
      )}
    </Box>
  );
}
