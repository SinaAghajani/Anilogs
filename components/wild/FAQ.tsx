import FAQ from "@/components/ui/FAQ";

const questions = [
  {
    question: "حیوان وحشی چیست؟",
    answer:
      "حیوانات وحشی در زیستگاه طبیعی خود زندگی می‌کنند و معمولاً توسط انسان اهلی نشده‌اند.",
  },

  {
    question: "چرا حفاظت از حیوانات وحشی مهم است؟",
    answer: "حیوانات وحشی نقش مهمی در تعادل اکوسیستم و سلامت طبیعت دارند.",
  },

  {
    question: "بزرگترین حیوانات وحشی کدام هستند؟",
    answer:
      "فیل‌ها از بزرگترین حیوانات خشکی و نهنگ‌ها از بزرگترین جانوران روی زمین هستند.",
  },
];
export default function DomesticFAQ() {
  return <FAQ title="سوالات درباره حیوانات اهلی" questions={questions} />;
}
