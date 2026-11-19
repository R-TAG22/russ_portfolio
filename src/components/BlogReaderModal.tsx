import React, { useEffect } from 'react';
import { X, Clock, Calendar, User, ArrowLeft, BookOpen, Share2, Check } from 'lucide-react';
import { BlogPost } from '../data/portfolioData';

interface BlogReaderModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({ post, isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !post) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#BCD5E6] rounded-3xl shadow-2xl max-h-[90vh] flex flex-col text-slate-800 animate-scale-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-b border-[#BCD5E6] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1E3A5F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#0EA5E9] hover:bg-sky-50 transition-colors cursor-pointer text-xs flex items-center gap-1"
              title="Copy share link"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="text-[11px] font-semibold">{copied ? 'Copied' : 'Share'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-6 sm:py-8 space-y-6 font-inter">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#EFF6FB] text-[#0EA5E9] border border-[#BCD5E6] font-bold">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.date}</span>
            </span>
          </div>

          {/* Title */}
          <h2 className="font-urbanist font-black text-2xl sm:text-3xl text-[#1E3A5F] leading-tight">
            {post.title}
          </h2>

          {/* Author Byline */}
          <div className="flex items-center gap-3 py-3 border-y border-slate-100">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0EA5E9] to-[#1E3A5F] text-white font-black flex items-center justify-center text-xs shadow-xs">
              RT
            </div>
            <div>
              <p className="text-xs font-bold text-[#1E3A5F]">{post.author}</p>
              <p className="text-[11px] text-slate-400">E-Commerce & Catalog Systems Specialist</p>
            </div>
          </div>

          {/* Excerpt Lead */}
          <p className="text-sm font-medium text-slate-600 bg-sky-50/60 p-4 rounded-xl border border-sky-100 leading-relaxed italic">
            "{post.excerpt}"
          </p>

          {/* Body Content */}
          <div className="prose prose-slate prose-sm sm:prose-base max-w-none text-slate-700 leading-relaxed space-y-4">
            {post.content ? (
              post.content.split('\n\n').map((block, idx) => {
                if (block.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="font-urbanist font-extrabold text-lg text-[#1E3A5F] mt-4 mb-2">
                      {block.replace('### ', '')}
                    </h3>
                  );
                }
                if (block.startsWith('- ')) {
                  const listItems = block.split('\n').map((li) => li.replace(/^- /, ''));
                  return (
                    <ul key={idx} className="list-disc pl-5 space-y-1 my-2">
                      {listItems.map((item, liIdx) => (
                        <li key={liIdx} className="text-xs sm:text-sm text-slate-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {block}
                  </p>
                );
              })
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#BCD5E6] flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-semibold">
            Russell Taga-an • Engineering Blueprints
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1E3A5F] hover:bg-[#2D5D86] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};
