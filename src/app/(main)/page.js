import LeftSidebar from "@/Components/Homepage/LeftSidebar/LeftSidebar";
import RightSidebar from "@/Components/Homepage/RightSidebar/RightSidebar";
import Image from "next/image";

const getCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  return res.json();
};
export default async function Home() {
  const { data } = await getCategories();
  const categories = data.news_category;
  return (
    <div className=" md:grid grid-cols-4 container mx-auto my-2">
      <section className="col-span-1 ">
        <LeftSidebar categories={categories} activeId={"1"}></LeftSidebar>
      </section>
      <section className="col-span-2 ">News section</section>
      <section className="col-span-1 ">
        <RightSidebar></RightSidebar>
      </section>
    </div>
  );
}
