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

async function compressMobilePhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  const image = bitmap
    ? bitmap
    : await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error("This photo format cannot be opened by the browser."));
        element.src = URL.createObjectURL(file);
      });

  const sourceWidth = "width" in image ? image.width : 0;
  const sourceHeight = "height" in image ? image.height : 0;
  const scale = Math.min(1, 2000 / Math.max(sourceWidth, sourceHeight));
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to process this photo.");
  context.drawImage(image, 0, 0, width, height);

  let quality = 0.82;
  let blob: Blob | null = null;
  do {
    blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (blob && blob.size <= 2 * 1024 * 1024) break;
    quality -= 0.1;
  } while (quality >= 0.5);

  if (bitmap) bitmap.close();
  if (!blob) throw new Error("Unable to compress this photo.");
  if (blob.size > 2 * 1024 * 1024) throw new Error("Unable to reduce this photo below 2 MB.");
  return new File([blob], "jello-photo.jpg", { type: "image/jpeg" });
}

export default function NewJelloForm({
  action,
}: {
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const photo = formData.get("photo");
    if (!(photo instanceof File) || photo.size === 0) {
      setStatus("Please choose a photo.");
      return;
    }

    try {
      setStatus("Preparing photo...");
      const compressed = await compressMobilePhoto(photo);
      formData.set("photo", compressed);
      setPreview(URL.createObjectURL(compressed));
      await action(formData);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to upload this photo.");
    }
  }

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
          <form onSubmit={handleSubmit}>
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
                accept="image/*"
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
                iPhone/Android photos are converted to JPEG when the browser supports the format.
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
            {status && (
              <Text color="#b42318" fontWeight="700">
                {status}
              </Text>
            )}
            </VStack>
          </form>
        </Box>
      </Box>
    </Box>
  );
}
