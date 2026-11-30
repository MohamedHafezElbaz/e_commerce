import { useEffect } from "react";
import { useLocation } from "react-router-dom";


const ScrollToTop = () => {

    const {pathname} = useLocation();   

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [pathname]);
  return (
    <div>
      
    </div>
  )
}

// عشان لما اغير الصفحة او اغير ال url يروح لل top بتاع الصفحة
export default ScrollToTop
