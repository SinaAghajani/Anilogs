import BlogCard from "./BlogCard";

const posts = [
  {
    title: "زندگی شیرها در طبیعت",
    image: "/images/blog/lion.jpg",
    description: "آشنایی با رفتار، شکار و زندگی اجتماعی شیرها.",
    author: "علی رضایی",
  },

  {
    title: "رازهای زندگی گربه‌ها",
    image: "/images/blog/cat.jpg",
    description: "شناخت ویژگی‌های رفتاری گربه‌های خانگی.",
    author: "مریم احمدی",
  },

  {
    title: "اسب؛ همراه قدیمی انسان",
    image: "/images/blog/horse.jpg",
    description: "بررسی تاریخچه و اهمیت اسب در زندگی انسان.",
    author: "حسین کریمی",
  },
];

export default function BlogList() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <h1 className="mb-10 text-4xl font-black">آخرین مقالات</h1>

      <div className="grid gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.title} {...post} />
        ))}
      </div>
    </section>
  );
}
