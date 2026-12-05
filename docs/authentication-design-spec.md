# GoMall Merchant — Authentication Design Spec

Source of truth: Figma file `saO6kagiMfiXyXpg6M81Qu`, section `223:3720` "MERCHANT SECTION".
This document records the values taken from Figma, how each maps to code, and every deviation.

## 1. Scope

Six screens, all desktop-first at the Figma frame width of 1440px:

| Route | Figma frame | Frame size |
|---|---|---|
| `/login` | `225:15767` Login | 1440 × 1024 |
| `/signup` | `226:15883` Sign Up | 1440 × 1071 |
| `/signup/business-information` | `226:16145` Sign Up > Business Information | 1440 × 2129 |
| `/forgot-password` | `227:16450` Forgot Password | 1440 × 1024 |
| `/forgot-password/verify` | `227:16535` Check your Email | 1440 × 1024 |
| `/forgot-password/reset` | `227:16635` Create New Password | 1440 × 1024 |

Success overlay `227:16796` ("Password Reset Successful") is shown on top of
`/forgot-password/reset` after a successful reset.

Step 3 of the stepper, **Bank Informtation** (Figma spelling, reproduced verbatim), has no
frame in the file. It is rendered as a non-interactive step and is not reachable.

## 2. Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme`)
- React Router v7 (`createBrowserRouter` / `RouterProvider`)
- Axios for API access

## 3. Design tokens

All values below are read from the Figma design context, not invented.

### Colour

| Token | Value | Use |
|---|---|---|
| `primary` | `#054182` (Primary Color/600) | buttons, links, active step, focus |
| `page` | `#fcfcfc` | page background |
| `ink` | `#161616` (General/Black) | "Welcome Back!", "Welcome to GoMalL", "Tell Us About Your Business" |
| `ink-alt` | `#1b1818` | "Forgot Password", "Check your Email", "Create New Password" |
| `ink-success` | `#1a1717` (General/Secondary) | success modal heading |
| `label` | `#101928` (Grey/900) | field labels, active step labels |
| `muted` | `#6b6b6b` (sub-text-2) | subtitles, success body, OTP timer |
| `muted-alt` | `#777777` | forgot-password subtitle |
| `brown` | `#645d5d` (Office Brown/700) | "Forgot Password?", footer prompts |
| `brown-soft` | `#a29999` (Office Brown/400) | testimonial role |
| `placeholder` | `#b9b9b9` | input placeholder |
| `line` | `#e4e7ec` (Grey/200) | card border, OTP divider |
| `field` | `#d0d5dd` | input border |
| `select-field` | `#e5e7eb` | select border |
| `step` | `#98a2b3` | inactive step circle / label |
| `step-line` | `#bbbbbb` @ 40% | inactive step connector |
| `required` | `#ff383c` (accents/red) | required asterisk |
| `otp-digit` | `#161616` | OTP digits |
| `otp-box` | `#e8eaed` | OTP box border |
| `otp-caret` | `#9a9da2` | OTP caret |
| `upload-bg` | `#fafbfc` | upload box fill |
| `upload-line` | `#333333` | upload box dashed border |
| `upload-icon-bg` | `#f7f9fa` | upload icon circle fill |
| `upload-icon-line` | `#edeeef` | upload icon circle border |
| `upload-title` | `#2b2c2e` | "Upload Image" |
| `upload-hint` | `#6b6e72` | "Drag & drop your image" |
| `upload-action` | `#ff4c00` | "choose file" |
| `icon` | `#667185` | eye-slash icon fill |
| `icon-chevron` | `#4b5563` | select chevron stroke |

### Typography

Loaded from Google Fonts (Figma references the family names; font files are not extractable
through the MCP): **Inter** 400/500/600, **Be Vietnam Pro** 500/600/700, **Poppins** 500.
`Euclid Circular B` appears in the Figma text wrappers with `text-[0px]`, so it renders
nothing and is not loaded.

