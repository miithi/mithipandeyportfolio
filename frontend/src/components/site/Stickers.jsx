import { motion } from "framer-motion";

const STICKERS = [
  { id: "iced", src: "/assets/drink_iced.png", alt: "iced coffee", left: "2%", top: 0, rotate: -10 },
  { id: "tart", src: "/assets/stickers/tart.png", alt: "strawberry tart", left: "30%", top: 8, rotate: 8 },
  { id: "chai", src: "/assets/drink_chai.png", alt: "masala chai", left: "60%", top: 0, rotate: -6 },
  { id: "croissant", src: "/assets/stickers/croissant.png", alt: "strawberry croissant", left: "86%", top: 12, rotate: 12 },
  { id: "teapot", src: "/assets/stickers/teapot.png", alt: "teapot", left: "4%", bottom: 8, rotate: 9 },
  { id: "matcha", src: "/assets/drink_matcha.png", alt: "matcha latte", left: "32%", bottom: 0, rotate: -8 },
  { id: "cake", src: "/assets/stickers/cake.png", alt: "strawberry shortcake", left: "58%", bottom: 10, rotate: 6 },
  { id: "hot", src: "/assets/drink_hot.png", alt: "hot coffee", left: "85%", bottom: 0, rotate: -12 },
];

export default function Stickers({ bounds }) {
  return STICKERS.map((s) => (
    <motion.img key={s.id} src={s.src} alt={`${s.alt} sticker`} draggable={false} data-testid={`sticker-${s.id}`}
      drag dragConstraints={bounds} dragMomentum={false} dragElastic={0.15}
      initial={{ rotate: s.rotate }} whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.2, rotate: 0, zIndex: 40 }}
      style={{ left: s.left, top: s.top, bottom: s.bottom, touchAction: "none", filter: "drop-shadow(0 0 0 #fff) drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 8px 10px rgba(23,19,14,0.22))" }}
      className="absolute z-30 h-[72px] w-auto cursor-grab select-none active:cursor-grabbing md:h-[112px]" />
  ));
}
