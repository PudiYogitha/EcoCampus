import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export default function Brand({ light = false, compact = false }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} to="/" aria-label="Echo Campus home">
      <span className="brand-mark"><Leaf size={19} strokeWidth={2.2} /></span>
      {!compact && <span className="brand-name">echo<span>campus</span></span>}
    </Link>
  );
}
