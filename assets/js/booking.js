/**
 * 👩‍💻 Booking System wizard flow manager 
 * Coordinates smooth forward/backward translation step progression layers, 
 * validates programmatic native criteria rules, and tracks input states.
 */
document.addEventListener('DOMContentLoaded', () => {
  const wizardForm = document.getElementById('booking-wizard');
  if (!wizardForm) return;

  const steps = Array.from(wizardForm.querySelectorAll('[data-step]'));
  const nextButtons = wizardForm.querySelectorAll('[data-action="next"]');
  const prevButtons = wizardForm.querySelectorAll('[data-action="prev"]');
  const stepIndicators = document.querySelectorAll('[data-indicator]');
  let currentStepIndex = 0;

  // Initialize view state
  updateWizardDisplay();

  // Forward Navigation Layer Action Handler Trigger
  nextButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (validateCurrentStep()) {
        currentStepIndex++;
        updateWizardDisplay();
      } else {
        // Find and shift focus to the first broken constraint target
        const currentStepEl = steps[currentStepIndex];
        currentStepEl.querySelector('[aria-invalid="true"]')?.focus();
      }
    });
  });

  // Backward Step Translation Trigger 
  prevButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        updateWizardDisplay();
      }
    });
  });

  // Step Status Display State Synchronizer 
  function updateWizardDisplay() {
    steps.forEach((step, idx) => {
      if (idx === currentStepIndex) {
        step.classList.remove('hidden');
        step.setAttribute('aria-hidden', 'false');
      } else {
        step.classList.add('hidden');
        step.setAttribute('aria-hidden', 'true');
      }
    });

    // Sync indicators visual presentation state values 
    stepIndicators.forEach((indicator, idx) => {
      const stepNum = idx + 1;
      if (idx < currentStepIndex) {
        // Step complete status presentation assignment tokens 
        indicator.className = "flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-semibold text-sm transition-all";
        indicator.innerHTML = "&#10003;"; // Checkmark symbol
      } else if (idx === currentStepIndex) {
        // Step currently active visual state attributes 
        indicator.className = "flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--accent))] text-white font-semibold text-sm ring-4 ring-[hsl(var(--accent))]/20 transition-all";
        indicator.textContent = stepNum;
      } else {
        // Step pending presentation token structures
        indicator.className = "flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] font-semibold text-sm transition-all";
        indicator.textContent = stepNum;
      }
    });

    // Scroll cleanly up to tracking indicator block anchor position points
    document.getElementById('wizard-progress-bar')?.scrollIntoView({ behavior: 'smooth' });
  }

  // Native programmatic structural field criteria verification engine
  function validateCurrentStep() {
    const currentStepEl = steps[currentStepIndex];
    const contextFields = currentStepEl.querySelectorAll('input, select, textarea');
    let isStepPassingValid = true;

    contextFields.forEach(field => {
      const messageTooltipContainer = document.getElementById(`${field.id}-error`);
      
      if (!field.checkValidity()) {
        isStepPassingValid = false;
        field.setAttribute('aria-invalid', 'true');
        
        if (messageTooltipContainer) {
          messageTooltipContainer.textContent = field.validationMessage;
          messageTooltipContainer.classList.remove('hidden');
          messageTooltipContainer.setAttribute('aria-live', 'polite');
        }
      } else {
        field.setAttribute('aria-invalid', 'false');
        if (messageTooltipContainer) {
          messageTooltipContainer.classList.add('hidden');
        }
      }
    });

    return isStepPassingValid;
  }
});