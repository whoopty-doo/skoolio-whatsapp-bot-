# Verified portal integration — 2026-12-12

Sources supplied by the owner:

- Parent onboarding: https://parents.skoolio.co.za/
- Tina Cowley centre portal: https://downloads.skoolio.co.za/playsmart
- Character-video manifest behaviour: https://parents.skoolio.co.za/character-videos.mjs

## Scope

The parent page specifically guides existing Tina Cowley families. It distinguishes their existing provider login from the independent PlaySmart family account option. The centre portal is also specifically for Tina Cowley: its reading activities, centre sign-in, licence activation and conditional trial offer must not become universal PlaySmart claims.

The local `/learning-world/tina-cowley/` route owns the specialist lesson example and centre guide links. General family pages keep broad home practice messaging and include a clearly labelled Tina Cowley parent onboarding panel. Downloads and support pages separate independent family enquiries, Tina Cowley parent help, and Tina Cowley centre activation.

The supplied `#introduction` fragment is not an ID in the fetched centre HTML. The integration links to the existing `#discover` section for programme information and `#download` for setup. Trials, eligibility limits, versions, installer hashes and pricing are not copied into generic marketing pages. Portal links keep these changing details at their authoritative source. No login, trial claim, activation or account endpoint was called.

## Original assets

Downloaded unchanged from `https://downloads.skoolio.co.za/playsmart/portal/assets/` to `src/assets/playsmart/`:

| Local filename | Source filename | Use |
| --- | --- | --- |
| tina.webp | tina.webp | PlaySmart character artwork |
| pip.webp | pip.webp | PlaySmart character artwork |
| brumble.webp | brumble.webp | PlaySmart character artwork |
| klik.webp | klik.webp | PlaySmart character artwork |
| icon.webp | icon.webp | Original PlaySmart icon |
| tina-cowley.webp | centre.webp | Tina Cowley partner identity |
| lesson.webp | lesson.webp | Published example lesson, confined to the Tina Cowley route |
| arcade.webp | arcade.webp | Original background artwork; not labelled gameplay or an app screenshot |

The parent page independently displays the same named crew. Astro Image produces responsive image sizes from the local originals with lazy loading and explicit dimensions. The screenshot is presented as the source portal's published example, not as live learner data or universal programme functionality.

## Videos

Character introductions use the existing public `{character}-{en|af}.mp4` files under `https://downloads.skoolio.co.za/playsmart/portal/media/`. No videos are fetched on initial page load. Selecting a character assigns the media source; playback requires pressing play. The dialog supports language switching, Escape/close, focus restoration, error feedback and a direct-link fallback. Closing clears the video source. No third-party player or autoplay is introduced.

`src/config/portals.ts` centralises scoped URLs, asset imports, crew and English/Afrikaans copy. External portal languages and behaviour remain owned by those portals; the local website does not claim to translate them.
