import React from 'react';
import { User, Award, Star } from 'lucide-react';
import { Profile } from '../types/gameTypes';

interface GameHeaderProps {
  profile: Profile;
}

export function GameHeader({ profile }: GameHeaderProps) {
  const { username, total_score, current_level } = profile;

  return (
    <header className="relative bg-gradient-to-br from-[#171717] to-[#262626] text-white py-4 sm:py-6 shadow-lg overflow-hidden">
      {/* Fondo abstracto con gradientes y formas para un toque inmersivo */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-48 h-48 bg-[#9E7FFF] rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-48 h-48 bg-[#38bdf8] rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-[#f472b6] rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Sección de perfil de usuario */}
        <div className="flex items-center gap-4 bg-[#2F2F2F] bg-opacity-70 backdrop-blur-sm px-5 py-3 rounded-full shadow-inner border border-[#2F2F2F]">
          <div className="w-10 h-10 bg-[#9E7FFF] rounded-full flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-semibold text-white tracking-wide">{username}</span>
        </div>

        {/* Información central del juego */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2 px-5 py-2 bg-[#38bdf8] bg-opacity-80 backdrop-blur-sm rounded-full shadow-md border border-[#38bdf8]">
            <Award className="w-5 h-5 text-white fill-white/50" />
            <span className="text-lg font-bold text-white">Nivel {current_level}</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2 bg-[#f472b6] bg-opacity-80 backdrop-blur-sm rounded-full shadow-md border border-[#f472b6]">
            <Star className="w-5 h-5 text-white fill-white/50" />
            <span className="text-lg font-bold text-white">{total_score} Puntos</span>
          </div>
        </div>
      </div>
    </header>
  );
}
