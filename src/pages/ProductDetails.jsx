import React, { useEffect, useState } from "react";
import SingleProduct from "../components/SingleProduct";
import { Link, useParams } from "react-router";
import axios from "axios";

function ProductDetails() {
  const [singleProduct, setSingleProduct] = useState();
  const currency = "$";
  const { id } = useParams();

  //   console.log(id);
  const getSingleProduct = async () => {
    try {
      const res = await axios.get(`/products.json`);

      const product = res.data.products.find(
        (item) => String(item.id) === String(id)
      );
      console.log(product);
      setSingleProduct(product);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getSingleProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!singleProduct) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <div style={{ backgroundImage: `url(/images/bradcrumb.png)` }}>
        <div className="max-w-[1140px] mx-auto flex flex-col items-center space-y-3 py-7 ">
          <p className="text-white uppercase ">
            <Link className="text-blue-600" to="/">
              Home
            </Link>
            <span className="text-white"> / Product Details</span>
          </p>
        </div>
      </div>
      <SingleProduct item={singleProduct} currency={currency} />
    </>
  );
}

export default ProductDetails;
