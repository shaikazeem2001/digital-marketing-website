import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export const metadata = {
  title: "Privacy Policy | Poise Media & Co.",
  description: "Poise Media & Co. Privacy Policy. Learn how we collect, use, protect, and process your contact and inquiry data."
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '120px' }}>
        <AnimateIn>
          <section className="section-light">
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="eyebrow text-gray" style={{ marginBottom: '24px' }}>● COMPLIANCE & LEGAL</div>
              <h1 className="h2-section text-black" style={{ fontSize: '48px', marginBottom: '40px' }}>Privacy Policy</h1>
              
              <div className="body-text" style={{ color: 'rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '16px', lineHeight: '1.6' }}>
                <p><strong>Effective Date: August 16, 2026</strong></p>
                
                <p>
                  At Poise Media & Co., we respect your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or fill out our project inquiry and contact forms.
                </p>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>1. Information We Collect</h2>
                <p>
                  We collect information that you voluntarily provide to us when you fill out forms on our website. This includes:
                </p>
                <ul style={{ paddingLeft: '24px', listStyleType: 'disc' }}>
                  <li>Contact details (such as your name and email address).</li>
                  <li>Project details and service requirements.</li>
                  <li>Any other information or comments you share in your messages.</li>
                </ul>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>2. How We Use Your Information</h2>
                <p>
                  We use the information we collect solely to:
                </p>
                <ul style={{ paddingLeft: '24px', listStyleType: 'disc' }}>
                  <li>Respond to your direct inquiries and requests for blueprints/services.</li>
                  <li>Provide customer support and communicate project updates.</li>
                  <li>Improve our services, website layout, and marketing strategies.</li>
                  <li>Ensure compliance with legal requirements and safety standards.</li>
                </ul>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>3. Information Sharing and Disclosure</h2>
                <p>
                  We do not sell, rent, or trade your personal information to third parties. We may only share information with trusted service providers who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.
                </p>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>4. Data Security</h2>
                <p>
                  We implement reasonable technical and organizational security measures to protect your personal data against unauthorized access, loss, alteration, or destruction. However, please note that no data transmission over the Internet can be guaranteed to be 100% secure.
                </p>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>5. Your Rights & Choice</h2>
                <p>
                  You have the right to access, update, correct, or request the deletion of your personal data collected via our forms. To exercise these rights, please email us directly at <a href="mailto:hello@poisemediaco.com" style={{ textDecoration: 'underline', color: 'var(--color-accent)' }}>hello@poisemediaco.com</a>.
                </p>

                <h2 className="font-bold text-black" style={{ fontSize: '24px', marginTop: '24px' }}>6. Updates to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We encourage you to review this page periodically to stay informed about how we protect your data.
                </p>
              </div>

            </div>
          </section>
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}
