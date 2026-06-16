import { createFileRoute } from "@tanstack/react-router";
import SalonHome from "@/components/salon/SalonHome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lifestyle Unisex Salon | Best Hair & Beauty Salon in New Delhi" },
      { name: "description", content: "Lifestyle Unisex Salon in Khan Market, New Delhi. Expert haircut, bridal makeup, hair color, facial, keratin, threading & more. Book your appointment today!" },
      { name: "keywords", content: "best salon in delhi, unisex salon near me, hair salon new delhi, bridal makeup delhi, keratin treatment, hair spa, affordable salon khan market" },
      { property: "og:title", content: "Lifestyle Unisex Salon | Khan Market, New Delhi" },
      { property: "og:description", content: "Premium hair, beauty & grooming services for men & women. 14+ years of excellence. Book an appointment today!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalonHome,
});
