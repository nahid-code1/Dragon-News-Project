import LeftSidebar from "@/Components/Homepage/LeftSidebar/LeftSidebar";
import NewsContent from "@/Components/Homepage/NewsContent/NewsContent";
import RightSidebar from "@/Components/Homepage/RightSidebar/RightSidebar";
import React from "react";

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
const categoryNews = async ({ params }) => {
  const { id } = await params;
  const { data } = await getCategories();
  const categories = data.news_category;
  const newsData = await getNewsByCategory(id);
  const categoryNews = newsData.data;
  console.log(id);
  return (
    <div className=" md:grid grid-cols-4 container mx-0 md:mx-auto my-2">
      <section className="col-span-1 ">
        <LeftSidebar categories={categories} activeId={"1"}></LeftSidebar>
      </section>
      <section className="col-span-2 flex-col md:mr-6">
        {categoryNews.length > 0 ? (
          categoryNews.map((news) => (
            <NewsContent key={news._id} news={news}></NewsContent>
          ))
        ) : (
          <div className="flex justify-center  min-h-[50vh] items-center">
            <h4 className=" text-3xl text-center md:text-4xl text-gray-400">
              No news found in this category
            </h4>
          </div>
        )}
      </section>
      <section className="col-span-1 ">
        <RightSidebar></RightSidebar>
      </section>
    </div>
  );
};

export default categoryNews;
