
import Link from 'next/link';

const footerSections = [
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Brand Resource Center', href: '/brand-resource-center' },
      { label: 'Careers', href: '/apply' },
      { label: 'Contact us', href: '/contact' },
      { label: 'Help Center', href: '/help-center' },
      { label: 'Investor Relations', href: '/investor-relations' },
      { label: 'Locations', href: '/locations' },
      { label: 'Press resources', href: '/press' },
    ],
  },
  {
    title: 'Outreach and initiatives',
    links: [
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Crisis Response', href: '/crisis-response' },
      { label: 'Zebrold.org', href: '/org' },
      { label: 'Zebrold for Health', href: '/health' },
      { label: 'Grow with Zebrold', href: '/grow' },
      { label: 'Learning', href: '/learning' },
      { label: 'Public Policy', href: '/policy' },
      { label: 'Sustainability', href: '/sustainability' },
    ],
  },
  {
    title: 'Research and technology',
    links: [
      { label: 'Zebrold AI', href: '/ai' },
      { label: 'Zebrold Cloud', href: '/cloud' },
      { label: 'Zebrold DeepMind', href: '/deepmind' },
      { label: 'Zebrold Quantum', href: '/quantum' },
      { label: 'For Developers', href: '/developers' },
      { label: 'Zebrold Labs', href: '/labs' },
      { label: 'Research', href: '/research' },
    ],
  },
  {
    title: 'More about us',
    links: [
      { label: 'Global impact', href: '/global-impact' },
      { label: 'Human rights', href: '/human-rights' },
      { label: 'Safety Center', href: '/safety-center' },
      { label: 'Supplier responsibility', href: '/supplier-responsibility' },
      { label: 'Transparency Center', href: '/transparency-center' },
      { label: 'Transparency Report', href: '/transparency-report' },
    ],
  },
];


export default function Footer() {
  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 font-semibold text-primary">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                        {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t pt-8">
            <div className="container mx-auto flex flex-col items-center justify-between gap-2 text-center sm:flex-row">
                <p className="text-sm text-muted-foreground">&copy; 2026 ZebroldOS. All rights reserved.</p>
                <p className="text-sm text-muted-foreground">
                A product by Hemendrah Kumar
                </p>
            </div>
        </div>
      </div>
    </footer>
  );
}
