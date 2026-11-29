// src/Components/Shared/NewsContent.jsx
import Image from "next/image";
import Link from "next/link";

const BookmarkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
  >
    <path d="M6 3h12v18l-6-4.5L6 21V3z" />
  </svg>
);

const ShareIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="18" cy="5" r="2.5" />
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="19" r="2.5" />
    <path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6" />
  </svg>
);

const StarIcon = ({ filled }) => (
  <svg
    viewBox="0 0 24 24"
    className={`size-5 ${filled ? "text-[#f2994a]" : "text-gray-300"}`}
    fill="currentColor"
  >
    <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1L12 2z" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
    <path d="M12 5C6.5 5 2.7 9 1 12c1.7 3 5.5 7 11 7s9.3-4 11-7c-1.7-3-5.5-7-11-7zm0 11.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
  </svg>
);

const NewsContent = ({ news }) => {
  const { _id, title, details, image_url, author, rating, total_view } = news;

  // "2022-08-25 06:03:00" -> "2022-08-25" (plain string, so no new Date() needed)
  const publishedDate = author?.published_date?.split(" ")[0];

  return (
    <article className="w-full  mb-8 overflow-hidden rounded-lg border border-yellow-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <Image
            src={author?.img}
            alt={author?.name || "Author"}
            width={48}
            height={48}
            className="size-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-700">{author?.name}</h3>
            <p className="text-sm text-gray-500">{publishedDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-500">
          <button
            type="button"
            aria-label="Bookmark"
            className="hover:text-gray-800"
          >
            <BookmarkIcon />
          </button>
          <button
            type="button"
            aria-label="Share"
            className="hover:text-gray-800"
          >
            <ShareIcon />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 p-4">
        <h2 className="text-xl font-semibold leading-9 text-gray-800">
          {title}
        </h2>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg">
          <Image
            src={image_url}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="line-clamp-3 leading-7 text-gray-500">{details}</p>
          <Link
            href={`/news/${_id}`}
            className="font-medium text-[#e58b4c] hover:underline"
          >
            Read More
          </Link>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-200 pt-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} filled={i < Math.round(rating?.number || 0)} />
            ))}
            <span className="ml-2 text-gray-500">{rating?.number}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <EyeIcon />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsContent;
