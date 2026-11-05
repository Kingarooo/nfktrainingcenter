import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SportsGallery from './SportsGallery';

// Import sport images
import BoxeThumbnail from '../../assets/sport/boxe/boxe_thumbnail_01.jpg';
import KickboxingThumbnail01 from '../../assets/sport/kickboxing/kickboxing_thumbnail_01.jpg';
import KickboxingThumbnail02 from '../../assets/sport/kickboxing/kickboxing_thumbnail_02.jpg';
import MuaythaiThumbnail01 from '../../assets/sport/muaythai/muaythai_thumbnail_01.jpg';
import MuaythaiThumbnail02 from '../../assets/sport/muaythai/muaythai_thumbnail_02.jpg';
import MuaythaiThumbnail03 from '../../assets/sport/muaythai/muaythai_thumbnail_03.jpg';
import MuaythaiThumbnail04 from '../../assets/sport/muaythai/muaythai_thumbnail_04.jpg';
import MuaythaiThumbnail05 from '../../assets/sport/muaythai/muaythai_thumbnail_05.jpg';
import JiujitsuThumbnail from '../../assets/sport/jiujitsu/jiujitsu_thumbnail_01.jpg';
import KarateThumbnail from '../../assets/sport/karate/karate_thumbnail_01.jpg';
import JrPerformanceThumbnail01 from '../../assets/sport/jrperformance/jrperformance_thumbnail_01.jpg';
import JrPerformanceThumbnail02 from '../../assets/sport/jrperformance/jrperformance_thumbnail_02.jpg';
import JrPerformanceThumbnail03 from '../../assets/sport/jrperformance/jrperformance_thumbnail_03.jpg';
import JrPerformanceThumbnail04 from '../../assets/sport/jrperformance/jrperformance_thumbnail_04.jpg';
import JrPerformanceThumbnail05 from '../../assets/sport/jrperformance/jrperformance_thumbnail_05.jpg';
import JrPerformanceThumbnail06 from '../../assets/sport/jrperformance/jrperformance_thumbnail_06.jpg';
import JrPerformanceThumbnail07 from '../../assets/sport/jrperformance/jrperformance_thumbnail_07.jpg';
import JrPerformanceThumbnail08 from '../../assets/sport/jrperformance/jrperformance_thumbnail_08.jpg';
import JrPerformanceThumbnail09 from '../../assets/sport/jrperformance/jrperformance_thumbnail_09.jpg';
import JrPerformanceThumbnail10 from '../../assets/sport/jrperformance/jrperformance_thumbnail_10.jpg';

const sportImages = {
  'kickboxing-muaythai': [
    KickboxingThumbnail01, KickboxingThumbnail02,
    MuaythaiThumbnail01, MuaythaiThumbnail02, MuaythaiThumbnail03, MuaythaiThumbnail04, MuaythaiThumbnail05,
    BoxeThumbnail
  ],
  'jr-performance': [
    JrPerformanceThumbnail01, JrPerformanceThumbnail02, JrPerformanceThumbnail03, JrPerformanceThumbnail04,
    JrPerformanceThumbnail05, JrPerformanceThumbnail06, JrPerformanceThumbnail07, JrPerformanceThumbnail08,
    JrPerformanceThumbnail09, JrPerformanceThumbnail10
  ],
  'jiu jitsu': [JiujitsuThumbnail],
  karaté: [KarateThumbnail]
};

const sportNames = {
  'kickboxing-muaythai': 'KICKBOXING / MUAY THAI',
  'jr-performance': 'JÚNIOR PERFORMANCE',
  'jiu jitsu': 'JIU JITSU',
  karaté: 'KARATÉ'
};

const sportDescriptions = {
  'kickboxing-muaythai': 'O Kickboxing e o Muay Thai são modalidades irmãs que combinam a potência dos golpes de punho e perna com a tradição da arte marcial tailandesa das oito armas. As aulas incluem ainda as categorias Geral e Funcional, treinos de condicionamento físico que complementam a preparação de qualquer atleta de combate, adequado tanto a iniciantes como a atletas experientes.',
  'jr-performance': 'O Junior Performance é um programa de treino para crianças onde nós nos focamos em que eles tenham força, agilidade, coordenação e resistência, enquanto se divertem. Para isso utilizamos jogos, circuitos e adicionamos técnicas essenciais de combate — nomeadamente do Kickboxing e do Jiu-Jitsu. Nós acreditamos que antes de se especializarem em um desporto, o melhor é ampliar o leque deles de movimentos e capacidades físicas.'
};

const SportPage = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [currentImages, setCurrentImages] = useState([]);

  useEffect(() => {
    const images = sportImages[name] || [];
    setCurrentImages(images);
  }, [name]);

  if (!currentImages.length) {
    return (
      <div className="min-h-screen bg-nfk-black text-nfk-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-bebas text-4xl text-nfk-red mb-4">MODALIDADE NÃO ENCONTRADA</h1>
          <p className="text-gray-400 mb-6">A modalidade que procura não existe ou não tem fotos disponíveis.</p>
          <button
            onClick={() => navigate('/')}
            className="inline-block px-6 py-3 border-2 border-nfk-red bg-transparent hover:bg-nfk-red transition-colors duration-300 font-bebas text-lg tracking-wider"
          >
            VOLTAR À PÁGINA INICIAL
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-nfk-black text-nfk-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-nfk-black/95 backdrop-blur-sm border-b border-nfk-gray">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-400 hover:text-nfk-red transition-colors duration-300 mb-4 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-bebas text-lg">VOLTAR</span>
          </button>
          <h1 className="font-bebas text-4xl md:text-6xl text-nfk-red">
            {sportNames[name] || name?.toUpperCase()}
          </h1>
          {sportDescriptions[name] ? (
            <p className="text-gray-400 mt-2 max-w-3xl">{sportDescriptions[name]}</p>
          ) : (
            <p className="text-2xl text-gray-400 mt-2">Galeria de fotos</p>
          )}
        </div>
      </div>

      <SportsGallery 
        images={currentImages} 
        sportName={sportNames[name] || name?.toUpperCase()} 
      />
    </div>
  );
};

export default SportPage;