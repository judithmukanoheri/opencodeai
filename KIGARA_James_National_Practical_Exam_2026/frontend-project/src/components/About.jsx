import Header from './Header';
import Footer from './Footer';

function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-lg text-gray-500 mb-8">Learn more about our story.</p>
          <img
            src="https://placehold.co/800x400/e2e8f0/1e293b?text=About+Us"
            alt="About us"
            className="w-full rounded-lg mb-8"
          />
          <div className="text-left text-gray-600 space-y-4">
            <p>Welcome to Shopify Store, your number one source for quality products. We are dedicated to bringing you the very best products with a focus on quality, customer service, and uniqueness.</p>
            <p>Founded in 2024, Shopify Store has come a long way from its beginnings. When we first started out, our passion for providing the best products drove us to start our own business.</p>
            <p>We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default About;
