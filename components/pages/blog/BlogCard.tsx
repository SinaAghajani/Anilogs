import Image from "next/image";

interface Props {
  title: string;

  image?: string;

  description: string;

  author?: string;
}

export default function BlogCard({
  title,

  image,

  description,

  author,
}: Props) {
  return (
    <div
      dir="rtl"
      className="
      overflow-hidden
      rounded-3xl
      bg-white
      shadow-md
      transition
      hover:-translate-y-1
      hover:shadow-xl
      "
    >
      {/* تصویر */}

      <div
        className="
        relative
        h-60
        bg-green-100
        "
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="
              object-cover
              "
          />
        ) : (
          <div
            className="
              flex
              h-full
              items-center
              justify-center
              text-6xl
              "
          >
            🐾
          </div>
        )}
      </div>

      {/* محتوا */}

      <div
        className="
        p-6
        "
      >
        <h2
          className="
          text-2xl
          font-black
          text-green-800
          "
        >
          {title}
        </h2>

        <p
          className="
          mt-4
          leading-8
          text-zinc-600
          "
        >
          {description}
        </p>

        {author && (
          <p
            className="
              mt-5
              border-t
              pt-4
              text-sm
              text-green-700
              "
          >
            ✍️ نویسنده: {author}
          </p>
        )}
      </div>
    </div>
  );
}
