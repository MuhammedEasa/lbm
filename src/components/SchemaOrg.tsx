export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "School",
    name: "LBM CBSE School for Girls",
    alternateName: "Latheefa Beevi Memorial CBSE School",
    url: "https://www.lbmcbseschool.com",
    logo: "https://www.lbmcbseschool.com/logo.png",
    image: "https://www.lbmcbseschool.com/images/hero-school.jpeg",
    description:
      "Latheefa Beevi Memorial CBSE School for Girls — CBSE affiliated school from LKG to Class 10, located in Ayathil, Kollam, Kerala. Academic excellence with Islamic education.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hujjaj Palli Road, Ayathil",
      addressLocality: "Kollam",
      postalCode: "691004",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    telephone: ["+919562596666", "+919895122818"],
    email: "lbmcbseschool@gmail.com",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 8.895906,
      longitude: 76.630693,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "15:30",
      },
    ],
    educationalCredentialAwarded: "CBSE Secondary School Certificate",
    teaches: ["CBSE Curriculum", "Quran", "Tajweed", "Arabic Language", "Islamic Studies"],
    sameAs: ["https://www.youtube.com/@AlHafizsahadMedia"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}