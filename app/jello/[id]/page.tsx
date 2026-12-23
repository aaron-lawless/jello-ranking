import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { submitRanking } from "@/app/actions";
import { Box, Heading, Text } from "@chakra-ui/react";
import { notFound } from "next/navigation";

export default async function JelloPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  const jello = await prisma.jello.findUnique({ where: { id } });
  if (!jello) notFound();

  const rankings = await prisma.ranking.findMany({
    where: { jelloId: id },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  const average = rankings.length
    ? rankings.reduce((total, ranking) => total + Number(ranking.score), 0) / rankings.length
    : null;
  const userId = session?.user?.id;
  const myRanking = userId
    ? rankings.find((ranking) => ranking.userId === userId)
    : undefined;

  const date = jello.date;
  const formattedDate = `${String(date.getUTCMonth() + 1).padStart(2, "0")}/${String(date.getUTCDate()).padStart(2, "0")}/${date.getUTCFullYear()}`;

  async function rank(formData: FormData) {
    "use server";
    await submitRanking(id, Number(formData.get("score")), String(formData.get("comment") || ""));
  }

  return (
    <Box as="main" bg="#f7f7f8" minH="calc(100vh - 72px)" py={{ base: 10, md: 16 }} px={{ base: 5, md: 10 }}>
      <Box maxW="1160px" mx="auto">
        <Box bg="white" borderWidth="1px" borderColor="#d7dce4" rounded="20px" overflow="hidden" boxShadow="0 12px 35px rgba(32,43,60,.08)">
          <Box display="grid" gridTemplateColumns={{ base: "1fr", lg: "1.15fr .85fr" }}>
            <Box bg="#e9e4df" minH={{ base: "320px", lg: "620px" }} display="flex" alignItems="center" justifyContent="center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/jellos/${jello.id}/photo`}
                alt={jello.name}
                style={{ width: "100%", height: "100%", maxHeight: "620px", objectFit: "contain" }}
              />
            </Box>

            <Box p={{ base: 6, md: 10 }} color="#202b3c">
              <Text color="#d72828" fontWeight="700" letterSpacing="widest" fontSize="sm" mb={3}>
                JELLO RANKINGS
              </Text>
              <Heading size={{ base: "xl", md: "2xl" }} lineHeight="1.15">
                {jello.name}
              </Heading>
              <Text color="#687386" mt={3}>
                Added on {formattedDate}
              </Text>
              {jello.jello_maker && (
                <Text color="#687386" mt={2}>
                  Made by <Text as="span" color="#202b3c" fontWeight="700">{jello.jello_maker}</Text>
                </Text>
              )}

              <Box mt={8} pt={7} borderTopWidth="1px" borderColor="#e2e5ea">
                <Text fontSize="sm" color="#687386" fontWeight="700" textTransform="uppercase">
                  Cook Book / Description
                </Text>
                <Text mt={3} color="#526584" lineHeight="1.7" whiteSpace="pre-wrap">
                  {jello.description || "No description has been added."}
                </Text>
              </Box>

              <Box mt={8} rounded="14px" bg="#fff4f4" borderWidth="1px" borderColor="#f1cccc" p={5}>
                <Text fontSize="sm" color="#687386" fontWeight="700" textTransform="uppercase">
                  Official average
                </Text>
                <Heading size="2xl" color="#d72828" mt={1}>
                  {average === null ? "—" : average.toFixed(2)}
                </Heading>
                <Text color="#687386" mt={1}>
                  {rankings.length} {rankings.length === 1 ? "rating" : "ratings"}
                </Text>
              </Box>

              {session ? (
                <form action={rank} style={{ marginTop: "32px" }}>
                  <label htmlFor="score" style={{ display: "block", marginBottom: "8px", color: "#202b3c", fontWeight: 700 }}>
                    Your score
                  </label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <input
                      id="score"
                      name="score"
                      type="number"
                      min="1"
                      max="5"
                      step="0.01"
                      defaultValue={myRanking ? Number(myRanking.score).toFixed(2) : "5.00"}
                      style={{
                        height: "48px",
                        minWidth: "90px",
                        border: "1px solid #cbd2dc",
                        borderRadius: "8px",
                        background: "white",
                        color: "#202b3c",
                        padding: "0 12px",
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        height: "48px",
                        border: 0,
                        borderRadius: "8px",
                        background: "#d72828",
                        color: "white",
                        fontWeight: 700,
                        padding: "0 20px",
                      }}
                    >
                      {myRanking ? "Update ranking" : "Submit ranking"}
                    </button>
                  </div>
                  <label htmlFor="comment" style={{ display: "block", margin: "16px 0 8px", color: "#202b3c", fontWeight: 700 }}>
                    Comment
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    defaultValue={myRanking?.comment ?? ""}
                    placeholder="Share your thoughts..."
                    rows={3}
                    style={{
                      width: "100%",
                      border: "1px solid #cbd2dc",
                      borderRadius: "8px",
                      background: "white",
                      color: "#202b3c",
                      padding: "10px 12px",
                    }}
                  />
                </form>
              ) : (
                <Text mt={8} color="#687386" fontSize="sm">
                  Sign in to submit a ranking.
                </Text>
              )}
            </Box>
          </Box>
        </Box>

        <Box mt={8} bg="white" borderWidth="1px" borderColor="#d7dce4" rounded="20px" p={{ base: 5, md: 8 }}>
          <Heading size="lg" color="#202b3c">Rater Comments</Heading>
          {rankings.length === 0 ? (
            <Text mt={5} color="#687386">No ratings yet.</Text>
          ) : (
            <Box mt={5}>
              {rankings.map((ranking) => (
                <Box key={`${ranking.userId}-${ranking.jelloId}`} py={5} borderTopWidth="1px" borderColor="#e2e5ea">
                  <Box display="flex" justifyContent="space-between" gap={4} alignItems="start">
                    <Text fontWeight="700" color="#202b3c">{ranking.user.name}</Text>
                    <Text fontWeight="700" color="#d72828">{Number(ranking.score).toFixed(2)}</Text>
                  </Box>
                  {ranking.comment ? (
                    <Text mt={2} color="#526584" lineHeight="1.7" whiteSpace="pre-wrap">{ranking.comment}</Text>
                  ) : (
                    <Text mt={2} color="#687386" fontSize="sm">No comment added.</Text>
                  )}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
