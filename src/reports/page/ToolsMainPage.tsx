import ToolCard from '../components/ToolCard';

const toolCards = [
  {
    type: 'maintenance',
    title: '%%Onderhoudsrapport',
    description: '%%Rapport na het uitvoeren van een onderhoud',
    accentColor: '#83B9FF',
    iconSrc: '../../../src/assets/images/PDF-icon.png',
    bgImage: '../../../src/assets/images/tools1.png',
    gradientFrom: '#4284F1',
    gradientTo: '#255EBB',
  },
  {
    type: 'machine',
    title: '%%Machinestatusrapport',
    description: '%%Weergave van alle machineinformatie',
    accentColor: '#A683FF',
    iconSrc: '../../../src/assets/images/PDF-icon.png',
    bgImage: '../../../src/assets/images/tools2.png',
    gradientFrom: '#7F42F1',
    gradientTo: '#6125BB',
  },
  {
    type: 'site',
    title: '%%Siterapport',
    description: '%%Weergave van alle siteinformatie',
    accentColor: '#FF8383',
    iconSrc: '../../../src/assets/images/PDF-icon.png',
    bgImage: '../../../src/assets/images/tools3.png',
    gradientFrom: '#C32829',
    gradientTo: '#721007',
  },
  {
    type: 'archive',
    title: '%%Onderhoudsarchief',
    description: '%%Overzicht van alle onderhouden van een site (voorbije 3 maanden)',
    accentColor: '#8FDE75',
    iconSrc: '../../../src/assets/images/PDF-icon.png',
    bgImage: '../../../src/assets/images/tools4.png',
    gradientFrom: '#65AC52',
    gradientTo: '#116214',
  },
];

export default function ToolsMainPage() {
  return (
    <div className="container w-auto th-lvh">
      <div className="h-full w-lvw p-6 lg:p-18 bg-gray-50 flex flex-col items-start justify-start text-left"
        style={{
          backgroundImage: 'url("../../../src/assets/images/toolsBG.png")',
          backgroundSize: '55%',
          backgroundPosition: 'right bottom',
          backgroundRepeat: 'no-repeat',
        }}>
        <div className="py-4 mb-7">
          <h1 className="text-3xl font-bold mb-2">%%Tools</h1>
          <h2>%%Kies de juiste tool om het gewenste rapport te genereren</h2>
        </div>

        <div className="pb-20 flex flex-row flex-wrap w-full gap-6 text-white">
          {toolCards.map((props, index) => (
            <ToolCard key={index} {...props} />
          ))}
        </div>
      </div>
    </div>
  );
}