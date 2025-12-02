import { useState, useRef, useEffect } from 'react';
import { LogOut, Bell,HandCoins, Settings, User as UserIcon } from 'lucide-react';
import { Avatar } from '../User/Avatar';
import { ProfileSettings } from '../User/ProfileSettings';
import { ThemeSettings } from '../User/ThemeSettings';
import { DonationModal } from '../Donation/DonationModal';
import { useUserProfile } from '../../hooks/useUserProfile';

interface NavbarProps {
  userId: string;
  userEmail: string;
  onSignOut: () => void;
  alertCount?: number;
}

export const Navbar = ({ userId, userEmail, onSignOut, alertCount = 0 }: NavbarProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showThemeSettings, setShowThemeSettings] = useState(false);
  const [showDonation, setShowDonation] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { preferences } = useUserProfile(userId);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="https://mcusercontent.com/6ddb3b0825f7f83637338c278/images/a109fd02-d9d6-a90a-4a3a-87d4080774c5.png"
                alt="Finanzas Personales Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain"
              />
              <div>
                <h1 className="text-base sm:text-xl font-bold text-white">Regi</h1>
                <p className="text-xs text-slate-400 hidden sm:block"> Gestiona inteligente</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setShowDonation(true)}
                className="relative p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <HandCoins className="w-5 h-5 text-slate-400 hover:text-emerald-400 transition-colors" />
              </button>

              <div className="relative" ref={menuRef}>
                <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-700">
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="flex items-center gap-2 sm:gap-3 hover:bg-slate-700/50 rounded-lg p-1 sm:p-2 transition-colors"
                  >
                    <Avatar
                      avatarUrl={preferences?.avatar_url}
                      email={userEmail}
                      displayName={preferences?.display_name}
                      size="md"
                    />
                    <div className="text-left hidden sm:block">
                      <p className="text-sm font-medium text-white">
                        {preferences?.display_name || userEmail.split('@')[0]}
                      </p>
                      <p className="text-xs text-slate-400">{userEmail}</p>
                    </div>
                  </button>
                </div>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden">
                    <button
                      onClick={() => {
                        setShowProfile(true);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-left text-white"
                    >
                      <UserIcon className="w-4 h-4 text-slate-400" />
                      <span>Mi Perfil</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowThemeSettings(true);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-left text-white"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Configuración</span>
                    </button>
                    <div className="border-t border-slate-700">
                      <button
                        onClick={() => {
                          setShowMenu(false);
                          onSignOut();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 transition-colors text-left text-red-400"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Cerrar Sesión</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {showProfile && (
        <ProfileSettings
          userId={userId}
          email={userEmail}
          onClose={() => setShowProfile(false)}
        />
      )}

      {showThemeSettings && (
        <ThemeSettings
          userId={userId}
          onClose={() => setShowThemeSettings(false)}
        />
      )}

      {showDonation && (
        <DonationModal
          onClose={() => setShowDonation(false)}
        />
      )}
    </>
  );
};
