"use client";

import {
  Box,
  Button,
  Heading,
  Input,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";

type Rater = {
  id: string;
  name: string;
  average: number | null;
  count: number;
};

export default function RatersPage() {
  const [raters, setRaters] = useState<Rater[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/raters")
      .then((response) => response.json())
      .then((data) => setRaters(data.raters ?? []))
      .finally(() => setLoading(false));
  }, []);

  const filteredRaters = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return raters;
    return raters.filter((rater) => rater.name.toLowerCase().includes(query));
  }, [raters, search]);

  function downloadCsv() {
    const rows = [
      ["Rater Name", "Title", "Average Rating", "Total # of Ratings"],
      ...filteredRaters.map((rater) => [
        rater.name,
        rater.average !== null && rater.average >= 4.5 ? "Inner Circle" : "Rater",
        rater.average?.toFixed(2) ?? "",
        rater.count.toString(),
      ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "raters.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Box bg="#f7f7f8" minH="calc(100vh - 72px)" px={{ base: 5, md: 10 }} py={{ base: 10, md: 16 }}>
      <Box maxW="1360px" mx="auto">
        <VStack gap={2} textAlign="center" mb={10}>
          <Heading size={{ base: "xl", md: "2xl" }} color="#202b3c">
            All Raters
          </Heading>
          <Text color="#687386" maxW="980px" lineHeight="1.55" fontSize={{ base: "md", md: "lg" }}>
            A breakdown of stats for all of our raters. Raters are sorted by average rating,
            with the highest-rated raters shown first.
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
              placeholder="Type here to search for a rater"
              bg="white"
              h="50px"
              pl="48px"
              color="#202b3c"
              borderRadius="10px"
              borderColor="#cbd2dc"
              _placeholder={{ color: "#9aa3b2" }}
            />
          </Box>
          <Button
            onClick={downloadCsv}
            bg="#ad1f2d"
            color="white"
            h="50px"
            px={6}
            flex={{ base: "1", md: "0" }}
            _hover={{ bg: "#891821" }}
          >
            Download
          </Button>
        </Box>

        <Table.ScrollArea rounded="md" borderWidth="1px" borderColor="#d7dce4" bg="white">
          <Table.Root variant="line" size="lg" minW="760px">
            <Table.Header bg="#e6e6e6">
              <Table.Row>
                <Table.ColumnHeader color="#526584" fontWeight="700">Rater Name</Table.ColumnHeader>
                <Table.ColumnHeader color="#526584" fontWeight="700">Title</Table.ColumnHeader>
                <Table.ColumnHeader color="#526584" fontWeight="700">Average Rating</Table.ColumnHeader>
                <Table.ColumnHeader color="#526584" fontWeight="700">Total # of Ratings</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {loading ? (
                <Table.Row>
                  <Table.Cell colSpan={4} color="#687386">Loading raters…</Table.Cell>
                </Table.Row>
              ) : filteredRaters.length === 0 ? (
                <Table.Row>
                  <Table.Cell colSpan={4} color="#687386">No raters found.</Table.Cell>
                </Table.Row>
              ) : (
                filteredRaters.map((rater) => (
                  <Table.Row key={rater.id}>
                    <Table.Cell color="#687386">{rater.name}</Table.Cell>
                    <Table.Cell>
                      <Text color="#687386">
                        {rater.average !== null && rater.average >= 4.5 ? "Inner Circle" : "Rater"}
                      </Text>
                    </Table.Cell>
                    <Table.Cell color="#687386">
                      {rater.average === null ? "—" : rater.average.toFixed(2)}
                    </Table.Cell>
                    <Table.Cell color="#687386">{rater.count}</Table.Cell>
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
