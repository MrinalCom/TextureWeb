"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Upload, X, CheckCircle2 } from "lucide-react";
import type { TextureItem } from "@/lib/textures";

interface DesignForm {
  name: string;
  category: string;
  description: string;
  image: any;
}

const categories = ["Premium Interior", "Minimalist", "Natural Stone", "Industrial", "Luxury", "Exterior", "Eco-Friendly"];
const useCases = ["Living Areas", "Commercial", "Master Suites", "Accent Walls", "Bathroom", "Facade"];

interface Props {
  onAdd: (item: TextureItem) => void;
}

export default function AddDesignForm({ onAdd }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<DesignForm>();
  const [selectedUses, setSelectedUses] = useState<string[]>([]);
  const [preview, setPreview] = useState<string>("");

  const toggleUseCase = (use: string) => {
    setSelectedUses(prev => prev.includes(use) ? prev.filter(u => u !== use) : [...prev, use]);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = (data: DesignForm) => {
    const newItem: TextureItem = {
      id: Date.now().toString(),
      name: data.name,
      category: data.category,
      description: data.description,
      image: preview || "https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&q=80",
      useCases: selectedUses.length ? selectedUses : ["General Interior"],
    };
    onAdd(newItem);
    reset();
    setPreview("");
    setSelectedUses([]);
  };

  return (
    <div className="bg-[#141414] border border-white/10 p-8 relative">
      <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
        <div>
          <h3 className="text-2xl text-[#f5f5f5] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            Archive Addition
          </h3>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#a3a3a3]">Admin Access Only</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-2 gap-12">
        
        {/* Left Column: Details */}
        <div className="space-y-8">
          <div className="relative group">
            <input
              {...register("name", { required: true })}
              placeholder=" "
              className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors peer"
              id="designName"
            />
            <label htmlFor="designName" className="absolute left-0 top-4 text-[#a3a3a3] text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
              Design Title *
            </label>
          </div>

          <div className="relative">
             <label className="text-[10px] text-[#a3a3a3] uppercase tracking-widest mb-4 block">Classification *</label>
             <select 
                {...register("category", { required: true })}
                className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors appearance-none"
             >
               <option value="">Select Classification</option>
               {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
             </select>
          </div>

          <div className="relative group pt-4">
            <textarea
              {...register("description", { required: true })}
              rows={4}
              placeholder=" "
              className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors resize-none peer"
              id="designDesc"
            />
            <label htmlFor="designDesc" className="absolute left-0 top-8 text-[#a3a3a3] text-sm transition-all peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
              Aesthetic Description *
            </label>
          </div>

          <div>
             <label className="text-[10px] text-[#a3a3a3] uppercase tracking-widest mb-4 block">Recommended Applications</label>
             <div className="flex flex-wrap gap-2">
               {useCases.map(use => (
                 <button
                   key={use}
                   type="button"
                   onClick={() => toggleUseCase(use)}
                   className={`px-4 py-1.5 border text-[10px] uppercase tracking-widest transition-colors ${
                     selectedUses.includes(use)
                       ? "border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]"
                       : "border-white/10 text-[#a3a3a3] hover:border-[#d4af37]/50"
                   }`}
                 >
                   {use}
                 </button>
               ))}
             </div>
          </div>
        </div>

        {/* Right Column: Imagery */}
        <div className="space-y-8 flex flex-col">
          <label className="text-[10px] text-[#a3a3a3] uppercase tracking-widest block">Featured Image *</label>
          
          <div className="flex-1 min-h-[300px] border border-dashed border-white/20 bg-[#0a0a0a] relative group hover:border-[#d4af37]/50 transition-colors flex items-center justify-center overflow-hidden">
            {preview ? (
              <>
                <img src={preview} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <button 
                  type="button"
                  onClick={() => setPreview("")}
                  className="absolute top-4 right-4 bg-black/50 p-2 text-white hover:text-[#d4af37] transition-colors"
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <div className="text-center p-6 pointer-events-none">
                <Upload className="mx-auto mb-4 text-white/20 group-hover:text-[#d4af37]/50 transition-colors" size={32} />
                <p className="text-[#f5f5f5] text-sm mb-2">Upload Visual Asset</p>
                <p className="text-[10px] text-[#a3a3a3] uppercase tracking-widest">High resolution JPG/PNG</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="flex justify-end pt-4 border-t border-white/5">
             <motion.button
                type="submit"
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase font-bold text-[#f5f5f5] hover:text-[#d4af37] transition-colors"
             >
                Commit to Archive
                <div className="w-10 h-10 border border-white/20 hover:border-[#d4af37] flex items-center justify-center transition-colors">
                  <CheckCircle2 size={16} />
                </div>
             </motion.button>
          </div>
        </div>
      </form>
    </div>
  );
}
