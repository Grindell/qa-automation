# **App Name**: TestBench

## Core Features:

- Input Fields: Includes text fields, password fields, and a text area. Each with a unique qa attribute for automation, such as qa='login_field', qa='password_field', etc.
- Selection Elements: Provides a standard HTML <select> dropdown and a custom div-based dropdown for comprehensive testing.
- Radio and Checkbox Groups: Multiple sets of radio buttons and checkboxes with qa attributes like qa='radio_option_1' and qa='checkbox_agree'.
- Hover Interaction: A section where hovering reveals hidden text or a submenu, testing mouse hover actions.
- Range Slider: An HTML range input (slider) to test scaling, with the qa attribute qa='volume_slider'.
- Date Picker: An interactive date picker input.
- Conditional Button: A button that's initially disabled, becoming enabled only after a checkbox is checked. Has the qa attribute qa='conditional_button'
- Async Button: A button that, when clicked, shows a loading spinner for 3 seconds before displaying 'Success!' and has the qa attribute qa='async_button'
- Modal & Alert Triggers: Buttons that trigger a standard browser Alert and a custom Modal overlay with a close button.

## Style Guidelines:

- Primary color: Cool Blue (#499cfa) to maintain clarity within the dark interface; this offers a focused environment.
- Background color: Dark grey (#282c34) to reduce eye strain during prolonged use and align with standard dark mode practices.
- Accent color: Cyan (#61dafb) for interactive elements to ensure important UI parts are easily noticeable.
- Font: 'Inter', sans-serif, for body and headline. Inter provides a clean and modern look.
- Lucide-React icons used throughout the interface. Consistent style and easily scalable.
- CSS Grid and Flexbox for a structured and responsive layout. Elements grouped logically into titled sections.
- Minimal animations, such as a loading spinner for the Async Button, to provide user feedback without being distracting.