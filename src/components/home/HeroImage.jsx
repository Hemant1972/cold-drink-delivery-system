// const HeroImage = () => {
//   return (
//     <div className="hidden lg:flex items-center justify-center">

//       <div
//         className="
//           flex
//           h-[500px]
//           w-full
//           items-center
//           justify-center
//           rounded-3xl
//           border-2
//           border-dashed
//           border-red-300
//           bg-white
//           text-center
//           text-xl
//           font-semibold
//           text-gray-400
//         "
//       >
//         Hero Image Coming Soon
//       </div>

//     </div>
//   );
// };

// export default HeroImage;


import {
  FiTruck,
  FiDollarSign,
  FiCheckCircle,
  FiGift,
} from "react-icons/fi";

import heroDrinks from "../../assets/images/hero/hero-drinks.png";







// import heroDrinks from "../../assets/images/hero/hero-drinks.png";

const HeroImage = () => {
  return (
    <div className="relative flex items-center justify-center">

      {/* Background Blur 1 */}

      {/* <div
        className="
          absolute
          -left-10
          top-10
          h-40
          w-40
          rounded-full
          bg-red-300/30
          blur-3xl
        "
      /> */}

<div
  aria-hidden="true"
  className="
    absolute
    -left-10
    top-10
    h-40
    w-40
    rounded-full
    bg-red-300/30
    blur-3xl
    animate-pulse-glow
  "
/>


      {/* Background Blur 2 */}

      {/* <div
        className="
          absolute
          -right-6
          bottom-10
          h-52
          w-52
          rounded-full
          bg-blue-300/30
          blur-3xl
        "
      /> */}


   <div
  aria-hidden="true"
  className="
    absolute
    -right-6
    bottom-10
    h-52
    w-52
    rounded-full
    bg-blue-300/30
    blur-3xl
    animate-pulse-glow
  "
/>

      {/* Background Blur 3 */}

      {/* <div
        className="
          absolute
          top-1/2
          left-1/2
          h-72
          w-72
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-yellow-200/20
          blur-[100px]
        "
      /> */}

      <div
  aria-hidden="true"
  className="
    absolute
    top-1/2
    left-1/2
    h-72
    w-72
    -translate-x-1/2
    -translate-y-1/2
    rounded-full
    bg-yellow-200/20
    blur-[100px]
    animate-pulse-glow
  "
/>

      {/* Main Image Container */}

      {/* <div
        className="
          relative
          z-10
          w-full
          max-w-2xl
          transition-all
          duration-500
          hover:scale-[1.03]
        "
      > */}

<div
  className="
    relative
    z-10
    w-full
    max-w-2xl

    transition-all
    duration-500

    hover:scale-[1.03]

    animate-float-slow
  "
>




        {/* Premium Shadow */}

        <div
          className="
            absolute
            inset-0
            rounded-[40px]
            bg-black/10
            blur-3xl
            scale-95
          "
        />

        {/* Image */}

        <img
          src={heroDrinks}
          alt="Wholesale Cold Drinks"
          draggable={false}
          className="
            relative
            z-10
            w-full
            object-contain
            drop-shadow-[0_30px_60px_rgba(0,0,0,0.25)]
            select-none
            transition-transform
            duration-500
            hover:scale-105
          "
        />
        {/* Offer Badge */}

<div
  className="
    absolute
    left-0
    top-6
    z-20
    hidden
    rounded-2xl
    border
    border-white/40
    bg-white/70
    px-5
    py-3
    shadow-xl
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-1
    lg:block
  "
>
  <div className="flex items-center gap-3">
    <div className="rounded-full bg-red-100 p-2 text-primary">
      <FiGift />
    </div>

    <div>
      <p className="text-xs text-gray-500">
        Limited Offer
      </p>

      <h4 className="font-bold text-heading">
        Up to 25% OFF
      </h4>
    </div>
  </div>
</div>
{/* COD */}

<div
  className="
    absolute
    right-0
    top-24
    z-20
    hidden
    rounded-2xl
    border
    border-white/40
    bg-white/70
    px-5
    py-3
    shadow-xl
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-1
    lg:block
  "
>
  <div className="flex items-center gap-3">
    <div className="rounded-full bg-green-100 p-2 text-green-600">
      <FiDollarSign />
    </div>

    <div>
      <p className="text-xs text-gray-500">
        Payment
      </p>

      <h4 className="font-bold">
        Cash On Delivery
      </h4>
    </div>
  </div>
</div>

{/* Fast Delivery */}

<div
  className="
    absolute
    bottom-16
    right-2
    z-20
    hidden
    rounded-2xl
    border
    border-white/40
    bg-white/70
    px-5
    py-3
    shadow-xl
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-1
    lg:block
  "
>
  <div className="flex items-center gap-3">
    <div className="rounded-full bg-blue-100 p-2 text-blue-600">
      <FiTruck />
    </div>

    <div>
      <p className="text-xs text-gray-500">
        Delivery
      </p>

      <h4 className="font-bold">
        Same Day Delivery
      </h4>
    </div>
  </div>
</div>


{/* Genuine Products */}

<div
  className="
    absolute
    bottom-8
    left-2
    z-20
    hidden
    rounded-2xl
    border
    border-white/40
    bg-white/70
    px-5
    py-3
    shadow-xl
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-1
    lg:block
  "
>
  <div className="flex items-center gap-3">
    <div className="rounded-full bg-yellow-100 p-2 text-yellow-600">
      <FiCheckCircle />
    </div>

    <div>
      <p className="text-xs text-gray-500">
        Quality
      </p>

      <h4 className="font-bold">
        100% Genuine
      </h4>
    </div>
  </div>
</div>



      </div>
    </div>
  );
};

export default HeroImage;