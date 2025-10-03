import { motion } from "framer-motion";

export default function Header() {
  return (
    <header id="home" className="section py-16 px-4 overflow-x-hidden">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <div className="bg-white/60 backdrop-blur-md p-10 max-w-md">
            <h1 className="text-4xl text-[#254d4d] mb-4">
              We Help You Make Modern Interior
            </h1>
            <p className="text-lg text-[#737373]">
              We will help you to make an elegant and luxurious interior
              designed by professional interior
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 flex justify-center"
        >
          <img
            src="/assets/header.jpg"
            alt="header"
            className="w-full max-w-md md:max-w-xl lg:max-w-2xl h-auto rounde-xl object-cover"
          />
        </motion.div>
      </div>
    </header>
  );
}
