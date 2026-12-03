import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() =>
{
    if(isOpen){
        document.body.style.overflow = 'hidden';
    } else{ 
        document.body.style.overflow = 'unset';
    }
}, [isOpen]);
  // Efeito para mudar a navbar ao rolar a página
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'INÍCIO', path: '/' },
    { name: 'QUEM SOMOS', path: '/quem-somos' },
    { name: 'SERVIÇOS', path: '/servicos' },
    { name: 'ZONAS', path: '/zonas-de-atendimento' },
    { name: 'METODOLOGIA', path: '/metodologia' },
    { name: 'PLANOS', path: '/planos' },
    { name: 'TRABALHE CONNOSCO', path: '/seja-cuidadora' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-[100] transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-4' : 'bg-white py-6'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logótipo */}
          <Link to="/" onClick={() => setIsOpen(false)} className="z-[110] flex shrink-0 items-center">
            <img
              src="/logo-bons-cuidados.png"
              alt="Bons Cuidados"
              className="h-auto w-28 sm:w-36"
              width="1376"
              height="768"
            />
          </Link>

          {/* Ligações para computador */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex gap-4 xl:gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-[10px] font-bold tracking-wide transition-all relative group xl:text-[11px] ${
                    isActive(link.path) ? 'text-[#1E4FD9]' : 'text-slate-500 hover:text-[#1E4FD9]'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#1E4FD9] transition-all ${
                    isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              ))}
            </div>

            <a
              href={getWhatsAppUrl('Olá! Gostaria de pedir uma avaliação de cuidados ao domicílio.')}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[#2563EB] px-4 py-3 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
            >
              Fale connosco
            </a>
          </div>

          {/* Botão do menu em dispositivos móveis */}
          <button 
            className="lg:hidden relative z-[110] text-slate-600 p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Menu para dispositivos móveis */}
      {/* Fundo escurecido */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[101] transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Painel lateral do menu */}
      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white z-[105] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col p-10 pt-32 gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-xl font-bold tracking-tight border-b border-gray-50 pb-2 ${
                isActive(link.path) ? 'text-[#1E4FD9]' : 'text-slate-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <a
            href={getWhatsAppUrl('Olá! Gostaria de pedir uma avaliação de cuidados ao domicílio.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-4 bg-[#2563EB] text-white px-6 py-4 rounded-full text-center font-bold text-sm shadow-xl"
          >
            Fale connosco
          </a>
        </div>
      </div>
    </>
  );
}