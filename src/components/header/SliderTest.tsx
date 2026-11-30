import { Link } from "react-router-dom";

interface Iprops {
  image: string;
  h4: string;
  h3: string;
  p: string;
}
const SliderTest = ({ image, h4, h3, p }: Iprops) => {
  return (
    <>
      <div className="absolute top-[50%] left-[5%] -translate-y-1/2 ">
        <h4 className=" flex items-start text-[1vw] mb-[0.4vw] uppercase font-bold">
          {h4}
        </h4>
        <h3 className="  text-[3vw] mb-8 text-primary font-bold leading-[1.1]">
          {" "}
          {h3} <br /> 360 Controller
        </h3>
        <p className="flex items-start text-[1.1vw] my-[2.5vw]"> {p} </p>
        <Link className="btn_main" to={""}>
          Shop Now
        </Link>
      </div>
      <img
        className="h-125 w-full flex items-center border-2 border-gray-300 rounded-2xl"
        src={image}
        alt={h3}
      />
    </>
  );
};

export default SliderTest;
