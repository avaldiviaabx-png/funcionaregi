import { useState, useEffect } from 'react';
import { X, Save, RotateCcw, Palette } from 'lucide-react';
import { useUserProfile } from '../../hooks/useUserProfile';

interface ThemeSettingsProps {
  userId: string;
  onClose: () => void;
}

const COLOR_PRESETS = [
  { name: 'Esmeralda', button: '#10b981', gradientStart: '#064e3b', gradientMiddle: '#065f46', gradientEnd: '#064e3b' },
  { name: 'Azul', button: '#0ea5e9', gradientStart: '#0c4a6e', gradientMiddle: '#075985', gradientEnd: '#0c4a6e' },
  { name: 'Violeta', button: '#8b5cf6', gradientStart: '#4c1d95', gradientMiddle: '#5b21b6', gradientEnd: '#4c1d95' },
  { name: 'Rosa', button: '#ec4899', gradientStart: '#831843', gradientMiddle: '#9f1239', gradientEnd: '#831843' },
  { name: 'Naranja', button: '#f97316', gradientStart: '#7c2d12', gradientMiddle: '#9a3412', gradientEnd: '#7c2d12' },
  { name: 'Ámbar', button: '#f59e0b', gradientStart: '#78350f', gradientMiddle: '#92400e', gradientEnd: '#78350f' },
  { name: 'Rojo', button: '#ef4444', gradientStart: '#7f1d1d', gradientMiddle: '#991b1b', gradientEnd: '#7f1d1d' },
  { name: 'Cyan', button: '#06b6d4', gradientStart: '#164e63', gradientMiddle: '#155e75', gradientEnd: '#164e63' },
  { name: 'Noche', button: '#10b981', gradientStart: '#0f172a', gradientMiddle: '#1e293b', gradientEnd: '#0f172a' },
  { name: 'Océano', button: '#06b6d4', gradientStart: '#082f49', gradientMiddle: '#0c4a6e', gradientEnd: '#082f49' },
  { name: 'Atardecer', button: '#f97316', gradientStart: '#7c2d12', gradientMiddle: '#dc2626', gradientEnd: '#4c1d95' },
  { name: 'Xio', button: '#EEAECA', gradientStart: '#B5B6DE', gradientMiddle: '#94BBE9', gradientEnd: '#94BBE9' },
];

