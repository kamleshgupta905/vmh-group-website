"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { services } from "./content";
import { servicePhotos } from "./visuals";

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  return (
    <div className="explorer">
      <div className="explorer-image">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={active}
            className="explorer-photo"
            initial={reduced ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Image
              src={`/images/${servicePhotos[active]}.webp`}
              alt={`Research setting for ${services[active].name}`}
              fill
              sizes="(max-width: 700px) 100vw, 48vw"
            />
          </motion.div>
        </AnimatePresence>
        <div className="explorer-caption">
          Research shaped around your question
        </div>
      </div>
      <div className="explorer-list">
        {services.map((service, index) => (
          <div
            className={`explorer-item ${active === index ? "active" : ""}`}
            key={service.slug}
          >
            <h3>
              <button
                id={`service-button-${index}`}
                aria-expanded={active === index}
                aria-controls={`service-panel-${index}`}
                onClick={() => setActive(index)}
              >
                {service.name}
                {active === index ? <Minus size={19} /> : <Plus size={19} />}
              </button>
            </h3>
            <motion.div
              id={`service-panel-${index}`}
              role="region"
              aria-labelledby={`service-button-${index}`}
              inert={active !== index}
              animate={{
                height: active === index ? "auto" : 0,
                opacity: active === index ? 1 : 0,
              }}
              initial={false}
              transition={{
                duration: reduced ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="explorer-answer"
            >
              <p>{service.summary}</p>
              <Link href={`/services/${service.slug}`} className="text-link">
                Explore this service
              </Link>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
