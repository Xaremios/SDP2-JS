import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ToolCard({ 
  title, 
  description, 
  accentColor, 
  iconSrc, 
  bgImage, 
  gradientFrom, 
  gradientTo,
  type,
}: {
  title: string;
  description: string;
  accentColor: string;
  iconSrc: string;
  bgImage: string;
  gradientFrom: string;
  gradientTo: string;
  type: string;
}) {
  const { t } = useTranslation();

  return (
    <div
      className="rounded-2xl shadow w-[300px] flex-1 transform transition-transform duration-300 hover:scale-105"
      style={{
        backgroundImage: `linear-gradient(to bottom right, ${gradientFrom}, ${gradientTo})`,
        backgroundPosition: 'left bottom',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'auto',
      }}
    >
      <div
        className="p-4 h-full flex flex-col bg-[length:30%] sm:bg-[length:40%]"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundPosition: 'left bottom',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className={`text-[${accentColor}]`}>{description}</p>
        <img
          className="w-[10%] min-w-[125px] m-10 mx-auto"
          src={iconSrc}
          alt="pdf-icon"
        />
        <Button
          variant="ghost"
          className="text-white border-1 border-white hover:bg-white hover:text-black ml-auto"
        >
          <Link to={`/reports/generate/${type}`}>{t('generate')}</Link>
        </Button>
      </div>
    </div>
  );
}
