import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of Service — claude.humanitarians.ai",
  description: "Terms of Service for claude.humanitarians.ai, a Humanitarians AI research project.",
}

export default function TermsOfServicePage() {
  return (
    <>
      <div className="container px-4 md:px-6 mx-auto py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-sm text-muted-foreground">Last Updated: August 2026</p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
              <p>
                Welcome to claude.humanitarians.ai, a research project of Humanitarians AI Incorporated, a 501(c)(3) nonprofit organization (EIN: 33-1984805). By accessing or using our website, you agree to be bound by these Terms of Service. If you do not agree to these Terms, please do not use our website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Website Purpose</h2>
              <p>
                This website is provided for informational and research purposes. It presents the ongoing work of Humanitarians AI fellows on the problem of algorithmically discovering, ranking, auditing, and deduplicating Claude tools from the public tool ecosystem. The catalog published here reflects completed audits — each listing is signed with a commit SHA and represents a genuine install and risk-scan attempt, not an editorial opinion.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and software, is the property of Humanitarians AI Incorporated and is protected by applicable copyright laws, except where otherwise noted. Tool names and descriptions remain the property of their respective authors.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Use License</h2>
              <p>
                You are granted a limited, non-exclusive, non-transferable license to access and use our website for informational and research purposes. This license does not include:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Modifying or copying the materials for commercial redistribution</li>
                <li>Using the materials for any commercial purpose without attribution</li>
                <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
              </ul>
              <p className="mt-4">
                This license shall automatically terminate if you violate any of these restrictions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Disclaimer</h2>
              <p>
                The materials on this website are provided &ldquo;as is.&rdquo; Humanitarians AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property. Audit verdicts reflect the state of a tool at the audited commit SHA and may not reflect current tool state.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Limitations</h2>
              <p>
                In no event shall Humanitarians AI be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the materials on this website, or reliance on any audit verdict or tool recommendation published here.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. External Links</h2>
              <p>
                This website contains links to external websites and Claude tool repositories that are not provided or maintained by Humanitarians AI. Humanitarians AI does not guarantee the accuracy, relevance, or safety of any information on these external websites beyond what is documented in the published audit.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Revisions and Errata</h2>
              <p>
                Humanitarians AI may make changes to the materials contained on this website at any time without notice. Audit findings may be updated when a tool is re-audited at a new commit SHA. The SHA in each audit record indicates which version was tested.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Modifications to Terms of Service</h2>
              <p>
                Humanitarians AI may revise these Terms of Service for its website at any time without notice. By using this website, you are agreeing to be bound by the then-current version of these Terms of Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
              <p>
                These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">11. Contact</h2>
              <p>
                If you have any questions about these Terms, please contact Humanitarians AI at{" "}
                <a href="mailto:info@humanitarians.ai" className="text-primary underline hover:no-underline">
                  info@humanitarians.ai
                </a>.
              </p>
            </section>
          </div>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <Link href="/privacy" className="text-primary hover:underline">
                ← Privacy Policy
              </Link>
              <a href="mailto:info@humanitarians.ai" className="text-primary hover:underline">
                Contact Us →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