| Role | Spec |
|---|---|
| H1 (welcome headings) | Inter SemiBold 36px, tracking `0.5px`, `#161616`, leading normal |
| H1 alt (flow headings) | Inter Medium 36px, tracking `-1.44px`, `#1b1818`, leading `1.2` |
| Brand heading (left panel) | Inter SemiBold 46px, tracking `-0.92px`, leading `1.2`, white |
| Subtitle | Inter Regular 14px / 24px, `#6b6b6b`, centred |
| Subtitle alt (forgot) | Inter Regular 16px / 1.5, `#777` |
| Label | Inter Medium 14px / 1.45, `#101928` (16px on the long business-info labels) |
| Placeholder | Inter Regular 12px, `#b9b9b9` |
| Button | Inter SemiBold 16px / 1.45, white |
| Link | Inter Medium 14px / 1.45, `#054182`, underlined |
| Footer prompt | Inter Regular 14px / 1.45, `#645d5d` |
| Testimonial quote | Inter Regular 16px / 1.5, `rgba(255,255,255,0.9)`, width 290.405px |
| Testimonial name | Inter SemiBold 14px / 1.45, white |
| Testimonial role | Inter Regular 12px / 1.45, `#a29999` |
| OTP digit | Be Vietnam Pro Bold 38px, tracking `0.5px`, `#161616` |
| Resend | Be Vietnam Pro SemiBold 14px / 24px, `#054182` |
| OTP timer | Be Vietnam Pro Medium 14px / 24px, `#6b6b6b` |
| Go Back | Inter Medium 16px / 1.5, `#054182` (18px on Business Info) |
| Success heading | Inter Medium 26px / 32px, tracking `0.5px`, `#1a1717` |
| Success body | Inter Regular 14px / 24px, `#6b6b6b` |
| Success button | Be Vietnam Pro SemiBold 16px / 24px, white |
| Upload title | Poppins Medium 14px, `#2b2c2e` |
| Upload hint | Poppins Medium 12px / 24px, `#6b6e72` |
| Upload action | Inter Medium 12px / 24px, `#ff4c00` |
| Stepper label | Inter Medium 14px / 1.45, `#101928` active, `#98a2b3` inactive |
| Stepper number | Inter SemiBold 14px, tracking `-0.28px`, leading `1.2` (white on filled circles) |

### Layout & spacing

| Element | Spec |
|---|---|
| Left panel | 700px (Login, Forgot, OTP, Reset) / 668px (Sign Up, Business Info) |
| Left panel photo | `object-cover` full bleed, `overflow-clip` |
| Left panel overlay | `rgba(0,0,0,0.5)` on Login/Forgot/OTP/Reset, `rgba(0,0,0,0.6)` on Sign Up/Business Info |
| Logo | white PNG, 113px wide, at left 60px / top 49px |
| Brand heading block (Sign Up) | left 60px, top 49px, width 601px, logo → heading gap 56px, heading → sub gap 16px |
| Testimonial card | width 354.4px, padding 32px, radius 24px, gap 32px, top 594px (Login) |
| Testimonial shadow | `0 20px 24px rgba(0,0,0,0.1), 0 8px 8px rgba(0,0,0,0.04)` |
| Testimonial icon circle | `#054182`, 48.65px, padding 12.324px, icon 24px |
| Carousel dots | 43.6885 × 8, three r=4 dots, active `#054182`, inactive white @ 20% |
| Auth card | width 573px, padding 32px, radius 10px, border 1px `#e4e7ec`, white |
| Card inner | width 454px (509px on Business Info, padding 31px) |
| Card vertical rhythm | header → form gap 48px; inputs gap 16px; label → field gap 8px |
| Input | height 45px, border 1px `#d0d5dd`, radius 7px, padding-left 16px, padding-right 8px, padding-y 8px |
| Button | padding-x 24px, padding-y 16px, radius 8px, full width, `#054182` |
| OTP box | 70 × 70, radius 15px, border 1px `#e8eaed`, gap 16px; focused border 1.5px `#054182` |
| OTP divider | 697 × 1, `#e4e7ec`, centred so it overhangs the card |
| Stepper | circles 24px, number gap 10px, connector 70 × 1, container gap 4px, width 686px |
| Upload box | 509 × 149, radius 10px, dashed 1px `#333`, fill `#fafbfc` |
| Upload inner | width 178.087px, gap 8px, top offset 14px |
| Upload icon circle | 40 × 40, radius full, icon 16px |
| Success overlay | `rgba(0,0,0,0.5)` + `backdrop-blur(5px)`, full frame |
| Success modal | 512 × 381, radius 12px, top 301px, centred |
| Success shadow | `0 20px 24px -4px rgba(16,24,40,0.08), 0 8px 8px -4px rgba(16,24,40,0.03)` |
| Success illustration | 206 × 137.333 |
| Success inner | left 29px, top 21px, width 454px, gap 23px |

