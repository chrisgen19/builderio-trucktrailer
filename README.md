# Truck & Trailer Website

A modern Next.js website built with TypeScript, Tailwind CSS, and Builder.io visual CMS integration for drag-and-drop page building.

## Features

- **Header** - Top header with logo and authentication buttons
- **Navigation Menu** - Responsive navigation with mobile menu support
- **Hero Section** - Eye-catching hero section with background image
- **Product Grid** - Display of trucks and trailers with 6 sample products
- **Contact Form** - Fully functional contact form with validation
- **Footer** - Comprehensive footer with links and contact information
- **Builder.io Integration** - Visual page builder with custom components

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Builder.io SDK** - Visual development platform integration

---

## Setup from Scratch

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_BUILDER_API_KEY=your_builder_io_api_key_here
```

**To get your Builder.io API key:**
1. Sign up at [Builder.io](https://builder.io)
2. Go to your account settings: https://builder.io/account/space
3. Copy your **Public API Key**
4. Paste it in `.env.local`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## Connecting to Builder.io

### Step 1: Configure Your Space

1. **Sign up/Log in** to [Builder.io](https://builder.io)
2. **Create a new Space** (or use existing)
3. **Get API Key** from https://builder.io/account/space
4. **Add to `.env.local`** as shown above

### Step 2: Set Preview URL

In Builder.io dashboard:
1. Go to **Settings** → **General**
2. Set **Preview URL** to: `http://localhost:3000` (for development)
3. For production, use your deployed URL (e.g., `https://yourdomain.com`)

### Step 3: Create a Page Model

Builder.io uses "models" to organize content:
1. In Builder.io dashboard, go to **Models**
2. The "Page" model should already exist (default model)
3. If not, create one:
   - Click **New Model**
   - Choose **Page**
   - Keep default settings

---

## How Components Work with Builder.io

### Component Registration Flow

```
1. Create React Component (components/*.tsx)
   ↓
2. Register in builder-registry.ts
   ↓
3. Import CUSTOM_COMPONENTS in app/page.tsx
   ↓
4. Components appear in Builder.io visual editor
```

### Architecture

- **`components/`** - Your React components (Header, Hero, Footer, etc.)
- **`builder-registry.ts`** - Registers components with Builder.io
- **`app/page.tsx`** - Fetches Builder.io content and renders it
- **`app/globals.css`** - Global styles (includes Builder.io overrides)

---

## Creating New Components for Builder.io

### Step 1: Create the React Component

Create a new file in `components/` directory:

**Example: `components/MyNewComponent.tsx`**

```tsx
'use client';

import React from 'react';

interface MyNewComponentProps {
  title?: string;
  description?: string;
}

export default function MyNewComponent({
  title = 'Default Title',
  description = 'Default description'
}: MyNewComponentProps) {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-lg text-gray-700">{description}</p>
      </div>
    </section>
  );
}
```

**Key Points:**
- Use `'use client'` directive if component needs interactivity
- Define TypeScript interface for props
- Provide default values for props
- Use Tailwind CSS for styling

### Step 2: Register Component in Builder.io

Open `builder-registry.ts` and add your component:

```typescript
import MyNewComponent from './components/MyNewComponent';

export const CUSTOM_COMPONENTS: RegisteredComponent[] = [
  // ... existing components ...
  {
    component: MyNewComponent,
    name: 'MyNewComponent',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Default Title',
      },
      {
        name: 'description',
        type: 'text', // 'text' for multiline, 'string' for single line
        defaultValue: 'Default description',
      },
    ],
    defaultStyles: {
      marginTop: '0px',
    },
  },
];
```

**Input Types Available:**
- `'string'` - Single-line text input
- `'text'` - Multi-line text area
- `'number'` - Number input
- `'boolean'` - Checkbox
- `'color'` - Color picker
- `'file'` - File/image upload
- `'list'` - Array of items
- `'object'` - Nested object

### Step 3: Import Component (if needed)

Your component is now automatically available in Builder.io because `app/page.tsx` already imports `CUSTOM_COMPONENTS`.

### Step 4: Use in Builder.io Editor

1. Go to Builder.io dashboard
2. Open or create a Page
3. Look for your component in the **Custom Components** section (left sidebar)
4. Drag and drop it onto the canvas
5. Edit props in the right sidebar

---

## Making Components Appear in Builder.io

### Checklist

- [ ] Component created in `components/` directory
- [ ] Component exported as default
- [ ] Component added to `builder-registry.ts`
- [ ] Component has `inputs` array defined (even if empty)
- [ ] `.env.local` has valid `NEXT_PUBLIC_BUILDER_API_KEY`
- [ ] Dev server restarted after adding component
- [ ] Builder.io editor refreshed

### Common Issues

**Components not showing in Builder.io:**

1. **Check builder-registry.ts syntax**
   ```typescript
   // ✅ Correct
   export const CUSTOM_COMPONENTS: RegisteredComponent[] = [...]

   // ❌ Wrong export name
   export const MY_COMPONENTS = [...]
   ```

