'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Send, Loader2, Stars } from 'lucide-react';

interface WishFormProps {
    onSuccess: (message: string) => void;
}

const WishForm: React.FC<WishFormProps> = ({ onSuccess }) => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus('sending');

    const messageInput = form.current.elements.namedItem('message') as HTMLTextAreaElement;
    const message = messageInput.value;

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

    // Simulasi sukses jika kredensial belum diisi
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        setTimeout(() => {
            setStatus('idle');
            onSuccess(message); // Pindah ke stage berikutnya
        }, 1500);
        return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
          setStatus('idle');
          onSuccess(message); // Pindah ke stage berikutnya
      }, (error) => {
          console.log(error.text);
          setStatus('idle');
          alert("Gagal mengirim pesan. Coba lagi ya.");
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full relative bg-black/40 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center justify-center gap-2 mb-6 text-white/90">
          <Stars className="w-5 h-5 text-yellow-300" />
          <h3 className="text-lg md:text-xl font-light tracking-wide text-center">
              Tulis Harapanmu
          </h3>
          <Stars className="w-5 h-5 text-yellow-300" />
      </div>
      
      <form ref={form} onSubmit={sendEmail} className="space-y-6">
        <input type="hidden" name="to_name" value="My Special One" />
        <input type="hidden" name="name" value="Si Dia" />
        <input type="hidden" name="email" value="secret@wish.com" />
        
        <div className="relative group">
          <textarea
            name="message"
            required
            placeholder="Ketik harapan terbesar dirimu di tahun 2026..."
            className="w-full h-32 md:h-40 p-4 md:p-5 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all resize-none text-base md:text-lg font-light leading-relaxed shadow-inner"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none group-focus-within:ring-orange-500/50 transition-all duration-500" />
        </div>
        
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full group relative overflow-hidden py-4 px-6 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium hover:from-orange-500 hover:to-red-500 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.5)]"
        >
          <div className="flex items-center justify-center gap-3">
              {status === 'sending' ? (
                  <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="tracking-widest uppercase text-sm">Menyimpan Harapan...</span>
                  </>
              ) : (
                  <>
                      <span className="tracking-widest uppercase text-sm">Kunci Harapan & Lanjutkan</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </>
              )}
          </div>
          
          {/* Shine Effect */}
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
        </button>
      </form>
    </motion.div>
  );
};

export default WishForm;