## 4. Left panel content

Three testimonial variants, all on the photo panel:

| Screens | Name | Role | Quote |
|---|---|---|---|
| Login, Sign Up, Business Info | N.K. Collections | GoMall Merchant | "GoMalL has made it easier for us to manage our store, reach more customers, and keep up with our orders. It's been a great way to grow our business online." |
| Forgot, Create New Password | Sarah Adeyemi | Business Owner, Lagos | "With GoMalL, we can showcase our products, manage orders, and connect with more customers all from one place." |
| Check your Email | David Okafor | Business Owner, Lagos | "GoMalL gives us everything we need to showcase our products, manage our store, and connect with customers. It has made selling online much simpler for our business." |

Sign Up and Business Info additionally carry the brand block: **Start Selling With GoMalL**
plus "Create your merchant account, showcase your products, and reach more customers through
GoMall."

## 5. Page copy (verbatim from Figma)

**Login** — "Welcome Back!" + 🤗 / "Log in to manage your store, products, and orders." /
label "Phone No/Email Address" / placeholder "Enter your phone no/email address" /
label "Password" / placeholder "Enter your password" / "Forgot Password?" + "Click Here" /
button "Login" / "Don't have a merchant account?" + "Create an account".

**Sign Up** — "Welcome to GoMalL" + 🤗 / "Create your merchant account and start selling your
products to customers." / placeholders "Enter your first name", "Enter your last name",
"Enter your email", "Enter your phone number", "Enter your password" (password + confirm) /
button "Continue" / "Already have an account?" + "Login".

**Business Info** — "Tell Us About Your Business" / "Provide your business details so we can
set up your store." / labels "Business Name", "CAC Registration Number", "Choose Your Store
Type", "Store Address" / placeholders "Enter your business name", "Enter your cac number",
"Select", "Enter your address" / six required uploads: "Upload Store Photo", "Upload NIN
Photo", "Upload Proof of address (Utility Bill that validate the house address)", "Upload
Brand Logo", "Upload Full CAC Document including status report", "Business Owner Photo" /
"Go Back" / button "Continue".

**Forgot Password** — "Forgot Password" / "Enter the email you used to create your account so
we can send you a code" / label "Email Address" / placeholder "Enter your email" / button
"Send Code" / "Go Back".

**Check your Email** — "Check your Email" / "We've sent a code to <email>" / four OTP boxes /
"Resend confirmation code" + "in 00:54" / button "Continue" / "Go Back".

**Create New Password** — "Create New Password" / "Enter your details to create a new
password" / labels "New Password", "Confirm Password" / placeholder "Enter your password" /
button "Create Password" / "Go Back".

**Success modal** — "Password Reset Successful" / "Your password has been reset
successfully." + "Log in with your new password to continue." / button "Login".

## 6. API integration

Base URL from `VITE_API_BASE_URL` (default `http://localhost:8000`). The FastAPI app mounts
routers without a global prefix, so paths are `/auth/...`.

