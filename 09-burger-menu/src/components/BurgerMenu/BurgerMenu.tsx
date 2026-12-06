import BurgerButton from './BurgerButton';
import MenuOverlay from './MenuOverlay';

type BurgerMenuProps = { isOpen: boolean; onToggle: () => void };

export default function BurgerMenu({ isOpen, onToggle }: BurgerMenuProps) {
  return (
    <>
      <MenuOverlay isOpen={isOpen} />
      <BurgerButton isOpen={isOpen} onToggle={onToggle} />
    </>
  );
}
