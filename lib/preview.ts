// Shows review markers ("to confirm", preview banner) everywhere except the production site.
// Vercel sets NEXT_PUBLIC_VERCEL_ENV to "production" only for the main domain deployment.
export const IS_PREVIEW = process.env.NEXT_PUBLIC_VERCEL_ENV !== "production";
