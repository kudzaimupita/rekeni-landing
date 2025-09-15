'use client';

import { useEffect, useRef, useCallback } from 'react';
import { FormBackup } from '@/lib/tracking/form-backup';

interface UseFormBackupOptions {
  autoSaveInterval?: number;
  debounceDelay?: number;
  excludeFields?: string[];
  enabled?: boolean;
}

export function useFormBackup(formId: string, options: UseFormBackupOptions = {}) {
  const { enabled = true, ...backupOptions } = options;
  // Use refs to avoid re-renders
  const isSavingRef = useRef(false);
  const lastSavedRef = useRef<Date | null>(null);
  const hasBackupRef = useRef(false);
  const formBackupRef = useRef<FormBackup | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    formBackupRef.current = FormBackup.getInstance(formId, {
      ...backupOptions,
      onSaveSuccess: () => {
        isSavingRef.current = false;
        lastSavedRef.current = new Date();
        hasBackupRef.current = true;
      },
      onSaveError: (error) => {
        isSavingRef.current = false;
        console.error('Form backup error:', error);
      },
      onRestoreSuccess: () => {
        hasBackupRef.current = true;
      },
    });

    // Initialize if form is already available
    if (formRef.current) {
      formBackupRef.current.initialize(formRef.current);
    }

    return () => {
      if (formBackupRef.current) {
        formBackupRef.current.cleanup();
      }
    };
  }, [formId, enabled, backupOptions]);

  const initializeForm = useCallback((formElement: HTMLFormElement | null) => {
    if (!formElement || !enabled) return;

    formRef.current = formElement;
    
    if (formBackupRef.current) {
      formBackupRef.current.initialize(formElement);
    }
  }, [enabled]);

  const saveBackup = useCallback(async () => {
    if (!formBackupRef.current || !enabled) return;

    isSavingRef.current = true;
    await formBackupRef.current.save();
  }, [enabled]);

  const restoreBackup = useCallback(async () => {
    if (!formBackupRef.current || !enabled) return;

    await formBackupRef.current.restore();
  }, [enabled]);

  const clearBackup = useCallback(async () => {
    if (!formBackupRef.current || !enabled) return;

    await formBackupRef.current.clear();
    hasBackupRef.current = false;
    lastSavedRef.current = null;
  }, [enabled]);

  const markAsSubmitted = useCallback(() => {
    if (!formBackupRef.current || !enabled) return;

    formBackupRef.current.markFormAsSubmitted();
    hasBackupRef.current = false;
    lastSavedRef.current = null;
  }, [enabled]);

  const isSubmitted = useCallback(() => {
    if (!formBackupRef.current) return false;
    return formBackupRef.current.isFormSubmitted();
  }, []);

  // Getters for current values (won't cause re-renders)
  const getIsSaving = useCallback(() => isSavingRef.current, []);
  const getLastSaved = useCallback(() => lastSavedRef.current, []);
  const getHasBackup = useCallback(() => hasBackupRef.current, []);

  return {
    formRef: initializeForm,
    saveBackup,
    restoreBackup,
    clearBackup,
    markAsSubmitted,
    isSubmitted,
    // Use getters instead of state to prevent re-renders
    isSaving: getIsSaving,
    lastSaved: getLastSaved,
    hasBackup: getHasBackup,
  };
}