export const ThemeSettings = ({ userId, onClose }: ThemeSettingsProps) => {
  const { preferences, updateThemeColors } = useUserProfile(userId);
  const [backgroundColor, setBackgroundColor] = useState(preferences?.primary_color || '#10b981');
  const [buttonColor, setButtonColor] = useState(preferences?.accent_color || '#10b981');
  const [gradientStart, setGradientStart] = useState(preferences?.gradient_start || '#0f172a');
  const [gradientMiddle, setGradientMiddle] = useState(preferences?.gradient_middle || '#1e293b');
  const [gradientEnd, setGradientEnd] = useState(preferences?.gradient_end || '#0f172a');
  const [gradientDirection, setGradientDirection] = useState(preferences?.gradient_direction || 'to bottom right');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (preferences) {
      setBackgroundColor(preferences.primary_color);
      setButtonColor(preferences.accent_color);
      setGradientStart(preferences.gradient_start);
      setGradientMiddle(preferences.gradient_middle);
      setGradientEnd(preferences.gradient_end);
      setGradientDirection(preferences.gradient_direction);
    }
  }, [preferences]);

  const handleSave = async () => {
    setError(null);
    setSuccess(null);
    setSaving(true);

    const result = await updateThemeColors({
      primary_color: backgroundColor,
      secondary_color: preferences?.secondary_color || '#06b6d4',
      accent_color: buttonColor,
      gradient_start: gradientStart,
      gradient_middle: gradientMiddle,
      gradient_end: gradientEnd,
      gradient_direction: gradientDirection,
    });

    setSaving(false);

    if (result.success) {
      setSuccess('Tema actualizado correctamente');
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      setError(result.error || 'Error al actualizar el tema');
    }
  };

  const handlePresetSelect = (preset: typeof COLOR_PRESETS[0]) => {
    setButtonColor(preset.button);
    setGradientStart(preset.gradientStart);
    setGradientMiddle(preset.gradientMiddle);
    setGradientEnd(preset.gradientEnd);
  };

  const handleReset = () => {
    setBackgroundColor('#10b981');
    setButtonColor('#10b981');
    setGradientStart('#0f172a');
    setGradientMiddle('#1e293b');
    setGradientEnd('#0f172a');
    setGradientDirection('to bottom right');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl max-w-2xl w-full border border-slate-700 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-700 sticky top-0 bg-slate-800 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Palette className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">Personalizar Tema</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Gradiente de Fondo</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Color Inicial
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={gradientStart}
                    onChange={(e) => setGradientStart(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                  />
                  <input
                    type="text"
                    value={gradientStart}
                    onChange={(e) => setGradientStart(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    placeholder="#000000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Color Medio
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={gradientMiddle}
                    onChange={(e) => setGradientMiddle(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                  />
                  <input
                    type="text"
                    value={gradientMiddle}
                    onChange={(e) => setGradientMiddle(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    placeholder="#000000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Color Final
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={gradientEnd}
                    onChange={(e) => setGradientEnd(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                  />
                  <input
                    type="text"
                    value={gradientEnd}
                    onChange={(e) => setGradientEnd(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    placeholder="#000000"
                  />
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-400 mb-2">
                Dirección del Gradiente
              </label>
              <select
                value={gradientDirection}
                onChange={(e) => setGradientDirection(e.target.value)}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="to bottom right">Diagonal (↘)</option>
                <option value="to right">Horizontal (→)</option>
                <option value="to bottom">Vertical (↓)</option>
                <option value="to top right">Diagonal (↗)</option>
                <option value="to bottom left">Diagonal (↙)</option>
                <option value="to top left">Diagonal (↖)</option>
              </select>
            </div>

            <div
              className="w-full h-32 rounded-lg border-2 border-slate-600"
              style={{
                background: `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientMiddle}, ${gradientEnd})`
              }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Color de Acento (Cards)
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-16 h-16 rounded-lg cursor-pointer border-2 border-slate-600"
                  />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                      placeholder="#000000"
                    />
                  </div>
                </div>
                <div
                  className="w-full h-24 rounded-lg border-2 border-slate-600"
                  style={{
                    background: `linear-gradient(to bottom right, ${backgroundColor}, ${backgroundColor}dd)`
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Color de Botones
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={buttonColor}
                    onChange={(e) => setButtonColor(e.target.value)}
                    className="w-16 h-16 rounded-lg cursor-pointer border-2 border-slate-600"
                  />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={buttonColor}
                      onChange={(e) => setButtonColor(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                      placeholder="#000000"
                    />
                  </div>
                </div>
                <button
                  className="w-full h-24 rounded-lg font-semibold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: buttonColor }}
                >
                  Vista Previa del Botón
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Paletas Predefinidas
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => handlePresetSelect(preset)}
                  className="group relative p-3 rounded-lg border-2 border-slate-600 hover:border-slate-500 transition-all"
                >
                  <div
                    className="w-full h-16 rounded mb-2"
                    style={{
                      background: `linear-gradient(to bottom right, ${preset.gradientStart}, ${preset.gradientMiddle}, ${preset.gradientEnd})`
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-300 font-medium">{preset.name}</p>
                    <div
                      className="w-4 h-4 rounded-full border border-slate-500"
                      style={{ backgroundColor: preset.button }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <h3 className="text-sm font-medium text-slate-300 mb-3">Vista Previa del Tema Completo</h3>
            <div
              className="rounded-lg p-6 transition-all"
              style={{
                background: `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientMiddle}, ${gradientEnd})`
              }}
            >
              <div className="space-y-4">
                <div
                  className="rounded-lg p-4 backdrop-blur-sm"
                  style={{
                    background: `linear-gradient(to bottom right, ${backgroundColor}25, ${backgroundColor}15)`
                  }}
                >
                  <h4 className="text-white font-semibold mb-2">Tarjeta de Ejemplo</h4>
                  <p className="text-slate-300 text-sm mb-3">
                    Así lucirá tu aplicación con estos colores
                  </p>
                  <button
                    className="px-4 py-2 rounded-lg font-medium text-white transition-all hover:opacity-90"
                    style={{ backgroundColor: buttonColor }}
                  >
                    Botón de Ejemplo
                  </button>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/50 rounded-lg text-emerald-400 text-sm">
              {success}
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-slate-700">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Restaurar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
