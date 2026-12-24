import Link from 'next/link';
import { FaFacebook, FaTiktok } from 'react-icons/fa6';

import { Section } from '@/features/landing/Section';

import { Logo } from './Logo';

export const Footer = () => {
  return (
    <Section className="bg-slate-100 pb-8 pt-0">
      <footer className="">
        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

            {/* Brand */}
            <div>
              <div className="w-min ">

                <Link
                  href="/"
                  className="text-2xl font-bold"
                >
                  <Logo />
                </Link>
              </div>

              <p className="mt-3 text-sm ">
                Practice Kanji by JLPT level with quizzes,
                readings, and vocabulary.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="mb-4 font-semibold">
                Learn
              </h3>

              <ul className="space-y-2 text-sm ">
                <li>
                  <Link
                    href="/jlpt/n5/kanji"
                    className="hover:text-purple-800"
                  >
                    JLPT N5 Kanji
                  </Link>
                </li>

                <li>
                  <Link
                    href="/jlpt/n4/kanji"
                    className="hover:text-purple-800"
                  >
                    JLPT N4 Kanji
                  </Link>
                </li>

                <li>
                  <Link
                    href="/jlpt/n3/kanji"
                    className="hover:text-purple-800"
                  >
                    JLPT N3 Kanji
                  </Link>
                </li>

                <li>
                  <Link
                    href="/quiz"
                    className="hover:text-purple-800"
                  >
                    Kanji Quiz
                  </Link>
                </li>
              </ul>
            </div>

            {/* Other */}
            <div>
              <h3 className="mb-4 font-semibold">
                Resources
              </h3>

              <ul className="space-y-2 text-sm ">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-purple-800"
                  >
                    About
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#"
                    className="hover:text-purple-800"
                  >
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#"
                    className="hover:text-purple-800"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">
                Follow us on
              </h3>

              <ul className="space-y-2 text-sm ">
                <li>
                  <div className="flex items-center gap-4">
                    <a
                      href="https://www.facebook.com/profile.php?id=61597605077619"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                    >
                      <FaFacebook
                        size={26}
                        className="text-[#0866FF] hover:opacity-75"
                      />
                    </a>

                    <a
                      href="https://www.tiktok.com/@kanjigym"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                    >
                      <FaTiktok
                        size={24}
                        className="text-black hover:opacity-75"
                      />
                    </a>
                  </div>
                </li>

              </ul>
            </div>

          </div>

          {/* Bottom */}
          <div className="mt-10 border-t border-gray-500 pt-6 text-center text-sm text-gray-500">
            ©
            {' '}
            {new Date().getFullYear()}
            {' '}
            Kanji Gym. All rights reserved.
          </div>

        </div>
      </footer>
    </Section>
  );
};
