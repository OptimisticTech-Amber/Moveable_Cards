"use client";

import { AnimatePresence, motion, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "tailwind-cn";

type card = {
  title: string;
  description: string;
  skeleton: React.ReactNode;
  className: string;
  config: {
    x: number;
    y: number;
    zindex: number;
    rotate: number;
  };
};

const Cards = () => {
  const Ref = useRef<HTMLDivElement>(null);
  const cards = [
    {
      title: "Knowledge Mastery",
      description:
        "Develop the ability to acquire, organize, and apply knowledge effectively. Transform information into practical skills that drive personal and professional success.",
      skeleton: (
        <div className="h-25 w-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-sm mb-3">
          <Image
            src="https://img.magnific.com/free-vector/coloured-polygonal-background-design_1164-34.jpg?ga=GA1.1.412086696.1779077867&semt=ais_test_c&w=740&q=80"
            alt="Personal Excellence"
            className="rounded-sm  object-cover overscroll-hidden w-full h-full"
            width={200}
            height={100}
          />
        </div>
      ),
      className: "bg-blue-500",
      config: {
        x: 180,
        y: 180,
        zindex: 1,
        rotate: -15,
      },
    },
    {
      title: "Strategic Planning",
      description:
        "Learn how to set clear goals, prioritize tasks, and create actionable plans. Strong planning skills help improve productivity and decision-making in every aspect of life.",
      skeleton: (
        <div className="h-25 w-full bg-gradient-to-r from-green-400 to-green-600 rounded-sm mb-3">
          <Image
            src="https://img.magnific.com/free-vector/seamless-green-leaves_1308-35090.jpg?ga=GA1.1.412086696.1779077867&semt=ais_test_c&w=740&q=80"
            alt="Personal Excellence"
            className="rounded-sm  object-cover overscroll-hidden w-full h-full"
            width={200}
            height={100}
          />
        </div>
      ),
      className: "bg-green-500",
      config: {
        x: 300,
        y: 200,
        zindex: 2,
        rotate: 8,
      },
    },
    {
      title: "Career Growth",
      description:
        "Build the skills, experience, and confidence needed to advance your career. Discover opportunities, strengthen your expertise, and achieve long-term professional goals.",
      skeleton: (
        <div className="h-25 w-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-sm mb-3">
          <Image
            src="https://img.magnific.com/free-vector/abstract-halftone-background-concept_23-2148583833.jpg?t=st=1782040267~exp=1782043867~hmac=ae9d3d18f27704bf3e3a57a6f642396bbcaefb826b5623b793e0e46b95f3411a&w=2000"
            alt="Personal Excellence"
            className="rounded-sm  object-cover overscroll-hidden w-full h-full"
            width={200}
            height={100}
          />
        </div>
      ),
      className: "bg-orange-500",
      config: {
        x: 400,
        y: 140,
        zindex: 3,
        rotate: -10,
      },
    },
    {
      title: "Personal Excellence",
      description:
        "Focus on self-improvement by enhancing your mindset, habits, communication, and emotional intelligence. Continuous growth leads to a more fulfilling life.",
      skeleton: (
        <div className="h-30 w-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-sm mb-3">
          <Image
            src="https://img.magnific.com/free-vector/purple-circle-pattern-background-vector_53876-77826.jpg?ga=GA1.1.412086696.1779077867&semt=ais_test_c&w=740&q=80"
            alt="Personal Excellence"
            className="rounded-sm  object-cover overscroll-hidden w-full h-full"
            width={200}
            height={100}
          />
        </div>
      ),
      className: "bg-purple-500",
      config: {
        x: 500,
        y: 200,
        zindex: 4,
        rotate: 15,
      },
    },
    {
      title: "Adventure",
      description:
        "Experience the joy of exploration through bike riding. Improve physical fitness, reduce stress, and embrace new journeys while enjoying the freedom of the open road.",
      skeleton: (
        <div className="h-25 w-full bg-gradient-to-r from-red-600/60 to-red-600 rounded-sm mb-3 ">
          <Image
            src="https://img.magnific.com/premium-vector/abstract-seamless-pattern-small-rhombus-pixels-red-colors_444390-18103.jpg?ga=GA1.1.412086696.1779077867&semt=ais_test_c&w=740&q=80"
            alt="Personal Excellence"
            className="rounded-sm  object-cover overscroll-hidden w-full h-full"
            width={200}
            height={100}
          />
        </div>
      ),
      className: "bg-red-500",
      config: {
        x: 600,
        y: 240,
        zindex: 5,
        rotate: -15,
      },
    },
  ];

  const [active, setActive] = useState<card | null>(null);
  const isAnyCardActive = () => {
    return active?.title;
  };
  const isCurrentCardActive = (card: card) => {
    return active?.title === card.title;
  };

  useEffect(() => {
    const handleMouseClick = (event: MouseEvent) => {
      if (Ref.current && !Ref.current.contains(event.target as Node)) {
        setActive(null);
      }
    };
    document.addEventListener("mousedown", handleMouseClick);
    return () => {
      document.removeEventListener("mousedown", handleMouseClick);
    };
  }, []);
  return (
    <div className="max-w-5xl mx-auto relative  h-160 w-full ">
      {cards.map((card, index) => (
        <motion.div ref={Ref} key={card.title}>
          <motion.button
            onClick={() => setActive(card)}
            className={cn(
              " w-80 inset-0 rounded-xl absolute p-4 flex flex-col  items-start overflow-hidden",
              card.className,
            )}
            initial={{
              x: 0,
              y: 400,
              scale: 0,
              filter: "blur(10px)",
            }}
            animate={{
              x: isCurrentCardActive(card)
                ? 400
                : isAnyCardActive()
                  ? card.config.x * 0.6 + 244
                  : card.config.x,
              y: isCurrentCardActive(card)
                ? 60
                : isAnyCardActive()
                  ? 350
                  : card.config.y,
              zIndex: card.config.zindex,
              rotate: isCurrentCardActive(card)
                ? 0
                : isAnyCardActive()
                  ? card.config.rotate * 0.2
                  : card.config.rotate,
              scale: isCurrentCardActive(card)
                ? 1
                : isAnyCardActive()
                  ? 0.7
                  : 1,
              width: isCurrentCardActive(card) ? 260 : 160,
              height: isCurrentCardActive(card) ? 360 : 220,
              filter: "blur(0px)",
            }}
            whileHover={{
              scale: isCurrentCardActive(card)
                ? 1
                : isAnyCardActive()
                  ? 0.7
                  : 1.18,
            }}
            style={{
              zIndex: active?.config.zindex,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
          >
            {card.skeleton}
            <div>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`title-${card.title}`}
                  className="text-xl font-signika text-white mb-2"
                >
                  {card.title}
                </motion.h2>

                {isAnyCardActive() && (
                  <motion.p
                    key={`desc-${card.title}`}
                    initial={{ opacity: 0, x: 20, y: 20, height: 0 }}
                    animate={{ opacity: 1, x: 0, y: 0, height: 100 }}
                    exit={{ opacity: 0, x: 40, y: 40, height: 0 }}
                    className="font-signika text-white/60 text-md mt-1 text-left"
                  >
                    {isCurrentCardActive(card) ? card.description : ""}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
};

export default Cards;
