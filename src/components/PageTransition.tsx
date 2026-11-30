import type { ReactNode } from "react";
import { motion } from "framer-motion";

type PageTransitionProps = {
  children: ReactNode;
};

const PageTransition = ({ children }: PageTransitionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 , y: 20 }}
      animate={{ opacity: 1 , y: 0 }}
      exit={{ opacity: 0 , y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};




// عشان لما اتنقل من صفحة لصفحة يبقى فى ترانزيشن خفيف كده بيخلى الصفحة تظهر بشكل سلس بدل ما تظهر فجأة 
// جبته من مكتبة framer-motion 
export default PageTransition;
