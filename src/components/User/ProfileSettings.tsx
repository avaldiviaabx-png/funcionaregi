import { useState, useRef } from 'react';
import { Camera, Trash2, Save, X } from 'lucide-react';
import { Avatar } from './Avatar';
import { validateImageFile, createImagePreview } from '../../utils/imageUtils';
import { useUserProfile } from '../../hooks/useUserProfile';

interface ProfileSettingsProps {
  userId: string;
  email: string;
  onClose: () => void;
}

export const ProfileSettings = ({ userId, email, onClose }: ProfileSettingsProps) => {
  const { preferences, uploading, uploadAvatar, removeAvatar, updateDisplayName } = useUserProfile(userId);
  const [displayName, setDisplayName] = useState(preferences?.display_name || '');
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    const validation = validateImageFile(file);

    if (!validation.valid) {
      setError(validation.error || 'Archivo no válido');
      return;
    }

    try {
      const previewUrl = await createImagePreview(file);
      setPreview(previewUrl);
      setSelectedFile(file);
    } catch (err) {
      setError('Error al cargar la imagen');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setError(null);
    setSuccess(null);

    const result = await uploadAvatar(selectedFile);

    if (result.success) {
      setSuccess('Foto de perfil actualizada');
      setPreview(null);
      setSelectedFile(null);
    } else {
      setError(result.error || 'Error al subir la imagen');
    }
  };

  const handleRemoveAvatar = async () => {
    if (!confirm('¿Estás seguro de eliminar tu foto de perfil?')) return;

    setError(null);
    setSuccess(null);

    const result = await removeAvatar();

    if (result.success) {
      setSuccess('Foto de perfil eliminada');
    } else {
      setError(result.error || 'Error al eliminar la imagen');
    }
  };

  const handleSaveDisplayName = async () => {
    setError(null);
    setSuccess(null);

    const result = await updateDisplayName(displayName);

    if (result.success) {
      setSuccess('Nombre actualizado');
    } else {
      setError(result.error || 'Error al actualizar el nombre');
    }
  };

  const cancelPreview = () => {
    setPreview(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl max-w-md w-full border border-slate-700 shadow-2xl">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Configuración de Perfil</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover ring-2 ring-slate-700"
                />
              ) : (
                <Avatar
                  avatarUrl={preferences?.avatar_url}
                  email={email}
                  displayName={preferences?.display_name}
                  size="xl"
                />
              )}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="absolute bottom-0 right-0 p-2 bg-emerald-500 rounded-full hover:bg-emerald-600 transition-colors disabled:opacity-50"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleFileSelect}
              className="hidden"
            />

            {preview && (
              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {uploading ? 'Subiendo...' : 'Guardar'}
                </button>
                <button
                  onClick={cancelPreview}
                  disabled={uploading}
                  className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>
              </div>
            )}

            {preferences?.avatar_url && !preview && (
              <button
                onClick={handleRemoveAvatar}
                disabled={uploading}
                className="mt-4 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar Foto
              </button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Nombre para Mostrar
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Tu nombre"
                className="flex-1 px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={handleSaveDisplayName}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <Save className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Correo Electrónico
            </label>
            <input
              type="text"
              value={email}
              disabled
              className="w-full px-4 py-2 bg-slate-700/30 border border-slate-600 rounded-lg text-slate-400"
            />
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
        </div>
      </div>
    </div>
  );
};
