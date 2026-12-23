"use client";

import { Box, Button, Heading, Input, Link, Table, Text, VStack } from "@chakra-ui/react";
import { useMemo, useState } from "react";

type Rating = {
  id: string;
  name: string;
  average: number | null;
  raters: number;
  dateOfCreation: string;
  description: string | null;
};

export default function RatingsTable({
  ratings,
  canCreate,
}: {
  ratings: Rating[];
  canCreate: boolean;
}) {
  const [search, setSearch] = useState("");
  const filteredRatings = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return ratings;
    return ratings.filter(
      (rating) =>
        rating.name.toLowerCase().includes(query) ||
        rating.description?.toLowerCase().includes(query),
    );
  }, [ratings, search]);

  function downloadCsv() {
    const rows = [
      ["Jello Name", "Average", "Total Raters", "Date of Creation", "Cook Book"],
      ...filteredRatings.map((rating) => [
        rating.name,
        rating.average?.toFixed(2) ?? "",
        rating.raters.toString(),
        rating.dateOfCreation,
        rating.description ?? "",
      ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "ratings.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Box bg="#f7f7f8" minH="calc(100vh - 72px)" px={{ base: 5, md: 10 }} py={{ base: 10, md: 16 }}>
      <Box maxW="1360px" mx="auto">
        <VStack gap={2} textAlign="center" mb={10}>
          <Heading size={{ base: "xl", md: "2xl" }} color="#202b3c">
            The Official Ratings
          </Heading>
          <Text color="#687386" maxW="980px" lineHeight="1.55" fontSize={{ base: "md", md: "lg" }}>
            The following list is the official ratings from the Jello Thursday community.
            Ratings are sorted from highest to lowest based on their average rating.
          </Text>
        </VStack>

        <Box display="flex" gap={3} mb={8} flexWrap="wrap">
          <Box position="relative" flex={{ base: "1 1 100%", md: "1" }} minW={{ md: "260px" }}>
            <Box position="absolute" left="16px" top="16px" zIndex="1" pointerEvents="none">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="#9aa3b2" strokeWidth="2" />
                <path d="m16.5 16.5 4 4" stroke="#9aa3b2" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Box>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Type here to search for a Jello"
              bg="white"
              h="50px"
              pl="48px"
              color="#202b3c"
              borderRadius="10px"
              borderColor="#cbd2dc"
              _placeholder={{ color: "#9aa3b2" }}
            />
          </Box>
          <Button onClick={downloadCsv} bg="#ad1f2d" color="white" h="50px" px={6} flex={{ base: "1", md: "0" }} _hover={{ bg: "#891821" }}>
            Download
          </Button>
          {canCreate && (
            <Button
              asChild
              bg="#d72828"
              color="white"
              h="50px"
              px={6}
              flex={{ base: "1", md: "0" }}
              _hover={{ bg: "#b51f1f" }}
            >
              <Link href="/jello/new" _hover={{ textDecoration: "none" }}>
                New Jello +
              </Link>
            </Button>
          )}
        </Box>

        <Table.ScrollArea rounded="md" borderWidth="1px" borderColor="#d7dce4" bg="white">
          <Table.Root variant="line" size="lg" minW="900px">
            <Table.Header bg="#e6e6e6">
              <Table.Row>
                {["Jello Name", "Average", "Total Raters", "Date of Creation", "Cook Book"].map((header) => (
                  <Table.ColumnHeader key={header} color="#526584" fontWeight="700">
                    {header}
                  </Table.ColumnHeader>
                ))}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredRatings.length === 0 ? (
                <Table.Row>
                  <Table.Cell colSpan={5} color="#687386">No ratings found.</Table.Cell>
                </Table.Row>
              ) : (
                filteredRatings.map((rating) => (
                  <Table.Row
                    key={rating.id}
                    cursor="pointer"
                    _hover={{ bg: "#f5f7fa" }}
                    onClick={() => { window.location.href = `/jello/${rating.id}`; }}
                  >
                    <Table.Cell color="#687386">
                      <Link
                        href={`/jello/${rating.id}`}
                        color="#526584"
                        fontWeight="700"
                        _hover={{ textDecoration: "underline" }}
                        onClick={(event) => event.stopPropagation()}
                      >
                        {rating.name}
                      </Link>
                    </Table.Cell>
                    <Table.Cell color="#687386">{rating.average?.toFixed(2) ?? "—"}</Table.Cell>
                    <Table.Cell color="#687386">{rating.raters}</Table.Cell>
                    <Table.Cell color="#687386">{rating.dateOfCreation}</Table.Cell>
                    <Table.Cell color="#687386">{rating.description || "—"}</Table.Cell>
                  </Table.Row>
                ))
              )}
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      </Box>
    </Box>
  );
}
