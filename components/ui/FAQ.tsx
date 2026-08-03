"use client";

import { useState } from "react";

interface Question {
  question: string;
  answer: string;
}

interface Props {
  title?: string;
  questions: Question[];
}

export default function FAQ({ title = "سوالات متداول", questions }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section dir="rtl" className="mx-auto max-w-5xl px-5 py-16">
      <h2 className="mb-10 text-3xl font-black text-green-700">{title}</h2>

      <div className="space-y-4">
        {questions.map((item, index) => (
          <div
            key={item.question}
            className="
overflow-hidden
rounded-2xl
border
border-green-100
bg-white
shadow-sm
"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="
flex
w-full
items-center
justify-between
p-5
text-right
font-bold
"
            >
              <span>🐾 {item.question}</span>

              <span className="text-xl text-green-600">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div
                className="
border-t
border-green-100
p-5
leading-8
text-zinc-600
"
              >
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
