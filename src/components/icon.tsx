import { icons, type LucideProps } from 'lucide-react';

type IconProps = Omit<LucideProps, 'name'> & {
  name: keyof typeof icons;
};

export const Icon = ({ name, ...props }: IconProps) => {
  const LucideIcon = icons[name];
  if (!LucideIcon) {
    return null; // Or return a default icon
  }
  return <LucideIcon {...props} />;
};
