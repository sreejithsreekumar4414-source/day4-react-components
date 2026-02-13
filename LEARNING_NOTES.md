# Day 4 Learning Notes

**Date:** February 14, 2026  
**Student:** Sreejith Sreekumar  
**Topic:** React Components and Props

## What I Learned

### 1. JSX Syntax
- JSX looks like HTML but it's JavaScript
- Use className instead of class
- Use {} to include JavaScript expressions
- All tags must be closed

### 2. Components
- Components are reusable pieces of UI
- Created using functions
- Must return JSX
- Start with capital letter

### 3. Props
- Props are like function arguments
- Used to pass data to components
- Makes components reusable
- Can pass strings, numbers, objects, etc.

### 4. Component Structure
```
Component receives props → Processes data → Returns JSX
```

## Components I Created

1. **Navbar.jsx** - Navigation bar (no props)
2. **Footer.jsx** - Footer section (no props)
3. **Button.jsx** - Reusable button (props: label)
4. **Card.jsx** - Job card (props: title, company, description, salary)

## How Props Work

Example from my Card component:
```jsx
<Card 
  title="Frontend Developer"
  company="Tech Solutions"
  description="Build web apps"
  salary="45000"
/>
```

Inside Card component:
```jsx
function Card({ title, company, description, salary }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{company}</p>
      ...
    </div>
  );
}
```

## Challenges Faced

1. Understanding JSX syntax - solved by practice
2. Passing props correctly - learned destructuring
3. Organizing components - used separate files

## Next Steps

- Learn about state management
- Add more interactivity
- Learn React hooks

---

**Internship Progress:** Day 4/70 Complete ✓
