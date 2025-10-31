import React from 'react';
import { Logo } from './icons/Logo';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    return (
        <footer className="brochure-section bg-slate-200 dark:bg-slate-800/50 border-t border-slate-300 dark:border-slate-700 no-print">
            <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8 xl:col-span-1">
                        <Logo className="h-10 dark:invert" />
                        <p className="text-slate-500 dark:text-slate-400 text-base">
                            Transforming WhatsApp into a powerful business command center.
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 tracking-wider uppercase">Solutions</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><a href="https://whatsform.in/marketing/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Marketing</a></li>
                                    <li><a href="https://whatsform.in/sales/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Sales</a></li>
                                    <li><a href="https://whatsform.in/support/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Support</a></li>
                                    <li><a href="https://whatsform.in/operations/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Operations</a></li>
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 tracking-wider uppercase">Company</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><a href="https://whatsform.in/about" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">About</a></li>
                                    <li><a href="https://whatsform.in/blog" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Blog</a></li>
                                    <li><a href="https://whatsform.in/contact" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Contact</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-1 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 tracking-wider uppercase">Get Started</h3>
                                 <ul className="mt-4 space-y-4">
                                    <li><a href="https://whatsform.in/signup/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Start 14-Day Trial</a></li>
                                    <li><a href="https://whatsform.in/book-demo/" target="_blank" rel="noopener noreferrer" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Book a Demo</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-300 dark:border-slate-700 pt-8">
                    <p className="text-base text-slate-500 dark:text-slate-400 xl:text-center">&copy; {new Date().getFullYear()} WhatsForm. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;