import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Move3d } from 'lucide-react';
import { useReserve, ProductImage } from '../inner/innerParts';

/** State shared by every specs layout: selected finish + reserve action. */
export function useSpecsState(demo) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const reserve = useReserve(demo, finish);
  return {
    finish,
    setFinish,
    reserve,
    specs: demo.specs ?? [],
    figures: demo.bentoFeatures.slice(0, 4),
  };
}

/** Product image that cross-fades when the finish changes. */
export function FinishImage({ demo, finish, className = 'relative', pad = 'p-6', backdrop = false }) {
  // className must include a position (relative/absolute) — the image layers are absolutely positioned.
  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        <motion.div
          key={finish.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <ProductImage
            src={finish.image}
            alt={`${demo.productName} in ${finish.name}`}
            className="w-full h-full"
            pad={pad}
            backdrop={backdrop}
            eager
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function View3DLink({ demo, className = '', onDark = false }) {
  return (
    <Link
      to={`${demo.slug}#engineering`}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] transition-colors ${
        onDark
          ? 'border border-white/20 bg-white/10 backdrop-blur-md text-white hover:border-[var(--accent-on-dark)]'
          : 'glass hover:border-[var(--accent-gold)]'
      } ${className}`}
    >
      <Move3d className={`w-3.5 h-3.5 ${onDark ? 'text-[var(--accent-on-dark)]' : 'text-[var(--accent-gold)]'}`} /> View in 3D
    </Link>
  );
}

/** Splits "Up to 60 hrs (ANC On) / 78 hrs" style values into a lead + rest for big typographic display. */
export function splitValue(value) {
  // Split at ", " / " (" / " / " — never inside numbers like "24,000".
  const i = value.search(/,\s|\s\(|\s\/\s/);
  if (i < 6) return [value, ''];
  return [value.slice(0, i).trim(), value.slice(i).replace(/^\s*[,/]\s*/, '').trim()];
}
