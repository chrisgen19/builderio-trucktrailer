import { Content, fetchOneEntry } from '@builder.io/sdk-react';
import { CUSTOM_COMPONENTS } from '@/builder-registry';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

// Replace with your actual Builder.io API key
const BUILDER_API_KEY = process.env.NEXT_PUBLIC_BUILDER_API_KEY || 'YOUR_BUILDER_API_KEY';

export default async function Home() {
  const content = await fetchOneEntry({
    model: 'page',
    apiKey: BUILDER_API_KEY,
    userAttributes: {
      urlPath: '/',
    },
  });

  // If no Builder.io content is found, show the default components
  if (!content) {
    return (
      <div className="min-h-screen">
        <Header />
        <Navigation />
        <Hero />
        <ProductGrid />
        <ContactForm />
        <Footer />
      </div>
    );
  }

  return (
    <Content
      model="page"
      apiKey={BUILDER_API_KEY}
      content={content}
      customComponents={CUSTOM_COMPONENTS}
    />
  );
}
