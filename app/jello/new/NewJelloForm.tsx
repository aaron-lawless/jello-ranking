"use client";

import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  Text,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";

export default function NewJelloForm({
  action,
}: {
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <Box bg="#f7f7f8" minH="calc(100vh - 72px)" py={{ base: 10, md: 16 }} px={5}>
      <Box maxW="760px" mx="auto">
        <VStack align="start" gap={2} mb={8}>
          <Heading color="#202b3c" size={{ base: "xl", md: "2xl" }}>
            Add a Jello
          </Heading>
          <Text color="#687386">
            Enter the Jello details and choose a photo to add it to the official ratings.
          </Text>
        </VStack>

        <Box bg="white" borderWidth="1px" borderColor="#d7dce4" rounded="xl" p={{ base: 5, md: 8 }}>
          <form action={action}>
            <VStack align="stretch" gap={6}>
            <Field.Root>
              <Field.Label color="#202b3c" fontWeight="700">
                Jello name
              </Field.Label>
              <Input
                name="name"
                required
                placeholder="e.g. Raspberry Crown Jello"
                h="48px"
                bg="white"
                color="#202b3c"
                _placeholder={{ color: "#687386" }}
              />
            </Field.Root>

            <Field.Root>
              <Field.Label color="#202b3c" fontWeight="700">
                Date
              </Field.Label>
              <Input
                name="date"
                type="date"
                required
                h="48px"
                bg="white"
                color="#202b3c"
                colorScheme="dark"
              />
            </Field.Root>

            <Field.Root>
              <Field.Label color="#202b3c" fontWeight="700">
                Jello maker
              </Field.Label>
              <Input
                name="jello_maker"
                placeholder="Who made this Jello?"
                h="48px"
                bg="white"
                color="#202b3c"
                _placeholder={{ color: "#687386" }}
              />
            </Field.Root>

            <Field.Root>
              <Field.Label color="#202b3c" fontWeight="700">
                Cook Book / Description
              </Field.Label>
              <Textarea
                name="description"
                rows={4}
                placeholder="Add a note (optional)"
                bg="white"
                color="#202b3c"
                _placeholder={{ color: "#687386" }}
              />
            </Field.Root>

            <Field.Root>
              <Field.Label color="#202b3c" fontWeight="700">
                Photo
              </Field.Label>
              <Input
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                h="48px"
                p="8px"
                bg="white"
                color="#202b3c"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setPreview(file ? URL.createObjectURL(file) : null);
                }}
              />
              <Field.HelperText color="#687386">
                JPEG, PNG or WebP, up to 2 MB.
              </Field.HelperText>
            </Field.Root>

            {preview && (
              <Box>
                <Text mb={2} fontSize="sm" fontWeight="700" color="#202b3c">
                  Preview
                </Text>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Selected Jello preview"
                  style={{
                    maxHeight: "280px",
                    width: "100%",
                    objectFit: "contain",
                    borderRadius: "12px",
                    background: "#f3f4f6",
                  }}
                />
              </Box>
            )}

            <Button
              type="submit"
              bg="#d72828"
              color="white"
              h="48px"
              _hover={{ bg: "#b51f1f" }}
            >
              Add Jello
            </Button>
            </VStack>
          </form>
        </Box>
      </Box>
    </Box>
  );
}
