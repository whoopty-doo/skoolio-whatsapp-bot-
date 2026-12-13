# PlaySmart: home practice, connected to specialist learning

## Core sales promise

**Turn home practice into a learning adventure.**

PlaySmart brings educational fun and games into everyday home practice across learning categories. Games can be tailored to Learning World content, and home learning can be customised around a professional's teaching. Families can discover existing specialist Learning Worlds and enquire about their programmes. RunSmart professionals can discuss contributing practice games to the Arcade.

## Three customer journeys

1. **Families:** explore PlaySmart → understand home practice → discover existing Learning Worlds → enquire about a partner or family access. Avoid suggesting that a centre enrolment is required for every family Arcade player.
2. **Existing Learning Worlds and professionals:** see how tailored games extend their teaching into the home → discuss custom content and game submissions. Preserve each provider's identity, programme and enrolment relationship.
3. **Prospective Learning Worlds:** see current partners → review complementary categories → enquire with category, programme, audience and content goals → review for fit and overlap. An enquiry is not automatic acceptance or publication.

## Partner positioning

Promote Tina Cowley as the existing reading-centre Learning World. Seek complementary maths, robotics and other providers where space exists. The owner's direction is not to recruit another reading franchise. This is an application-positioning rule, not a claim about a signed exclusivity agreement or universal territorial rights. Do not imply maths or robotics partners already exist.

## Website implementation

- Homepage introduces broad home practice, tailored partner content, Tina Cowley, professional contributions and category-aware recruitment.
- PlaySmart, Parents and Learning World routes expand the same journey.
- Partnerships explains the application fit and existing reading representation.
- Educators invites discussion of custom practice content and game ideas.
- Enquiries use the supplied Skoolio email address. No checkout, submission API, instant acceptance, purchase or app installation is simulated.
- Current partners and invited categories are maintained in `src/config/learning-worlds.ts`; product capabilities, pricing and downloads remain centralised in `src/config/site.ts`.

## Evidence and limits

The owner's messages establish broad home-practice coverage, tailoring to Learning Worlds, RunSmart professional content customisation and game submissions.

Source reviewed:
- `playsmart/docs/parent-learning-world-connect-20261028.txt` and `playsmart/lib/features/platform_v3/playsmart_copy.dart`: Learning World directory, Tina Cowley enrolment and provider-specific connections.
- `playsmart/docs/online-arcade.md`: family game profiles distinct from centre students, linked-player home/centre access and Arcade practice.
- `Skooliochatbot/support_knowledge/playsmart/playsmart.home-lessons.json`: staff prepare home lessons and linked parents open assigned lessons.
- `Skooliochatbot/game-studio.js` and `game-studio-client.js`: game categories include reading, words, memory, focus, maths, logic and brain; content audiences include centres, one Learning World and public Arcade.
- `Skooliochatbot/learning-studio.js`: isolated review workspace. This does not verify self-service publishing availability for all professionals.

These files are implementation evidence, not live service acceptance checks. Professional contribution copy uses a discussion/enquiry CTA and does not promise unrestricted automatic publication. No centre directory or commercial price has been inferred. The owner-supplied portals now provide the original Tina Cowley identity and scoped parent/centre destinations; see PORTAL-ASSETS.md. Partner cards open the dedicated Tina Cowley page.

## Next commercial inputs

Verified family subscriptions and download destinations; approved partner profile assets and centre locations; professional contribution eligibility, review process and commercial terms. Those can be added without changing the main positioning.

## Approved direction: enquiry journeys

Dedicated English/Afrikaans pages now serve families (`/playsmart/`, `/parents/`), partner discovery (`/learning-world/`), professionals (`/educators/`) and prospective partners (`/partnerships/`). Copy and email draft templates live in `src/config/sales.ts`. The family pages answer centre-membership, partner relationship and getting-started questions.

The partnership category chooser includes maths, robotics, other complementary areas and reading franchise. Selecting reading explains the current partner position and replaces the partnership draft CTA with a professional-content route. Other choices add the category to an email draft. This is transparent enquiry guidance, not backend eligibility enforcement. No enquiry is sent, stored or accepted by the website. A direct email fallback remains available without JavaScript.

Homepage product cards now open product landing pages. Main navigation links directly to Learning Worlds. Existing Tina Cowley promotion stays distinct from recruitment invitations.
