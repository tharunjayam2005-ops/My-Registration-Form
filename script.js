
(function () {
  'use strict';

  // ---- Config: one entry per field, each with its own rule + message ----
  var fieldConfig = {
    name: {
      message: 'Name is required.',
      // Rule: must not be empty (after trimming whitespace-only input)
      isValid: function (value) {
        return value.trim().length > 0;
      }
    },
    email: {
      message: 'Enter a valid email address.',
      // Rule: basic "something@something.something" shape.
      // Not a full RFC 5322 parser — good enough to catch common typos client-side.
      isValid: function (value) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim());
      }
    },
    password: {
      message: 'Password must be at least 6 characters.',
      // Rule: minimum length of 6
      isValid: function (value) {
        return value.length >= 6;
      }
    }
  };

  // Cache DOM references and current validity per field
  var fields = {};
  Object.keys(fieldConfig).forEach(function (key) {
    fields[key] = {
      input: document.getElementById(key),
      errorEl: document.getElementById(key + 'Error'),
      valid: false
    };
  });

  var form = document.getElementById('regForm');
  var submitBtn = document.getElementById('submitBtn');
  var toast = document.getElementById('toast');

  // Validates a single field, updates its DOM (aria-invalid + message),
  // and returns whether it passed.
  function validateField(key) {
    var field = fields[key];
    var config = fieldConfig[key];
    var value = field.input.value;
    var valid = config.isValid(value);

    field.valid = valid;

    if (valid) {
      field.input.setAttribute('aria-invalid', 'false');
      field.errorEl.textContent = '';
      field.errorEl.classList.remove('visible');
    } else {
      field.input.setAttribute('aria-invalid', 'true');
      field.errorEl.textContent = config.message;
      field.errorEl.classList.add('visible');
    }

    return valid;
  }

  // Enables/disables the submit button based on whether every field is valid
  function refreshSubmitButton() {
    var allValid = Object.keys(fields).every(function (key) {
      return fields[key].valid;
    });
    submitBtn.disabled = !allValid;
  }

  // ---- Real-time validation on every keystroke ----
  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener('input', function () {
      validateField(key);
      refreshSubmitButton();
    });
  });

  // ---- Enhancement: block Enter-to-submit while any field is still invalid ----
  // Without this, pressing Enter in a text field triggers a submit attempt even
  // though the button is visually disabled; catching it on keydown stops that.
  form.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var allValid = Object.keys(fields).every(function (key) {
      return fields[key].valid;
    });
    if (!allValid) {
      e.preventDefault();
    }
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function () {
      toast.classList.remove('show');
    }, 2500);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Final check in case validity state is somehow stale
    var allValid = Object.keys(fields).every(function (key) {
      return validateField(key);
    });
    refreshSubmitButton();

    if (!allValid) return;

    showToast('Registration successful!');

    // ---- Enhancement: clear the form after a successful submission ----
    form.reset();
    Object.keys(fields).forEach(function (key) {
      fields[key].valid = false;
      fields[key].input.setAttribute('aria-invalid', 'false');
      fields[key].errorEl.textContent = '';
      fields[key].errorEl.classList.remove('visible');
    });
    refreshSubmitButton();
    fields.name.input.focus();
  });
})();
