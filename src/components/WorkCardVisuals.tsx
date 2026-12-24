interface VisualProps {
  id: string;
}

export function WorkCardVisual({ id }: VisualProps) {
  switch (id) {
    case 'deflecto':
      return (
        <div className="relative w-full aspect-[16/9] bg-[#0b1f3a] overflow-hidden select-none">
          <img
            src="/assets/aistudio/Gemini_Generated_Image_c48b110156cf5f8b_8fe6685a.jpeg"
            alt="Deflecto pixel-art river obstacle game thumbnail"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        </div>
      );

    case 'dungeon-crawler':
      return (
        <div className="relative w-full aspect-[16/10] bg-[#160f19] overflow-hidden select-none">
          <img
            src="/assets/aistudio/image_3c94de32.png"
            alt="Dungeon Crawler 2D pixel-art maze game thumbnail"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        </div>
      );

    case 'splitt':
      return (
        <div className="relative w-full aspect-[16/10] bg-[#7500ff] overflow-hidden select-none">
          <img
            src="/assets/aistudio/Splitt_fec02af4.png"
            alt="Splitt logo thumbnail"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        </div>
      );

    default:
      return null;
  }
}
