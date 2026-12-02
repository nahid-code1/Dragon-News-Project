import Link from "next/link";
import React from "react";

const LeftSidebar = ({ categories, activeId }) => {
  // console.log(activeId);
  return (
    <div>
      <h3 className="text-4 md:text-xl font-semibold">All Categories</h3>
      <ul className="  text-gray-500">
        {categories.map((category) => (
          <li
            key={category.category_id}
            className={`${activeId === category.category_id && "bg-gray-200 rounded-2xl"} mr-6 font-mediumn text-sm md:text-xl  `}
          >
            <Link
              href={`/category/${category.category_id}`}
              className="block py-1 md:py-4 pl-12 "
            >
              {category.category_name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftSidebar;
