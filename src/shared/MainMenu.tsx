import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";
import { anchorClickHandler } from "@/shared/utils/scrollTo";

type Item = { to: string; label: string };

const MENU_LINKS: Item[] = [
  { to: "#home", label: "Home" },
  { to: "#about", label: "About" },
  { to: "#skills", label: "Skills" },
  { to: "#experience", label: "Experience" },
  { to: "#projects", label: "Projects" },
  { to: "#contact", label: "Contact" },
];

function LinkSwap({ label }: { label: string }) {
  return (
    <span className="at-link-swap">
      <span className="text-1">{label}</span>
      <span className="text-2">{label}</span>
    </span>
  );
}

function MenuLink({ to, label }: Item) {
  return (
    <a href={to} onClick={(e) => anchorClickHandler(e, to)}>
      <LinkSwap label={label} />
    </a>
  );
}

export default function MainMenu() {
  return (
    <MainMenuRootList>
      {MENU_LINKS.map((item) => (
        <li key={item.label}>
          <MenuLink to={item.to} label={item.label} />
        </li>
      ))}
    </MainMenuRootList>
  );
}
