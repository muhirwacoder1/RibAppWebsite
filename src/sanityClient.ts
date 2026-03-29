import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

// Keep these values ready to be replaced once the Sanity project is created.
export const sanityClient = createClient({
  projectId: "ffs3qmmg",
  dataset: "production",
  useCdn: true,
  apiVersion: "2024-03-29",
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}
