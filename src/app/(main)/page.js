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
      <section className="col-span-1 border">
        <h3 className="text-4 md:text-xl font-semibold">All Categories</h3>
        <ul className=" pl-12 text-gray-500">
          {categories.map((category) => (
            <li
              key={category.category_id}
              className="font-mediumn text-sm md:text-xl py-1 md:py-4"
            >
              {category.category_name}
            </li>
          ))}
        </ul>
      </section>
      <section className="col-span-2 border">News section</section>
      <section className="col-span-1 border">Social login</section>
    </div>
  );
}
