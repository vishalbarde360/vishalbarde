import { profile } from "../data";

/* One copy of the name. The hero draws two, in two colours, exactly on top of each other. */
export default function NameCopy({ className = "" }) {
  return (
    <span aria-hidden="true" data-name className={`hero-name display ${className}`}>
      {profile.name.map((word) => (
        <span key={word} className="block whitespace-nowrap">
          {[...word].map((letter, i) => (
            <span key={i} data-letter style={{ fontStretch: "75%" }}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
