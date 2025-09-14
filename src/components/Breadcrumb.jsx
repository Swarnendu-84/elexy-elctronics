import React from "react";
import { useLocation } from "react-router";
import { Link } from "react-router";

function Breadcrumb({ link, message }) {
  const { pathname } = useLocation();
  const paths = pathname.split("/").filter(Boolean);

  return (
    <div style={{ backgroundImage: `url(/images/bradcrumb.png)` }}>
      <div className="max-w-[1140px] mx-auto flex flex-col items-center space-y-3 py-7 ">
        {message && (
          <h1 className="text-white font-semibold text-4xl uppercase">
            {message}
          </h1>
        )}
        <h2 className="text-white text-3xl uppercase">{link}</h2>
        <p className="text-white uppercase ">
          <Link className="text-blue-600" to="/">
            Home
          </Link>
          {paths.map((p, i) => {
            return (
              <span key={i}>
                {" / "}
                <span>{p}</span>
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}

export default Breadcrumb;
