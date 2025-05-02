import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function ToolsMainPage() {
  return (
    <div className="container w-auto fullheight">
      <div className="h-lvh w-lvw p-6 lg:p-18 bg-gray-50 flex flex-col items-start justify-start text-left"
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
          <div 
            className="rounded-2xl shadow w-[300px] flex-1 transform transition-transform duration-300 hover:scale-105"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, #4284F1, #255EBB)',
              backgroundPosition: 'left bottom',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'auto',
            }}>
            <div 
              className="p-4 flex flex-col bg-[length:30%] sm:bg-[length:25%]"
              style={{
                backgroundImage: 'url("../../../src/assets/images/tools1.png")',
                backgroundPosition: 'left bottom',
                backgroundRepeat: 'no-repeat',
              }}>
              <h3 className="text-2xl font-bold">%%Onderhoudsrapport</h3>
              <p className="text-[#83B9FF]">%%Rapport na het uitvoeren van een onderhoud</p>
              <img 
                className="w-[10%] min-w-[125px] m-10 mx-auto"
                src="../../../src/assets/images/PDF-icon.png" 
                alt="pdf-icon"
              />
              <Button 
                variant="ghost" 
                className="text-white border-1 border-white hover:bg-white hover:text-black ml-auto">
                <Link to={'/tools'}>%%Genereer</Link>
              </Button>
            </div>
          </div>
          <div 
            className="rounded-2xl shadow w-[300px] flex-1 transform transition-transform duration-300 hover:scale-105"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, #7F42F1, #6125BB)',
              backgroundPosition: 'left bottom',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'auto',
            }}>
            <div 
              className="p-4 h-full flex flex-col bg-[length:30%] sm:bg-[length:25%]"
              style={{
                backgroundImage: 'url("../../../src/assets/images/tools2.png")',
                backgroundPosition: 'left bottom',
                backgroundRepeat: 'no-repeat',
              }}>
              <h3 className="text-2xl font-bold">%%Machinestatusrapport</h3>
              <p className="text-[#A683FF]">%%Weergave van alle machineinformatie</p>
              <img 
                className="w-[10%] min-w-[125px] m-10 mx-auto"
                src="../../../src/assets/images/PDF-icon.png" 
                alt="pdf-icon"
              />
              <Button 
                variant="ghost" 
                className="text-white border-1 border-white hover:bg-white hover:text-black ml-auto">
                <Link to={'/tools'}>%%Genereer</Link>
              </Button>
            </div>
          </div>
          <div 
            className="rounded-2xl shadow w-[300px] flex-1 transform transition-transform duration-300 hover:scale-105"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, #C32829, #721007)',
              backgroundPosition: 'left bottom',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'auto',
            }}>
            <div 
              className="p-4 h-full flex flex-col bg-[length:30%] sm:bg-[length:25%]"
              style={{
                backgroundImage: 'url("../../../src/assets/images/tools3.png")',
                backgroundPosition: 'left bottom',
                backgroundRepeat: 'no-repeat',
              }}>
              <h3 className="text-2xl font-bold">%%Siterapport</h3>
              <p className="text-[#FF8383]">%%Weergave van alle siteinformatie</p>
              <img 
                className="w-[10%] min-w-[125px] m-10 mx-auto"
                src="../../../src/assets/images/PDF-icon.png" 
                alt="pdf-icon"
              />
              <Button 
                variant="ghost" 
                className="text-white border-1 border-white hover:bg-white hover:text-black ml-auto">
                <Link to={'/tools'}>%%Genereer</Link>
              </Button>
            </div>
          </div>
          <div 
            className="rounded-2xl shadow w-[300px] flex-1 transform transition-transform duration-300 hover:scale-105"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, #65AC52, #116214)',
              backgroundPosition: 'left bottom',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'auto',
            }}>
            <div 
              className="p-4 h-full flex flex-col bg-[length:30%] sm:bg-[length:25%]"
              style={{
                backgroundImage: 'url("../../../src/assets/images/tools4.png")',
                backgroundPosition: 'left bottom',
                backgroundRepeat: 'no-repeat',
              }}>
              <h3 className="text-2xl font-bold">%%Onderhoudsarchief</h3>
              <p className="text-[#8FDE75]">%%Overzicht van alle onderhouden van een site (voorbije 3 maanden)</p>
              <img 
                className="w-[10%] min-w-[125px] m-10 mx-auto"
                src="../../../src/assets/images/PDF-icon.png" 
                alt="pdf-icon"
              />
              <Button 
                variant="ghost" 
                className="text-white border-1 border-white hover:bg-white hover:text-black ml-auto">
                <Link to={'/tools'}>%%Genereer</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}