import { Menu, CircleUserRound } from "lucide-react";

interface HeaderProps {
  toggleSidebar: () => void;
  onSignOut: () => void;
}

const Header = ({ toggleSidebar }: HeaderProps) => {
  return (
    <header className="bg-[#18181B] px-5 py-3 sticky top-0">
      <div className="flex justify-between lg:justify-end">
        <button onClick={toggleSidebar} className="text-[#fff] lg:hidden block">
          <Menu size={24} />
        </button>
        <button className="text-white rounded-full flex items-center justify-center font-semibold">
          <CircleUserRound size={32} />
        </button>
      </div>
    </header>
  );
};

export default Header;
