import React from "react";
import CategoriesSlider from "../categorySlider/page";
import getAllCategories from "@/app/Api/category.api";

export default async function AllCategories() {
  const data = await getAllCategories();
  return (
    <div>
      <CategoriesSlider dataList={data} />
    </div>
  );
}
