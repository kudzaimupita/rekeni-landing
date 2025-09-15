import { SessionTracker } from './session-tracker';
import { FormBackupData } from './types';

interface FormBackupOptions {
  autoSaveInterval?: number;
  debounceDelay?: number;
  excludeFields?: string[];
  onSaveSuccess?: (formId: string) => void;
  onSaveError?: (error: Error) => void;
  onRestoreSuccess?: (formId: string, data: any) => void;
  onRestoreError?: (error: Error) => void;
}

export class FormBackup {
  private static instances: Map<string, FormBackup> = new Map();
  private sessionTracker: SessionTracker;
  private formId: string;
  private formElement: HTMLFormElement | null = null;
  private autoSaveTimer: NodeJS.Timeout | null = null;
  private debounceTimer: NodeJS.Timeout | null = null;
  private lastSavedData: string = '';
  private options: FormBackupOptions;
  private isTyping: boolean = false;
  private typingTimer: NodeJS.Timeout | null = null;
  private hasRestoredData: boolean = false;
  private isSubmitted: boolean = false;

  private constructor(formId: string, options: FormBackupOptions = {}) {
    this.sessionTracker = SessionTracker.getInstance();
    this.formId = formId;
    this.options = {
      autoSaveInterval: 30000, // 30 seconds
      debounceDelay: 1000, // 1 second
      excludeFields: ['password', 'cvv', 'ssn'],
      ...options,
    };
  }

  public static getInstance(formId: string, options?: FormBackupOptions): FormBackup {
    if (!FormBackup.instances.has(formId)) {
      FormBackup.instances.set(formId, new FormBackup(formId, options));
    }
    return FormBackup.instances.get(formId)!;
  }

  public initialize(formElement: HTMLFormElement): void {
    if (this.formElement) {
      this.cleanup();
    }

    // Check if form was already submitted
    this.checkSubmissionStatus();

    this.formElement = formElement;
    this.setupEventListeners();
    
    // Only restore data on initial load, not on every change
    if (!this.hasRestoredData && !this.isSubmitted) {
      this.restore();
      this.hasRestoredData = true;
    }
    
    // Only start auto-save if not submitted
    if (!this.isSubmitted) {
      this.startAutoSave();
    }
  }

  private checkSubmissionStatus(): void {
    const sessionId = this.sessionTracker.getSessionId();
    const submissionKey = `servly_form_submitted_${this.formId}`;
    const submissions = localStorage.getItem(submissionKey);
    
    if (submissions) {
      try {
        const submissionData = JSON.parse(submissions);
        // Check if this session has already submitted
        if (submissionData.sessionId === sessionId || 
            submissionData.ipAddress === this.sessionTracker.getSessionData()?.ipAddress) {
          this.isSubmitted = true;
          // Form already submitted for this session/IP
        }
      } catch (error) {
        // Failed to parse submission data
      }
    }
  }

  private setupEventListeners(): void {
    if (!this.formElement) return;

    // Track input changes
    this.formElement.addEventListener('input', (event) => {
      this.handleInput(event);
    });

    // Track select changes
    this.formElement.addEventListener('change', (event) => {
      this.handleChange(event);
    });

    // Track form submission
    this.formElement.addEventListener('submit', (event) => {
      this.handleSubmit(event);
    });

    // Track focus events to detect user activity
    this.formElement.addEventListener('focusin', () => {
      this.isTyping = true;
    });

    this.formElement.addEventListener('focusout', () => {
      this.isTyping = false;
      // Save when user stops interacting with form
      this.debouncedSave();
    });
  }

  private handleInput(event: Event): void {
    this.isTyping = true;
    
    // Clear typing timer
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }

    // Set typing timer to detect when user stops typing
    this.typingTimer = setTimeout(() => {
      this.isTyping = false;
      this.save();
    }, 2000); // 2 seconds after stopping typing