| Screen action | Endpoint | Payload |
|---|---|---|
| Login submit | `POST /auth/login` | `{ email, password }` |
| Forgot "Send Code" | `POST /auth/forgot-password` | `{ email }` |
| Resend (reset flow) | `POST /auth/forgot-password` | `{ email }` — regenerates and stores a new OTP |
| Resend (signup flow) | `POST /auth/resend-otp` | `{ email }` — pending-user OTP |
| Create New Password | `POST /auth/reset-password` | `{ email, otp, new_password }` |
| Sign Up → Business Info | *(none)* | step 1 validates locally and carries state |
| Business Info "Continue" | `POST /auth/create_user` | `{ email, password, first_name, last_name, phone, address }` where `address` = Store Address |
| Verify "Continue" (signup) | `POST /auth/verify_user` | `{ email, otp }` → token pair |
| Verify "Continue" (signup, after token) | `POST /merchants/apply` | `{ store_name, contact }` using Business Name and Phone Number |
| Verify "Continue" (reset) | *(none)* | navigates to `/forgot-password/reset` |

Errors surface as inline helper text under the offending field (the Figma "Helper Text"
layers are `hidden="true"` and carry no colour, so `#ff383c` — the file's own accents/red
token — is used for both the message and the field border).

## 7. Documented deviations

1. **OTP length: 4 boxes, 6-digit backend.** Figma specifies four 70×70 boxes; `auth/route.py`
   generates a 6-digit OTP. Figma is treated as the source of truth for the visual, so the
   input renders `OTP_LENGTH = 4` boxes (`src/lib/validation.ts`). Raising it to 6 is a
   one-line change if the design is updated. This is the one place where the shipped UI cannot
   round-trip against the current backend.

2. **Business-document uploads are not sent to the backend.** The six required files have no
   matching endpoint: `POST /merchants/documents` accepts only `DocumentType.cac |
   national_id | passport`, and requires an authenticated merchant profile that does not exist
   at that point in the flow. The fields validate and hold state in the browser; the API call
   is intentionally not wired. Marked with `shortcut:` comments.

3. **Two derived SVGs.** The Figma file ships only `icon / eye-slash`; the "show password"
   state needs its open-eye counterpart. `public/assets/icon-eye.svg` is that exact asset with
   the diagonal slash path removed — the eye outline and pupil geometry are untouched. The
   inactive stepper circle is the exact Figma `Ellipse 1291` geometry with the fill swapped
   to `#98a2b3`, the grey reported by the design context. Every other icon and image in
   `public/assets/` is a verbatim Figma export.

4. **Vertical centring.** Figma positions each card at an absolute `top` inside a 1024px frame
   (Login 234px, Forgot 289px, OTP 282px, Reset 272px, Sign Up 137px, Business Info 308px).
   The implementation centres the card with flexbox instead, which lands within ~25px of the
   Figma position at 1024px height and behaves correctly at any viewport height. Fixed
   `top` values would clip on shorter screens.

5. **Responsive adaptation.** Figma contains no frames below 1440px. Below `lg` the photo
   panel is hidden and a compact white header with the logo is shown; the card fills the
   width. Colours, type, radii and spacing are unchanged.

6. **Focus rings.** Figma has no focus state. `focus:border-[#054182]` plus a 15% primary ring
   is added for keyboard visibility, using the file's own primary token.

7. **Loading state.** Not depicted in Figma. Buttons render a spinner and disable while a
   request is in flight.

8. **OTP "in 00:54"** is a snapshot of a running timer in Figma. It is implemented as a live
   60-second countdown; the resend control is disabled (opacity 50%) while it runs and enables
   at zero, matching the Figma disabled treatment.

9. **Left-panel testimonial placement.** Login/Forgot/OTP/Reset centre the card horizontally
   in the panel (Figma left 173px / right 172.6px). Sign Up places it at left 183px inside a
   601px column — a 26px rightward offset that is a Figma artefact of the column not being
   centred in the 668px panel. It is reproduced as-is.
