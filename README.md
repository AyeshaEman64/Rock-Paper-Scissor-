This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

###### start------------------

npx create-next-app@latest rock-paper-scissors (command run interminal)
in page.tsx main page layout

### explain code of page.tsx

min-h-screen
Means:
minimum height = full screen
So page fills full browser height.
bg-[#1f3756] Custom dark blue background.
flex flex-col items-center
Using Flexbox:
flex-col = vertical layout
items-center = center horizontally
Header Container
flex justify-between items-center
Means:
left side title
right side score box

### then create ChoiceButton.tsx component ....

# Explanation

Why Component?
Instead of writing 3 buttons manually:
👉 We reuse one component
👉 Clean code
👉 Scalable

# Props

choice: "rock" | "paper" | "scissors"
Ensures only valid values allowed (TypeScript power)

# onClick

We pass function from parent → child , So parent controls game logic later.

### "use client"

Required because:

👉 We are using click events
👉 Next.js App Router default is server components

### relative + absolute concept

Parent = relative
Children = absolute
This allows precise placement.