2. **Restart dev server**
   ```bash
   # Kill existing server
   taskkill /F /IM node.exe

   # Restart
   npm run dev
   ```

3. **Check Builder.io DevTools in browser console**
   - Open browser DevTools (F12)
   - Look for Builder.io messages
   - Verify components are registered

4. **Verify API key**
   ```bash
   # Check .env.local exists and has key
   cat .env.local
   ```

**Components have unwanted spacing:**

The project includes a CSS override in `app/globals.css`:

```css
/* Override Builder.io's default block margins */
[class*="builder-"] {
  margin-top: 0 !important;
}
```

This removes Builder.io's default 20px top margin on all blocks.

---

## Project Structure

```
truckandtrailer/
├── app/
│   ├── layout.tsx              # Root layout with hydration fixes
│   ├── page.tsx                # Main page - fetches Builder.io content
│   └── globals.css             # Global styles + Builder.io overrides
├── components/
│   ├── Header.tsx              # Top header component
│   ├── Navigation.tsx          # Navigation menu
│   ├── Hero.tsx                # Hero section
│   ├── ProductGrid.tsx         # Product display grid
│   ├── ContactForm.tsx         # Contact form
│   ├── Footer.tsx              # Footer component
│   └── Counter/                # Example counter component
│       └── Counter.tsx
├── builder-registry.ts         # ⭐ Builder.io component registration
├── .env.local                  # Environment variables (API key)
├── next.config.ts              # Next.js config with Builder DevTools
└── package.json                # Dependencies
```

---

## Builder.io Workflow

### Development Flow

1. **Create components locally** in `components/`
2. **Register in `builder-registry.ts`**
3. **Test locally** at `http://localhost:3000`
4. **Open Builder.io editor** and create/edit pages
5. **Drag components** from left sidebar
6. **Configure props** in right sidebar
7. **Publish** in Builder.io
8. **See changes** on your site

### Content Fetching Flow

```typescript
// app/page.tsx simplified

export default async function Home() {
  // Fetch content from Builder.io for this URL
  const content = await fetchOneEntry({
    model: 'page',
    apiKey: BUILDER_API_KEY,
    userAttributes: { urlPath: '/' },
  });

  // If no Builder.io content, show default components
  if (!content) {
    return <DefaultLayout />;
  }

  // Render Builder.io content with custom components
  return (
    <Content
      content={content}
      customComponents={CUSTOM_COMPONENTS}
    />
  );
}
```

### Publishing Content

1. **Create content** in Builder.io editor
2. **Click "Publish"** in top-right corner
3. **Content is live** - your Next.js app fetches it automatically
4. **No deployment needed** - content updates are instant

---

## Advanced Component Examples

### Component with Image Upload

```typescript
{
  component: MyImageComponent,
  name: 'MyImageComponent',
  inputs: [
    {
      name: 'image',
      type: 'file',
      allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'],
      required: true,
    },
    {
      name: 'altText',
      type: 'string',
      defaultValue: 'Image description',
    },
  ],
}
```

### Component with Repeatable Items

```typescript
{
  component: MyListComponent,
  name: 'MyListComponent',
  inputs: [
    {
      name: 'items',
      type: 'list',
      subFields: [
        {
          name: 'title',
          type: 'string',
        },
        {
          name: 'description',
          type: 'text',
        },
      ],
    },
  ],
}
```

### Component with Rich Text

```typescript
{
  component: MyRichTextComponent,
  name: 'MyRichTextComponent',
  inputs: [
    {
      name: 'content',
      type: 'richText',
      defaultValue: '<p>Enter your content here</p>',
    },
  ],
}
```

---

## Troubleshooting

### Hydration Errors

The project includes hydration warning suppressions for browser extensions:

**In `app/layout.tsx`:**
```tsx
<html lang="en" suppressHydrationWarning>
```

**In `components/ContactForm.tsx`:**
```tsx
<form suppressHydrationWarning>
```

These are safe and prevent errors from browser extensions (LastPass, Fusion, etc.).

### Builder.io Not Loading

1. **Check API key** in `.env.local`
2. **Verify network** - check browser DevTools Network tab
3. **Clear cache** - Hard refresh (Ctrl+Shift+R)
4. **Check Builder.io status** - https://status.builder.io

### Components Not Updating

1. **Restart dev server** after changing `builder-registry.ts`
2. **Hard refresh** Builder.io editor (Ctrl+Shift+R)
3. **Re-add component** to page in Builder.io

---

## Build for Production

```bash
# Build optimized production bundle
npm run build

# Start production server
npm start
```

---

## Deploy

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable: `NEXT_PUBLIC_BUILDER_API_KEY`
4. Deploy
5. Update Builder.io preview URL to your Vercel URL

### Other Platforms

Works on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

**Important:** Always set `NEXT_PUBLIC_BUILDER_API_KEY` in your hosting platform's environment variables.

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Builder.io Documentation](https://www.builder.io/c/docs/developers)
- [Builder.io React SDK](https://github.com/BuilderIO/builder/tree/main/packages/react)

---

## License

MIT
