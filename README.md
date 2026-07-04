# My-Registration-Form
A vanilla HTML/CSS/JS registration form with real-time, accessible field validation, a disabled-until-valid submit button, and a success toast — setup is just opening index.html, no build step needed.

📝 Registration Form — Accessible Client-Side Validation

A lightweight, dependency-free registration form built with vanilla HTML, CSS, and JavaScript. It features real-time field validation, accessible error messaging via ARIA live regions, and a toast notification on successful submission.

✨ Features at a Glance


✅ Real-time validation as the user types (name, email, password)
♿ Fully accessible — aria-invalid, aria-describedby, and role="alert" keep screen reader users in sync with sighted users
🔒 Submit button stays disabled until all fields pass validation
⌨️ Blocks Enter-key submission while the form is still invalid
🍞 Toast notification confirms successful registration
🔄 Form auto-resets and refocuses after a successful submit
📦 Zero dependencies — pure HTML/CSS/JS


🚀 Quick Start

Requirements:


Any modern web browser
(Optional) A local static server for a cleaner dev experience


Setup & Run:

bash# 1. Clone or download the project files
git clone <your-repo-url>
cd <project-folder>

# 2. Open directly in a browser
open index.html          # macOS
start index.html         # Windows

# OR serve locally (recommended)
npx serve .
# then visit http://localhost:3000

No build step, no npm install required.

🗂️ Project Structure

FileDescription📄 index.htmlMarkup for the registration form — inputs, labels, and ARIA-linked error containers🎨 style.cssStyling for the card layout, input states (default/focus/invalid), and toast animation⚙️ script.jsValidation rules, real-time input handling, submit logic, and toast display

💡 Usage Examples

Adding a new field to validate:

javascriptvar fieldConfig = {
  phone: {
    message: 'Enter a valid phone number.',
    isValid: function (value) {
      return /^\d{10}$/.test(value.trim());
    }
  }
};

Add a matching <div class="field"> block in index.html with a paired #phoneError span, and the existing event-binding logic picks it up automatically.

Customizing the success message:

javascriptshowToast('Welcome aboard! 🎉');

🤝 Contribution Guidelines


🍴 Fork the repo and create a feature branch (feature/your-feature)
🧹 Keep code dependency-free unless a build step is explicitly agreed on
♿ Preserve accessibility attributes (aria-*, role) when modifying markup
✅ Test keyboard-only and screen-reader flows before submitting a PR
📝 Include a clear PR description of what changed and why
