import { ButtonHTMLAttributes } from "react";

interface FlagProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  image: string;
  label: string;
  isSelected: boolean;
}

// Botão (e não <img onClick>) para ser focável e acionável pelo teclado; o
// nome acessível vem do idioma, e aria-pressed indica o idioma ativo.
const Flag = ({ image, label, isSelected, ...props }: FlagProps) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={isSelected}
    title={label}
    className="group inline-flex rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    {...props}
  >
    <img
      alt=""
      src={image}
      width="30"
      height="30"
      className={`w-[30px] h-[30px] transition-[filter] ${
        isSelected ? "grayscale-0" : "grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0"
      }`}
    />
  </button>
);

export default Flag;
