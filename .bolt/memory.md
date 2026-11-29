# Project memory

## Product intent & audience

- Arabic-first language learning center website (clone/rebuild of lisancenter.com)
- Offers courses in English, French, and German
- Includes teacher guidance, exam preparation, educational articles
- Features: CV builder, German pathway section, placement test
- Audience: Arabic-speaking students seeking foreign language education

## Brand personality & voice

- Premium, educational, trustworthy
- Arabic-first identity with multilingual course offerings
- Professional but approachable

## Visual design & UX direction

- Palette: navy, cyan, teal, amber (amber for CTAs)
- Navy/teal primary identity; amber accent for calls to action
- Arabic-first layout (RTL expected)
- Logo: uploaded animated GIF used site-wide (header, footer, CV builder, German pathway, placement test)
- Sections: responsive navigation, hero with learning progress visual, course cards, learning methodology, article library, contact/signup CTA, footer with social/contact links, CV builder, German pathway, placement test
- Responsive mobile menu
- Fully featured, production-worthy; not cookie-cutter

## Decisions, constraints & rationale

- Built on Vite + React with Tailwind CSS, React hooks, Lucide React icons
- `@/` path alias maps to `src/`
- No extra UI/icon packages installed beyond template defaults
- Logo switched from SVG to uploaded animated GIF across all site sections
- Multi-section/page implementation includes CV builder, German pathway, placement test
- Build, type-check, and lint quality checks must pass

## Open questions & assumptions

- Exact Concept 1 layout details inferred from assistant response; original attached image not directly accessible
- RTL implementation depth (full RTL vs. Arabic content in LTR layout) not confirmed
- Whether additional pages (course detail, article detail, teacher bios) are needed beyond current sections
- Whether authentic content/copy from lisancenter.com should be used or placeholder content is acceptable
- Animated GIF logo file source/path and whether it should be optimized for web performance