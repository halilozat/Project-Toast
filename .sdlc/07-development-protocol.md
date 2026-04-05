# Development Protocol

## Task Execution Protocol

For every task, follow this exact sequence:

### 1. Pre-Development Review

- Read the task description from `06-task-breakdown.md`
- Review related requirements from `01-requirements.md`
- Review related acceptance criteria from `05-acceptance-criteria.md`
- Review UI rules from `04-ui-rules.md` if task involves visual work
- Check data structures from `02-data-structures.md` for type consistency
- Review existing code that the task interacts with

### 2. Implementation

- Write clean, senior-level code
- Follow all coding standards (see below)
- Types in separate files under `src/types/`
- Styles in separate `.scss` files (scoped or in `src/styles/`)
- Use Vue 3 Composition API with `<script setup lang="ts">`
- Use Pinia for state management
- Use path aliases (`@/`) consistently

### 3. Post-Development Verification

- Run `npm run dev` to verify build succeeds
- Run `npm run test` to verify tests pass (if tests exist)
- Manually verify the feature works as expected
- Check TypeScript compilation (`npx vue-tsc --noEmit`)

### 4. Commit

- Ask the user before committing
- Write clear, descriptive commit messages in English
- One commit per completed task

### 5. Documentation Update (Mandatory)

After every completed task, immediately update the following files:

- **`06-task-breakdown.md`**: Change task status from `[ ]` to `[x]`
- **`05-acceptance-criteria.md`**: Check off (`[x]`) every acceptance criterion that the completed task satisfies

This step is **not optional**. No task is considered done until both files are updated.

## Coding Standards

### TypeScript

- Strict mode: no `any`, no implicit any
- Explicit return types on composables and store actions
- All props and emits fully typed
- Use `interface` for object shapes, `type` for unions/aliases
- Prefer `const` over `let`, never use `var`

### Vue 3

- Always use `<script setup lang="ts">`
- Use `defineProps<T>()` and `defineEmits<T>()` with type-only syntax
- Use `computed()` for derived state
- Use `watch()` / `watchEffect()` sparingly and intentionally
- Prefer `v-model` for two-way bindings where appropriate

### Pinia

- Typed stores with full interface definitions
- Use `defineStore` with setup syntax for complex stores
- Keep store logic thin -- business logic in composables

### SCSS / Styling

- BEM methodology: `.block`, `.block__element`, `.block--modifier`
- Variables in `_variables.scss` (colors, spacing, font sizes, border radius)
- Mixins in `_mixins.scss` (responsive breakpoints, transitions)
- Animations in `_animations.scss` (keyframes for fade, slide, bounce)
- Component styles: scoped `<style lang="scss" scoped>` or separate `.scss` files
- No magic numbers -- use variables
- No `!important` unless absolutely necessary
- **Responsive**: Every component must work at all breakpoints (desktop >1024, tablet <=1024, mobile <=768, small <=480). Use `_mixins.scss` breakpoint mixins -- no inline magic pixel values

### File Organization

- One component per file
- Types grouped by domain in `src/types/`
- Constants grouped by domain in `src/constants/`
- Max ~300 lines per component file (split if larger)

### Path Aliases

```
@/ -> src/
@/components/ -> src/components/
@/composables/ -> src/composables/
@/stores/ -> src/stores/
@/types/ -> src/types/
@/constants/ -> src/constants/
@/styles/ -> src/styles/
```

## Quality Checklist (Per Task)

- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Build succeeds
- [ ] Tests pass (if applicable)
- [ ] Code reviewed before commit
- [ ] Task marked complete in 06-task-breakdown.md
- [ ] Acceptance criteria updated in 05-acceptance-criteria.md
