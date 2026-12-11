import Social_SignIn from "@/Components/Shared/Social_SignIn";
import React from "react";

const RightSidebar = () => {
  return (
    <div>
      <h3 className="text-4 hidden md:flex md:text-xl font-semibold mb-5">
        Login With
      </h3>
      <div className="hidden md:flex ">
        {/* Google */}
        <Social_SignIn></Social_SignIn>
      </div>
    </div>
  );
};

export default RightSidebar;
