import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { name: "Início", path: "/" },
  { name: "Acervo histórico", path: "/acervo" },
  { name: "Abelhas sem Ferrão", path: "/meliponario" },
  { name: "Galeria Botânica", path: "/galeria" },
  { name: "Sobre e Caderno", path: "/sobre" },
];

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-ink/30 backdrop-blur-xs"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[100] flex w-full max-w-xs flex-col bg-paper shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-ink/10 px-6">
              <span className="font-serif text-lg font-semibold text-forest">
                Naturalizou
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar menu"
                className="inline-flex h-10 w-10 items-center justify-center text-ink-light transition-colors hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-6 px-8">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className="font-serif text-3xl text-ink transition-colors hover:text-forest"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="border-t border-ink/10 px-8 py-6 text-xs text-ink-light">
              Diário de botânica, chás, paisagismo e meliponicultura.
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
