---
title: "Testing"
description: "Check components and whole journeys."
order: 15
minutes: 12
level: "Intermediate"
quiz:
  - question: "Which preset is used for Jest with Expo?"
    options: ["jest-expo","jest-web","jest-native-css"]
    answer: 0
    explain: "It sets up the native parts."
  - question: "Which library tests what users see?"
    options: ["React Native Testing Library","A spreadsheet of screen names","The store review process"]
    answer: 0
    explain: "react-test-renderer is deprecated."
  - question: "What do end to end tests use?"
    options: ["A device or emulator","Only type definitions","The terminal history"]
    answer: 0
    explain: "Tools such as Detox, Appium and Maestro drive the app."
task: "Test that tapping the counter button increases the number."
solution: |
  fireEvent.press(screen.getByRole('button')); expect the text to include 1.
---

```bash
npx expo install jest-expo jest @types/jest --dev
npx expo install @testing-library/react-native --dev
```

On Windows PowerShell, write `"--" --dev` in place of `--dev`. Add to `package.json`:

```json
{ "scripts": { "test": "jest --watchAll" }, "jest": { "preset": "jest-expo" } }
```

```tsx
import { fireEvent, render, screen } from '@testing-library/react-native';
import Counter from '../components/counter';

test('counts taps', async () => {
  await render(<Counter />);
  await fireEvent.press(screen.getByRole('button'));
  expect(screen.getByText(/1/)).toBeTruthy();
});
```

Version 14 of the library makes `render` and events asynchronous, so await them. Keep test files outside the `app` folder.

## Key takeaways

- Test behaviour.
- A few journeys on real devices.
- Run tests before each release.
