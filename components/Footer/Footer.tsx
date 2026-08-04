"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import ThemeToggle from "@/components/ThemeToggle"

export default function Footer() {
 const currentYear = new Date().getFullYear()
 const { theme } = useTheme()
 const [mounted, setMounted] = useState(false)

 useEffect(() => {
   setMounted(true)
 }, [])

 return (
   <footer className="w-full border-t bg-background">
     <div className="container px-4 md:px-6 mx-auto py-12">
       <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
         {/* Company Info Section */}
         <div className="md:col-span-3">
           <div className="max-w-sm">
             <Link href="/" className="flex items-center space-x-2">
               {mounted ? (
                 <Image
                   src={theme === 'dark' ? '/svg-logos/Humanitarians_white_logo.svg' : '/svg-logos/Humanitarians_black_logo.svg'}
                   alt="HUMANITARIANS AI"
                   width={300}
                   height={67}
                   className="h-16 w-auto"
                 />
               ) : (
                 <div className="h-16 w-72 bg-muted animate-pulse rounded" />
               )}
             </Link>
             <p className="mt-4 text-sm text-muted-foreground">
               Humanitarians AI Incorporated
               <br />A 501(c)(3) nonprofit organization
               <br />State ID: 001846362 | EIN: 33-1984805
               <br />Humanitarians AI teaches what AI cannot do — and documents that learning honestly, week by week, as it happens.
             </p>
             <div className="mt-6 flex space-x-4 items-center">
               <Link href="https://www.youtube.com/@humanitariansai" className="text-sm hover:text-primary transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                   <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                   <path d="m10 15 5-3-5-3z"/>
                 </svg>
               </Link>
               <Link href="https://open.spotify.com/artist/3cj3R4pDpYQHaWx0MM2vFV" className="text-sm hover:text-primary transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                   <circle cx="12" cy="12" r="10"/>
                   <path d="M8 14.5c1.5 1 4 1 5.5 0"/>
                   <path d="M8 11c2 1 5 1 7 0"/>
                   <path d="M8.5 7.5c2.5 1 6.5 1 9 0"/>
                 </svg>
               </Link>
               <Link href="https://www.linkedin.com/company/105696953/" className="text-sm hover:text-primary transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                   <rect width="4" height="12" x="2" y="9" />
                   <circle cx="4" cy="4" r="2" />
                 </svg>
               </Link>
               <Link href="mailto:info@humanitarians.ai" className="text-sm hover:text-primary transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                   <rect width="20" height="16" x="2" y="4" rx="2" />
                   <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                 </svg>
               </Link>
               <ThemeToggle />
             </div>
           </div>
         </div>

         {/* Links Sections */}
         <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-6 gap-8">
           {/* Company */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Company</h3>
             <ul className="space-y-2">
               <li><a href="https://humanitarians.ai/about" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
               <li><a href="https://humanitarians.ai/projects" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">All Projects</a></li>
               <li><a href="https://humanitarians.ai/contact" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</a></li>
               <li><a href="https://humanitarians.ai/donate" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Donate</a></li>
             </ul>
           </div>

           {/* Programs */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Programs</h3>
             <ul className="space-y-2">
               <li><a href="https://humanitarians.ai/fellows" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Fellows Program</a></li>
               <li><a href="https://humanitarians.ai/mentors" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Mentors</a></li>
               <li><a href="https://humanitarians.ai/ai-for-good" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">AI for Good</a></li>
             </ul>
           </div>

           {/* This Site */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Directory</h3>
             <ul className="space-y-2">
               <li><Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Catalog</Link></li>
               <li><Link href="/criteria" className="text-muted-foreground hover:text-foreground transition-colors">Criteria</Link></li>
               <li><Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
               <li><Link href="/videos" className="text-muted-foreground hover:text-foreground transition-colors">Videos</Link></li>
             </ul>
           </div>

           {/* Resources */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Resources</h3>
             <ul className="space-y-2">
               <li><Link href="https://www.youtube.com/@humanitariansai" className="text-muted-foreground hover:text-foreground transition-colors">YouTube</Link></li>
               <li><Link href="https://humanitariansai.substack.com/" className="text-muted-foreground hover:text-foreground transition-colors">Substack</Link></li>
               <li><Link href="https://open.spotify.com/artist/3cj3R4pDpYQHaWx0MM2vFV" className="text-muted-foreground hover:text-foreground transition-colors">Spotify</Link></li>
               <li><Link href="https://music.apple.com/us/artist/humanitarians-ai/1781414009" className="text-muted-foreground hover:text-foreground transition-colors">Apple Music</Link></li>
               <li><Link href="https://podcast.humanitarians.ai/" className="text-muted-foreground hover:text-foreground transition-colors">Lyrical Literacy Podcast</Link></li>
               <li><Link href="https://www.musinique.com/" className="text-muted-foreground hover:text-foreground transition-colors">Musinique</Link></li>
             </ul>
           </div>

           {/* Projects */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Projects</h3>
             <ul className="space-y-2">
               <li><a href="https://humanitarians.ai/projects" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors font-medium">All Projects</a></li>
               <li><a href="http://www.skunks.ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">AI Skunkworks</a></li>
               <li><a href="https://80days.humanitarians.ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">80 Days to Stay</a></li>
               <li><a href="https://www.mutant.org" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Dayhoff</a></li>
               <li><a href="https://dewey.humanitarians.ai/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Dewey</a></li>
               <li><a href="https://www.irreducibly.xyz" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Irreducibly Human</a></li>
               <li><a href="https://madison.humanitarians.ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Madison</a></li>
               <li><a href="https://www.medhavy.com/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Medhavy</a></li>
               <li><a href="https://www.musinique.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Musinique</a></li>
               <li><a href="https://www.mycroft.biz" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Mycroft</a></li>
               <li><a href="https://popper.humanitarians.ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Popper</a></li>
               <li><a href="https://www.zebonastic.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Zebonastic</a></li>
             </ul>
           </div>

           {/* Legal & Privacy */}
           <div className="space-y-4">
             <h3 className="text-lg font-semibold">Legal & Privacy</h3>
             <ul className="space-y-2">
               <li><Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
               <li><Link href="/privacy#cookies" className="text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</Link></li>
               <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
             </ul>
           </div>
         </div>
       </div>

       {/* Privacy Policy Summary */}
       <div className="mt-12 pt-8 border-t">
         <div className="max-w-3xl mx-auto text-center">
           <p className="text-sm text-muted-foreground">
             At Humanitarians AI, we respect your privacy and are committed to protecting your personal information. We collect
             only the information necessary to provide our services. For complete details, please read our{' '}
             <Link href="/privacy" className="text-primary hover:underline">full privacy policy</Link>.
           </p>
         </div>
       </div>

       {/* Contact Information & Transparency */}
       <div className="mt-6 text-center">
         <p className="text-sm text-muted-foreground">
           <strong>Contact Us:</strong> Humanitarians AI | <a href="mailto:info@humanitarians.ai" className="text-primary hover:underline">info@humanitarians.ai</a>
         </p>
         <p className="mt-2 text-sm text-muted-foreground">
           Support our mission by <a href="https://humanitarians.ai/donate" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">donating</a> today.
           100% of all donations support our direct operational costs, including program expenses, legal fees, and staff salaries to advance our mission.
         </p>
       </div>

       {/* Copyright */}
       <div className="mt-8 text-center text-sm text-muted-foreground">
         &copy; 2024 - {currentYear} Humanitarians AI. All rights reserved.
       </div>
     </div>
   </footer>
 )
}
