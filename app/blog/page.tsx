import BlogList from "@/components/pages/blog/BlogList";

export const metadata = {
  title: "بلاگ | AniLogs",
};

export default function BlogPage() {
  return (
    <main dir="rtl">
      <BlogList />
    </main>
  );
}