    this.debouncedSave();
  }

  private handleChange(event: Event): void {
    this.debouncedSave();
  }

  private handleSubmit(event: Event): void {
    // Mark as submitted
    this.markAsSubmitted();
    
    // Clear backup after successful submission
    this.clear();
    
    // Stop auto-save
    this.stopAutoSave();
  }

  private markAsSubmitted(): void {
    const sessionId = this.sessionTracker.getSessionId();
    const sessionData = this.sessionTracker.getSessionData();
    const submissionKey = `servly_form_submitted_${this.formId}`;
    
    const submissionData = {
      sessionId,
      ipAddress: sessionData?.ipAddress || 'unknown',
      timestamp: new Date().toISOString(),
      formId: this.formId
    };
    
    localStorage.setItem(submissionKey, JSON.stringify(submissionData));
    this.isSubmitted = true;
    // Form submission recorded
  }

  private debouncedSave(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.save();
    }, this.options.debounceDelay!);
  }

  private startAutoSave(): void {
    this.stopAutoSave();

    this.autoSaveTimer = setInterval(() => {
      if (this.isTyping) {
        // Save while user is actively typing
        this.save();
      }
    }, this.options.autoSaveInterval!);
  }

  private stopAutoSave(): void {
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer);
      this.autoSaveTimer = null;
    }
  }

  public async save(): Promise<void> {
    if (!this.formElement || !this.sessionTracker.isTrackingEnabled() || this.isSubmitted) return;

    const formData = this.extractFormData();
    const dataString = JSON.stringify(formData);

    // Skip if data hasn't changed
    if (dataString === this.lastSavedData) return;
    
    // Skip if all fields are empty
    const hasContent = Object.values(formData).some(value => 
      value !== '' && value !== null && value !== undefined
    );
    
    if (!hasContent) {
      // Form is empty, skipping backup
      return;
    }

    // Ensure session exists before saving
    let sessionId = this.sessionTracker.getSessionId();
    if (!sessionId) {
      // No session found, starting new session for form backup
      const session = await this.sessionTracker.startSession();
      sessionId = session?.sessionId;
      if (!sessionId) {
        // Could not start session for form backup
        return;
      }
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
      // Saving form backup
      
      const response = await fetch(`${apiUrl}/tracking/backup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          formId: this.formId,
          formData,
        }),
      });

      if (response.ok) {
        this.lastSavedData = dataString;
        this.options.onSaveSuccess?.(this.formId);
        
        // Also save to localStorage as fallback
        this.saveToLocalStorage(formData);
      } else {
        throw new Error(`Failed to save: ${response.status}`);
      }
    } catch (error) {
      // Form backup save failed
      this.options.onSaveError?.(error as Error);
      
      // Fallback to localStorage
      this.saveToLocalStorage(formData);
    }
  }

  private saveToLocalStorage(formData: any): void {
    const key = `servly_form_backup_${this.formId}`;
    const backup = {
      data: formData,
      savedAt: new Date().toISOString(),
      sessionId: this.sessionTracker.getSessionId(),
    };
    
    localStorage.setItem(key, JSON.stringify(backup));
  }

  public async restore(): Promise<void> {
    if (!this.formElement || !this.sessionTracker.isTrackingEnabled() || this.isSubmitted) return;

    // Try to get session, but don't create one just for restore
    const sessionId = this.sessionTracker.getSessionId();
    if (!sessionId) {
      // No session for restore, will create on first save
      // Still try to restore from localStorage
      this.restoreFromLocalStorage();
      return;
    }

    try {
      // Try to restore from API first
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
      const response = await fetch(
        `${apiUrl}/tracking/backup/${sessionId}?formId=${this.formId}`
      );

      if (response.ok) {
        const data = await response.json();
        if (data.backup?.data) {
          this.populateForm(data.backup.data);
          this.options.onRestoreSuccess?.(this.formId, data.backup.data);
          return;
        }
      }
    } catch (error) {
      // Form backup restore failed
      this.options.onRestoreError?.(error as Error);
    }

    // Fallback to localStorage
    this.restoreFromLocalStorage();
  }

  private restoreFromLocalStorage(): void {
    const key = `servly_form_backup_${this.formId}`;
    const stored = localStorage.getItem(key);
    
    if (stored) {
      try {
        const backup = JSON.parse(stored);
        const sessionId = this.sessionTracker.getSessionId();
        
        // Only restore if same session or within 24 hours
        const savedTime = new Date(backup.savedAt).getTime();
        const ageInHours = (Date.now() - savedTime) / (1000 * 60 * 60);
        
        if (backup.sessionId === sessionId || ageInHours < 24) {
          this.populateForm(backup.data);
          this.options.onRestoreSuccess?.(this.formId, backup.data);
        } else {
          // Clear old backup
          localStorage.removeItem(key);
        }
      } catch (error) {
        // Failed to restore from localStorage
        localStorage.removeItem(key);
      }
    }
  }

  private extractFormData(): Record<string, any> {
    if (!this.formElement) return {};

    const formData = new FormData(this.formElement);
    const data: Record<string, any> = {};

    formData.forEach((value, key) => {
      // Skip excluded fields
      if (this.options.excludeFields?.includes(key)) return;

      // Handle multiple values (checkboxes, multi-select)
      if (data[key] !== undefined) {
        if (!Array.isArray(data[key])) {
          data[key] = [data[key]];
        }
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });

    // Also capture non-FormData elements (contenteditable, custom inputs)
    const customInputs = this.formElement.querySelectorAll('[data-form-field]');
    customInputs.forEach((element) => {
      const fieldName = element.getAttribute('data-form-field');
      if (fieldName && !this.options.excludeFields?.includes(fieldName)) {
        if (element instanceof HTMLElement) {
          data[fieldName] = element.textContent || element.innerText || '';
        }
      }
    });

    return data;
  }

  private populateForm(data: Record<string, any>): void {
    if (!this.formElement) return;

    Object.entries(data).forEach(([key, value]) => {
      const elements = this.formElement!.elements.namedItem(key);
      
      if (elements) {
        if (elements instanceof RadioNodeList) {
          // Handle radio buttons and checkboxes
          elements.forEach((element) => {
            if (element instanceof HTMLInputElement) {
              if (element.type === 'checkbox') {
                element.checked = Array.isArray(value) 
                  ? value.includes(element.value)
                  : value === element.value;
              } else if (element.type === 'radio') {
                element.checked = element.value === value;
              }
            }
          });
        } else if (elements instanceof HTMLInputElement) {
          if (elements.type === 'checkbox') {
            elements.checked = value === 'on' || value === true;
          } else if (elements.type !== 'file') {
            elements.value = value;
          }
        } else if (elements instanceof HTMLSelectElement) {
          elements.value = value;
        } else if (elements instanceof HTMLTextAreaElement) {
          elements.value = value;
        }
      }

      // Handle custom inputs
      const customInput = this.formElement!.querySelector(`[data-form-field="${key}"]`);
      if (customInput instanceof HTMLElement) {
        customInput.textContent = value;
        customInput.innerText = value;
      }
    });
  }

  public async clear(): Promise<void> {
    const sessionId = this.sessionTracker.getSessionId();
    if (!sessionId) return;

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
      await fetch(`${apiUrl}/tracking/backup/${sessionId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formId: this.formId,
        }),
      });
    } catch (error) {
      // Failed to clear form backup
    }

    // Clear localStorage
    const key = `servly_form_backup_${this.formId}`;
    localStorage.removeItem(key);
    
    this.lastSavedData = '';
  }

  public markFormAsSubmitted(): void {
    this.markAsSubmitted();
    this.clear();
    this.stopAutoSave();
  }

  public isFormSubmitted(): boolean {
    return this.isSubmitted;
  }

  public cleanup(): void {
    this.stopAutoSave();
    
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }

    // Save one last time before cleanup (only if not submitted)
    if (!this.isSubmitted) {
      this.save();
    }
  }

  public static cleanupAll(): void {
    FormBackup.instances.forEach((instance) => {
      instance.cleanup();
    });
    FormBackup.instances.clear();
  }
}