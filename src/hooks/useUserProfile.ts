import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { UserPreferences } from '../types/database';
import { compressImage, generateAvatarFileName } from '../utils/imageUtils';

export const useUserProfile = (userId: string | undefined) => {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchPreferences();
    }
  }, [userId]);

  const fetchPreferences = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPreferences(data);
      } else {
        await createDefaultPreferences();
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const createDefaultPreferences = async () => {
    if (!userId) return;

    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .insert({
          user_id: userId,
          primary_color: '#10b981',
          secondary_color: '#06b6d4',
          accent_color: '#3b82f6',
          background_opacity: 95
        })
        .select()
        .single();

      if (error) throw error;
      if (data) setPreferences(data);
    } catch (error) {
      console.error('Error creating default preferences:', error);
    }
  };

  const uploadAvatar = async (file: File): Promise<{ success: boolean; error?: string }> => {
    if (!userId) return { success: false, error: 'Usuario no autenticado' };

    try {
      setUploading(true);

      const compressedImage = await compressImage(file, 400);
      const fileName = generateAvatarFileName(userId);

      if (preferences?.avatar_url) {
        const oldPath = preferences.avatar_url.split('/').pop();
        if (oldPath) {
          await supabase.storage
            .from('avatars')
            .remove([`${userId}/${oldPath}`]);
        }
      }

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, compressedImage, {
          contentType: 'image/jpeg',
          upsert: true
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from('user_preferences')
        .update({ avatar_url: publicUrl })
        .eq('user_id', userId);

      if (updateError) throw updateError;

      await fetchPreferences();
      return { success: true };
    } catch (error: any) {
      console.error('Error uploading avatar:', error);
      return { success: false, error: error.message || 'Error al subir la imagen' };
    } finally {
      setUploading(false);
    }
  };

  const removeAvatar = async (): Promise<{ success: boolean; error?: string }> => {
    if (!userId || !preferences?.avatar_url) {
      return { success: false, error: 'No hay avatar para eliminar' };
    }

    try {
      setUploading(true);

      const fileName = preferences.avatar_url.split('/').pop();
      if (fileName) {
        await supabase.storage
          .from('avatars')
          .remove([`${userId}/${fileName}`]);
      }

      const { error } = await supabase
        .from('user_preferences')
        .update({ avatar_url: null })
        .eq('user_id', userId);

      if (error) throw error;

      await fetchPreferences();
      return { success: true };
    } catch (error: any) {
      console.error('Error removing avatar:', error);
      return { success: false, error: error.message || 'Error al eliminar la imagen' };
    } finally {
      setUploading(false);
    }
  };

  const updateDisplayName = async (displayName: string): Promise<{ success: boolean; error?: string }> => {
    if (!userId) return { success: false, error: 'Usuario no autenticado' };

    try {
      const { error } = await supabase
        .from('user_preferences')
        .update({ display_name: displayName })
        .eq('user_id', userId);

      if (error) throw error;

      await fetchPreferences();
      return { success: true };
    } catch (error: any) {
      console.error('Error updating display name:', error);
      return { success: false, error: error.message || 'Error al actualizar el nombre' };
    }
  };

  const updateThemeColors = async (colors: {
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    gradient_start?: string;
    gradient_middle?: string;
    gradient_end?: string;
    gradient_direction?: string;
  }): Promise<{ success: boolean; error?: string }> => {
    if (!userId) return { success: false, error: 'Usuario no autenticado' };

    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (!hexColorRegex.test(colors.primary_color) ||
        !hexColorRegex.test(colors.secondary_color) ||
        !hexColorRegex.test(colors.accent_color)) {
      return { success: false, error: 'Formato de color inválido. Use formato hexadecimal (#RRGGBB)' };
    }

    if (colors.gradient_start && !hexColorRegex.test(colors.gradient_start)) {
      return { success: false, error: 'Formato de color de gradiente inválido' };
    }
    if (colors.gradient_middle && !hexColorRegex.test(colors.gradient_middle)) {
      return { success: false, error: 'Formato de color de gradiente inválido' };
    }
    if (colors.gradient_end && !hexColorRegex.test(colors.gradient_end)) {
      return { success: false, error: 'Formato de color de gradiente inválido' };
    }

    try {
      const updateData: any = {
        primary_color: colors.primary_color,
        secondary_color: colors.secondary_color,
        accent_color: colors.accent_color
      };

      if (colors.gradient_start) updateData.gradient_start = colors.gradient_start;
      if (colors.gradient_middle) updateData.gradient_middle = colors.gradient_middle;
      if (colors.gradient_end) updateData.gradient_end = colors.gradient_end;
      if (colors.gradient_direction) updateData.gradient_direction = colors.gradient_direction;

      const { error } = await supabase
        .from('user_preferences')
        .update(updateData)
        .eq('user_id', userId);

      if (error) throw error;

      await fetchPreferences();
      return { success: true };
    } catch (error: any) {
      console.error('Error updating theme colors:', error);
      return { success: false, error: error.message || 'Error al actualizar los colores' };
    }
  };

  return {
    preferences,
    loading,
    uploading,
    uploadAvatar,
    removeAvatar,
    updateDisplayName,
    updateThemeColors,
    refreshPreferences: fetchPreferences
  };
};
