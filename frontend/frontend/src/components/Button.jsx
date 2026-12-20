const tones = {
  evergreen: "bg-evergreen text-mist [--wash:var(--color-lilac)] hover:text-evergreen",
  lilac: "bg-lilac text-evergreen [--wash:var(--color-mist)]",
  line: "text-evergreen ring-1 ring-inset ring-evergreen/30 [--wash:var(--color-evergreen)] hover:text-mist",
  lineMist: "text-mist ring-1 ring-inset ring-mist/40 [--wash:var(--color-mist)] hover:text-evergreen",
};

/* A colour wash rises through the button on hover. */
export default function Button({ as: Tag = "a", tone = "evergreen", className = "", children, ...rest }) {
  return (
    <Tag
      className={`group relative inline-flex min-h-13 items-center justify-center overflow-hidden rounded-full px-7 text-base font-medium transition-colors duration-500 ease-settle disabled:pointer-events-none disabled:opacity-45 ${tones[tone]} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-[-10%] top-full h-[220%] rounded-[50%] bg-(--wash) transition-transform duration-700 ease-settle group-hover:-translate-y-3/4"
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </Tag>
  );
}
