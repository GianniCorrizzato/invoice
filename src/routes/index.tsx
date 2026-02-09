import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { CheckCircle, FileText, PieChart, Shield, Zap } from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

import Header from '@/components/Header'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-linear-to-b from-background to-muted/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Invoicing Made <span className="text-primary">Simple</span> and <span className="text-primary">Fast</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Professional invoices in seconds. Track payments, manage clients, and grow your business with InvoiceApp.
            </p>
            <div className="flex flex-col sm:flex-row justify-center w-2xl mx-auto gap-4">
              <Button size="lg" className="text-base px-8" asChild>
                <Link to="/signup">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8" asChild>
                <Link to="/login">View Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Describe Section (Features) */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to get paid</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Powerful features to help you manage your business finances without the headache.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <FileText className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Professional Invoices</h3>
                <p className="text-muted-foreground">
                  Create beautiful, customized invoices that reflect your brand and impress your clients.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Automated Reminders</h3>
                <p className="text-muted-foreground">
                  Send automatic payment reminders to clients so you don't have to chase them manually.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <PieChart className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Insightful Analytics</h3>
                <p className="text-muted-foreground">
                  Track your revenue, expenses, and tax liabilities with easy-to-read charts and reports.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Online Payments</h3>
                <p className="text-muted-foreground">
                  Accept credit cards, PayPal, and bank transfers directly through your invoices.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Data</h3>
                <p className="text-muted-foreground">
                  Your data is encrypted and backed up daily. We take your security seriously.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <FileText className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Client Management</h3>
                <p className="text-muted-foreground">
                  Store client details, contact information, and billing history in one central location.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to streamline your billing?</h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Join thousands of small businesses and freelancers who trust InvoiceApp for their invoicing.
            </p>
            <Button size="lg" variant="secondary" className="text-base px-10" asChild>
              <Link to="/signup">Start Your 14-Day Free Trial</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="py-12 border-t bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="text-xl font-bold tracking-tight mb-4 block">
                InvoiceApp
              </Link>
              <p className="text-sm text-muted-foreground">
                The modern invoicing platform for small businesses and freelancers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Contact</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} InvoiceApp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
