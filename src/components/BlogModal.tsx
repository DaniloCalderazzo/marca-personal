import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Quote, X } from 'lucide-react';
import { BlogPost } from '../data/content';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [post, onClose]);

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          key="blog-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-booth/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative w-full max-w-2xl my-auto rounded-3xl bg-[#FFFDF8] border-2 border-ink shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-6 py-4 flex items-center justify-between text-[#FFFDF8] border-b-2 border-ink"
              style={{ backgroundColor: post.accentHex }}
            >
              <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest">
                <span>{post.issue}</span>
                <span className="opacity-70">·</span>
                <span>{post.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar artículo"
                className="rounded-full bg-ink/20 hover:bg-ink/40 p-2 text-[#FFFDF8] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[78vh] overflow-y-auto p-6 sm:p-9">
              <div className="flex items-center gap-3 font-mono text-xs text-inkSoft mb-3">
                <span>{post.date}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime} de lectura
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight tracking-tight mb-6">
                {post.title}
              </h2>

              <div className="space-y-4 text-[15px] leading-relaxed text-ink/90">
                {post.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-paper border-2 border-ink p-5 shadow-[4px_4px_0px_#151517]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-inkSoft mb-1.5">
                  <Quote className="w-3.5 h-3.5" style={{ color: post.accentHex }} />
                  Idea para llevarse
                </div>
                <p className="font-display text-base sm:text-lg font-bold text-ink">
                  {post.takeaway}
                </p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
