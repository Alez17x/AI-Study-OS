type MenuIconProps = {
  open: boolean
  className?: string
}

/** Icono hamburguesa / cierre. El botón padre debe llevar aria-label y aria-expanded. */
export const MenuIcon = ({ open, className }: MenuIconProps) => (
  <div
    className={`flex flex-col items-center justify-center gap-[5px] w-5 h-5 ${className ?? ''}`}
    aria-hidden="true"
  >
    <span
      className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
        open ? 'bg-sky-400 translate-y-[7px] rotate-45' : 'bg-slate-400'
      }`}
    />
    <span
      className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
        open ? 'opacity-0' : 'bg-slate-400'
      }`}
    />
    <span
      className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
        open ? 'bg-sky-400 -translate-y-[7px] -rotate-45' : 'bg-slate-400'
      }`}
    />
  </div>
)
