# @trovera/ui

Reusable UI components for Trovera apps.

## Install

```bash
npm install @trovera/ui
```

If you are installing from GitHub Packages, make sure your consuming repo has access to the `@trovera` scope.

## Use in another repo

```tsx
import { Button } from "@trovera/ui";
import "@trovera/ui/styles";

export function Example() {
  return <Button>Click me</Button>;
}
```

## Build and publish

```bash
npm run build
npm publish
```

The build publishes the component bundle and the compiled Tailwind stylesheet at `@trovera/ui/styles`.
