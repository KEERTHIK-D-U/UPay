# **App Name**: UPay

## Core Features:

- User Authentication: Secure user login/signup using Firebase Phone Authentication, storing profiles in Firestore.
- Home Dashboard: Display user information, key actions, and fraud guard status.
- Language Translation: Enable real-time translation of the UI, alerts, and voice prompts (Language switch opton between Hindi , Kannada , English where the app lanhuage will change ).
- Fraud Detection Simulation: Simulate fraud detection during payment, displaying a warning modal in case of a potential risk. A reasoning tool will determine whether or not the generated transaction looks suspicious.
- Voice Assistant: Provide voice prompts in the user's language for payment confirmations and fraud alerts, using Web Speech API.
- Transaction History: Store all transactions (successful and flagged as fraudulent) in Firestore, displaying recent transactions with risk indicators on the dashboard.
- Community Awareness Chatbot: Simulate fraud calls/messages within a WhatsApp chatbot to educate users, helping them to identify and avoid fraud.

## Style Guidelines:

- Primary color: Trust-blue (#0B63FF) to convey security and trust. This is a bold color to inspire confidence in the user.
- Background color: Light blue (#F0F8FF), a very light tint of the primary. Provides a clean and calming backdrop without distracting from the content.
- Accent/Warning color: Amber (#FFC107) to highlight warnings and important notices, with a clear visual indicator for risk.
- Body and headline font: 'PT Sans' (sans-serif) for a modern, readable, and accessible design that suits both headings and body text, ensuring readability for rural and elderly users.
- Use large, simple, and recognizable icons for all key actions. Iconography should use Material Design conventions and emphasize ease of understanding.
- Prioritize a clean and minimalist layout, with ample spacing and large touch targets for easy navigation. Utilize a clear bottom navigation bar for main sections.
- Subtle animations and transitions for feedback (e.g., button presses, successful transactions, error alerts) to improve user engagement and understanding. For accessibility, animations should respect user preferences for reduced motion.