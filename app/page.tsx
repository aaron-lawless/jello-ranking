import { Box, Button, Grid, Heading, Link, Text, VStack } from "@chakra-ui/react";
import Image from "next/image";

function CalendarIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect x="6" y="9" width="32" height="29" rx="3" fill="#d72828" />
      <path d="M13 5v8M31 5v8" stroke="#d72828" strokeWidth="4" strokeLinecap="round" />
      <path d="m13 25 6 6 12-12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function JelloIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M8 24c0-8 6-14 14-14s14 6 14 14v9H8v-9Z" fill="#d72828" />
      <circle cx="16" cy="20" r="2" fill="white" />
      <circle cx="25" cy="16" r="2" fill="white" />
      <circle cx="29" cy="24" r="2" fill="white" />
      <circle cx="18" cy="28" r="2" fill="white" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Box
        as="section"
        minH="calc(80vh - 60px)"
        bg="#d72828"
        color="white"
        display="flex"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        px={6}
      >
        <VStack gap={6} mt="-8">
          <Text fontWeight="700" fontSize={{ base: "md", md: "xl" }}>
            This is Jello Rankings
          </Text>
          <Heading as="h1" size={{ base: "2xl", md: "4xl" }}>
            We&apos;re on the search for the perfect Jello
          </Heading>
          <Button
            asChild
            size="lg"
            bg="#8f171f"
            color="white"
            borderRadius="sm"
            px={8}
            _hover={{ bg: "#711219" }}
          >
            <Link href="/ratings" _hover={{ textDecoration: "none" }}>
              View the Ratings
            </Link>
          </Button>
        </VStack>
      </Box>

      <Box as="section" bg="#fff" color="#111" py={{ base: 14, md: 24 }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
          gap={{ base: 12, lg: 16 }}
          alignItems="center"
          maxW="1160px"
          mx="auto"
          px={{ base: 6, md: 10 }}
        >
          <Box>
            <Heading as="h2" size={{ base: "xl", md: "3xl" }} mb={5}>
              We won&apos;t stop until we find it
            </Heading>
            <Text color="#687386" fontSize={{ base: "md", md: "xl" }} lineHeight="1.7" mb={9}>
              A while ago we set out on a mission to find the perfect Jello.
              Along the way we&apos;ve discovered many great ones but we&apos;re still searching for the perfect one.
            </Text>

            <Grid templateColumns="54px 1fr" gap={5} mb={6}>
              <CalendarIcon />
              <Box>
                <Heading as="h3" size="sm" mb={2}>
                  Every gathering we rank a Jello
                </Heading>
                <Text color="#687386">
                  We all sit down around a table to officially rate a Jello.
                </Text>
              </Box>
            </Grid>

            <Grid templateColumns="54px 1fr" gap={5} mb={8}>
              <JelloIcon />
              <Box>
                <Heading as="h3" size="sm" mb={2}>
                  Every Jello is a contender
                </Heading>
                <Text color="#687386">
                  Every maker that puts their best Jello forward.
                </Text>
              </Box>
            </Grid>

            <Link href="/ratings" color="#d72828" fontWeight="700" _hover={{ textDecoration: "underline" }}>
              Help us pick our next Jello →
            </Link>
          </Box>

          <Box
            borderRadius="20px"
            overflow="hidden"
            minH={{ base: "280px", md: "440px" }}
            position="relative"
          >
            <Image
              src="/jello-thursday-group.jpg"
              alt="The Jello Rankings group gathered around a table for a tasting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Grid>
      </Box>
    </>
  );
}
