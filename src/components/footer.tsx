import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-lg">Tally Partner</h3>
          <p className="text-sm text-muted-foreground">
            A Five-Star Certified Tally Partner providing implementation, training, and custom solutions for modern businesses.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary">Tally Prime Silver</Link></li>
            <li><Link href="#" className="hover:text-primary">Tally Prime Gold</Link></li>
            <li><Link href="#" className="hover:text-primary">Tally Prime Server</Link></li>
            <li><Link href="#" className="hover:text-primary">Tally on Cloud</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary">Implementation</Link></li>
            <li><Link href="#" className="hover:text-primary">Customization (TDL)</Link></li>
            <li><Link href="#" className="hover:text-primary">Corporate Training</Link></li>
            <li><Link href="#" className="hover:text-primary">AMC & Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <address className="not-italic text-sm text-muted-foreground space-y-2">
            <p>123 Business Avenue</p>
            <p>Tech District, City - 123456</p>
            <p className="pt-2">Sales: +91 98765 43210</p>
            <p>Support: +91 98765 43211</p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-sm text-muted-foreground text-center">
        &copy; {new Date().getFullYear()} Tally Partner. All rights reserved.
      </div>
    </footer>
  );
}
