import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import GymHero from '@/components/home/GymHero';
import GymFeatures from '@/components/home/GymFeatures';
import GymMemberships from '@/components/home/GymMemberships';
import GymClasses from '@/components/home/GymClasses';
import GymTestimonials from '@/components/home/GymTestimonials';
import GymCTA from '@/components/home/GymCTA';

export default function Home() {
  return (
    <>
      <Head>
        <title>AtlasFit - Salle de Sport Premium au Maroc</title>
        <meta
          name="description"
          content="AtlasFit est une salle de sport premium au Maroc offrant des équipements modernes, des coachs certifiés et des programmes d'entraînement personnalisés."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        {/* Hero Section */}
        <GymHero />

        {/* Features Section */}
        <GymFeatures />

        {/* Classes Section */}
        <GymClasses />

        {/* Memberships Section */}
        <GymMemberships />

        {/* Testimonials Section */}
        <GymTestimonials />

        {/* CTA Section */}
        <GymCTA />
      </Layout>
    </>
  );
}
