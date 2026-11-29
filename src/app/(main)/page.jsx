import LeftSidebar from "@/Components/Homepage/LeftSidebar/LeftSidebar";
import NewsContent from "@/Components/Homepage/NewsContent/NewsContent";
import RightSidebar from "@/Components/Homepage/RightSidebar/RightSidebar";
import Image from "next/image";

const getCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  return res.json();
};
const getNewsByCategory = async (category_id) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${category_id}`,
  );
  return res.json();
};
export default async function Home() {
  const { data } = await getCategories();
  const categories = data.news_category;

  const newsData = await getNewsByCategory("02");
  const categoryNews = newsData.data;
  // console.log(categoryNews);
  return (
    <div className=" md:grid grid-cols-4 container mx-4 md:mx-auto my-2">
      <section className="col-span-1 ">
        <LeftSidebar categories={categories} activeId={"1"}></LeftSidebar>
      </section>
      <section className="col-span-2 flex-col mr-0 md:mr-6">
        {categoryNews.map((news) => (
          <NewsContent key={news._id} news={news}></NewsContent>
        ))}
      </section>
      <section className="col-span-1 ">
        <RightSidebar></RightSidebar>
      </section>
    </div>
  );
}
