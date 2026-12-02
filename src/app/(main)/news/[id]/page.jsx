// src/app/(main)/news/[id]/page.jsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsDetailsById } from "@/lib/data";
import RightSidebar from "@/Components/Homepage/RightSidebar/RightSidebar";

export const generateMetadata = async ({ params }) => {
  const { id } = await params;

  const { data } = await getNewsDetailsById(id);
  const news = data?.[0];

  return {
    title: news.title,
    description: news.description,
  };
};

const ArrowLeftIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-5 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

const NewsPage = async ({ params }) => {
  const { id } = await params;
  const { data } = await getNewsDetailsById(id);
  console.log(data);
  const news = data?.[0];
  if (!news) notFound();

  const { title, details, image_url, category_id } = news;

  return (
    <div className="container mx-auto md:grid grid-cols-4">
      <div className="col-span-3 p-0 md:pr-6">
        <article className="w-full rounded-lg border   border-gray-200 bg-white p-3  shadow-sm sm:p-5">
          {/* Image: width follows the card, height follows the image's own ratio */}
          <Image
            src={image_url}
            alt={title}
            width={0}
            height={0}
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="h-auto w-full rounded-md object-cover"
            priority
          />

          <h1 className="mt-5 text-lg font-semibold leading-8 text-gray-800 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
            {details}
          </p>

          <Link
            href={`/category/${category_id}`}
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#bd1f4f] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#a31943] sm:text-base"
          >
            <ArrowLeftIcon />
            All news in this category
          </Link>
        </article>
      </div>
      <div className="col-span-1">
        <RightSidebar></RightSidebar>
      </div>
    </div>
  );
};

export default NewsPage;
