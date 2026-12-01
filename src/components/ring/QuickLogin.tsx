import { Link } from "react-router-dom";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const CABINETS = [
  { to: "/users/beneficiary#signin", label: "Бенефіціар" },
  { to: "/users/provider#signin", label: "Фахівець" },
  { to: "/users/donor#signin", label: "Актор-патрон" },
  { to: "/users/auditor#signin", label: "Публічний контроль" },
];

/** Quick sign-in shortcut in the global ring: jumps straight to a cabinet's sign-in form. */
const QuickLogin = () => (
  <DropdownMenu>
    <DropdownMenuTrigger className="h-8 px-3 mr-1 rounded-full border border-[hsl(var(--gold-bright)/0.45)] text-[hsl(var(--gold-bright))] font-mono uppercase tracking-[0.2em] text-[10px] hover:bg-[hsl(var(--gold-bright)/0.10)] transition-colors">
      Увійти
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-56">
      <DropdownMenuLabel className="font-mono text-[10px] uppercase tracking-[0.22em]">Кабінет</DropdownMenuLabel>
      <DropdownMenuSeparator />
      {CABINETS.map((c) => (
        <DropdownMenuItem key={c.to} asChild>
          <Link to={c.to}>{c.label}</Link>
        </DropdownMenuItem>
      ))}
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild><Link to="/users">Усі треки →</Link></DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

export default QuickLogin;
