import AboutContent from "@/components/pages/about/AboutContent";

export const metadata = {
  title: "درباره ما | AniLogs",
  description: "با AniLogs، وبلاگ معرفی و شناخت حیوانات اهلی و وحشی آشنا شوید.",
};

export default function AboutPage() {
  return (
    <main dir="rtl">
      <AboutContent />
    </main>
  );
}
