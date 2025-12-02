import { X } from 'lucide-react';

interface DonationModalProps {
  onClose: () => void;
}

export const DonationModal = ({ onClose }: DonationModalProps) => {
  const QR_CODE_URL = 'https://mcusercontent.com/6ddb3b0825f7f83637338c278/images/59aa9e43-c578-dab0-e010-db4f056376a2.png';
  const DONATION_MESSAGE = 'Tu apoyo nos ayuda a mantener este proyecto activo y en constante mejora. ¡Gracias por tu generosidad!';

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl max-w-md w-full border border-slate-700 shadow-2xl">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Apoya este Proyecto</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-2xl shadow-lg">
              <img
                src={QR_CODE_URL}
                alt="Código QR para donaciones"
                className="w-64 h-64 object-contain"
              />
            </div>
          </div>

          <div className="text-center space-y-4">
            <p className="text-slate-300 leading-relaxed">
              {DONATION_MESSAGE}
            </p>
            <p className="text-sm text-slate-400">
              Escanea el código QR con tu aplicación de pagos favorita
            </p>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <p className="text-center text-sm text-emerald-400">
              ¡Muchísimas gracias por tu apoyo! 💚
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
