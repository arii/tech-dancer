import{A}from"./constants-CcF95rFO.js";import{n as I}from"./utils-CFeof_RB.js";/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/function x(n){return n.startsWith(`\r
`)?2:n.startsWith(`
`)?1:0}function W(n,a){return typeof a=="string"&&/^[a-z0-9]+(?:[-][a-z0-9]+)*$/.test(a)?a:(n.split("/").pop()??"").replace(/\.md$/,"")}function j(n){const a={},h=n.split(/\r?\n/),t=[{indent:-1,obj:a}];for(let s=0;s<h.length;s++){const u=h[s],e=u.trim();if(!e||e.startsWith("#"))continue;const c=u.search(/\S/);for(;t.length>1&&t[t.length-1].indent>=c;)t.pop();const g=t[t.length-1].obj;if(e.startsWith("- ")){const p=e.slice(2).trim(),l=p.indexOf(":");if(l!==-1){let o=p.slice(0,l).trim();(o.startsWith('"')&&o.endsWith('"')||o.startsWith("'")&&o.endsWith("'"))&&(o=o.slice(1,-1));const r=p.slice(l+1).trim();if(o!=="__proto__"&&o!=="constructor"&&o!=="prototype"){const k={};let f=r;r.startsWith('"')&&r.endsWith('"')||r.startsWith("'")&&r.endsWith("'")?f=r.slice(1,-1):r==="true"?f=!0:r==="false"?f=!1:!isNaN(Number(r))&&r!==""&&(f=Number(r)),k[o]=f,Array.isArray(g)&&g.push(k),t.push({indent:c+2,obj:k})}}else{let o=p;typeof o=="string"&&(o.startsWith('"')&&o.endsWith('"')||o.startsWith("'")&&o.endsWith("'"))&&(o=o.slice(1,-1)),Array.isArray(g)&&g.push(o)}continue}const w=e.indexOf(":");if(w===-1)continue;let d=e.slice(0,w).trim();if((d.startsWith('"')&&d.endsWith('"')||d.startsWith("'")&&d.endsWith("'"))&&(d=d.slice(1,-1)),d==="__proto__"||d==="constructor"||d==="prototype")continue;const i=e.slice(w+1).trim();if(!i){let p=!1;for(let o=s+1;o<h.length;o++){const r=h[o].trim();if(r&&!r.startsWith("#")){r.startsWith("- ")&&(p=!0);break}}const l=p?[]:{};Array.isArray(g)||(g[d]=l),t.push({indent:c,obj:l,key:d});continue}let m=i;i.startsWith("[")&&i.endsWith("]")?m=i.slice(1,-1).split(",").map(p=>{let l=p.trim();return(l.startsWith('"')&&l.endsWith('"')||l.startsWith("'")&&l.endsWith("'"))&&(l=l.slice(1,-1)),l}).filter(Boolean):i==="true"?m=!0:i==="false"?m=!1:!isNaN(Number(i))&&i!==""&&!i.includes("-")&&!i.includes(":")?m=Number(i):(i.startsWith('"')&&i.endsWith('"')||i.startsWith("'")&&i.endsWith("'"))&&(m=i.slice(1,-1)),Array.isArray(g)||(g[d]=m)}return a}function D(n){if(!n||typeof n!="string"||!n.startsWith("---"))return{data:{},content:n||""};const a=x(n.slice(3));if(a===0)return{data:{},content:n};const h=3+a,t=n.slice(h).match(/(?:^|\r?\n)---(?:\r?\n|$)/);if(!t||t.index===void 0)return{data:{},content:n};const s=h+t.index,u=n.slice(h,s).trim(),e=n.slice(s+t[0].length);try{const c=j(u);return{data:c&&typeof c=="object"?c:{},content:e}}catch(c){return console.error("Error parsing frontmatter:",c),{data:{},content:e}}}/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/function z(n){if(typeof n!="string")return;const a=n.toLowerCase();return["published","draft","planned"].includes(a)?a:void 0}function C(n){if(!(n===""||n===void 0||n===null))return typeof n!="string"?n:n.startsWith("/")&&!n.startsWith(A)?`${A}${n}`:n}const M=`---
type: post
draft: true
status: draft
title: "Coming Soon: WCS Competition Data Scraper"
date: "2026-04-18"
author: "Ariel Anders"
category: "Resources"
excerpt: "Announcing a new tool for a clearer way to look at West Coast Swing competition results."
image: "/assets/posts/competition-data-thumb.svg"
tags:
  - competition
  - metrics
  - data-science
  - wcs
---

<Notice type="info">
**Technical Notes: Data Research**
A careful, respectful way to use public scoring data to analyze progression and judging consistency.
</Notice>

## A Clearer Look at a Subjective Sport

In West Coast Swing, we are judged by humans. Humans are great, but results can vary from heat to heat. While one event result only tells part of the story, looking at scores across multiple events can reveal helpful patterns about how you're progressing and how different panels see your dancing.

I'm building the **WCS Competition Data Scraper**, a tool that makes competition results easier to understand.

### Core Philosophy

The goal of this project isn't to rank dancers, but to provide tools for self-improvement and to understand how competition scoring works.

- **Anonymous data collection:** The tool focuses on trends and overall patterns. No individual dancer names are stored in our public datasets.
- **Respectful approach:** We use public competition data that has already been published. Our tool is built to be a good citizen of the web.
- **Privacy focus:** All raw data is processed securely and we discard individual records once we've extracted the big picture.

### What the tool will show

Once launched, the lab will feature:

#### How judging can differ across panels

This helps you see how consistent judging is across different events. It can help you understand which aspects of your dance resonate with different judging styles.

#### Compare your results to the field

Instead of just looking at your final placement, we look at how you did compared to the middle of the pack. This helps you see how you performed relative to the overall strength of the heat.

_Stay tuned for the official release in the DevAI Portfolio._
`,O=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),B=`---
type: post
draft: true
status: draft
title: "Comprehensive Financial Strategy Guide for Dancers"
date: "2026-04-18"
author: "Ariel Anders"
category: "Travel"
excerpt: "Financial literacy for dancers: maximizing travel perks while maintaining a responsible lifestyle."
image: ""
tags:
  - financial-literacy
  - travel-hacking
  - wcs
---

<Notice type="info">
**Technical Notes: Financial Planning**
Drafting a practical travel-hacking strategy specifically for WCS dancers to make the lifestyle sustainable.
</Notice>

## The Problem: WCS Travel is Expensive

Attending West Coast Swing events is one of the most rewarding parts of the dance lifestyle, but it can also be a significant financial burden. Between event passes, flights, hotels, and workshops, the costs add up quickly.

I am currently drafting a **Comprehensive Financial Strategy Guide** specifically tailored for the active WCS dancer.

### What's Coming

This guide will move beyond basic "saving tips" and look at the dance journey as a logistics challenge.

#### Budget Planning

How to forecast your yearly dance expenses and set aside a “Dance Fund” that protects your long-term financial health.

#### Credit Card Strategy

How I stack status with travel cards. I'll explain why I use the Amex Platinum and Hyatt cards to secure late checkouts and airport lounge access.

#### Cost Saving Tips

Strategies for finding the best flight deals, managing group housing, and making the most of early-bird registration windows.

### Timeline for Release

The full guide is undergoing final review and will be available in the coming weeks. My goal is to help you build a sustainable financial foundation that allows for more dancing and less stress.

<Notice type="info">
Staying in the game is how your dancing improves. Financial stability is the foundation of that longevity.
</Notice>
`,F=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),R=`---
type: post
title: "Halloween costumes you can dance in"
date: "2026-04-18"
author: "Ariel Anders"
category: "Gear"
excerpt: "Easiest DIY pumpkin costume: orange outfit + pumpkin headband + stick-on jack-o’-lantern face. No sewing, no felt cutting, still cute enough for Halloween dancing."
seoDescription: "Easiest DIY pumpkin costume: orange outfit, pumpkin headband, and a stick-on jack-o’-lantern face. No sewing or felt cutting, still cute for Halloween dancing."
image: "/images/gear/sketches/assembly-guide.webp"
imageAlt: "A dancer's guide to a DIY pumpkin costume, showing an orange outfit base, a pumpkin headband, and adhesive felt face stickers."
tags:
  - fashion
  - halloween
  - wcs
affiliateIds:
  - "pumpkin-headbands"
  - "pumpkin-stickers"
imageFit: contain
---

## Functional Theming for Halloween Social Dancing

This DIY pumpkin costume goes on in two minutes, moves with you, and breathes on a crowded floor. This DIY pumpkin costume formula assembles in two minutes. Just an orange base, a headband, and stickers. It's lightweight, breathable, and lets you focus on social dancing while looking festive.

### The 2-Minute Costume Formula

<grid cols="{{ base: 1, md: 3 }}" gap="{6}">

<stack gap="{4}" padding="{4}">

**1. Orange Base (BYO)**

![A bright orange, moisture-wicking athletic jumpsuit that provides full range of motion and breathability for crowded social dance floors.](/images/gear/sketches/assembly-guide.webp)

Start with a comfortable orange dress, shirt, jumpsuit, or matching athletic set. Choose a breathable fabric like cotton or moisture-wicking tech wear that handles sweat well on the social floor.

</stack>

<stack gap="{4}" padding="{4}">

**2. Pumpkin Headband**

![A lightweight, plush pumpkin hat headband with a green stem and a friendly jack-o'-lantern face, designed to stay secure and comfortable during high-energy spins.](/images/gear/sketches/pumpkin-headbands.webp)

A lightweight headband or small pumpkin hat gives you the pumpkin silhouette instantly. Secure it with bobby pins to keep it in place during high-speed spins and double turns.

</stack>

<stack gap="{4}" padding="{4}">

**3. Felt Face Stickers**

![A set of pre-cut, matte black felt adhesive stickers in various geometric eye, nose, and mouth shapes to create a custom jack-o'-lantern face.](/images/gear/sketches/pumpkin-stickers.webp)

Use large, pre-cut adhesive felt stickers to assemble a jack-o’-lantern face on your torso in seconds. Start with the eyes, add the nose, and place the mouth last.

</stack>

</grid>

### How to Assemble:
1. **Put on your orange outfit first** to avoid stretching or distorting the face placement.
2. **Add the pumpkin headband**, securing it with bobby pins if you plan on fast spins or double turns.
3. **Apply the adhesive felt stickers** directly to your torso to create the jack-o'-lantern face. Keep the face large and centered so it reads clearly in photos. For rib-knit or heavily textured fabrics, a tiny dab of fabric glue can provide extra insurance.

### Dance-Friendly Costume Checklist

* **Breathable Fabric:** Choose an orange base that handles sweat well, like cotton or moisture-wicking tech wear.
* **Secure Headband:** Use bobby pins if necessary to keep the hat/headband in place during high-speed spins.
* **Sticker Security:** Press firmly on the felt stickers.
* **Unrestricted Frame:** Ensure you can raise your arms into a dance frame without the outfit pulling or the stickers popping off.
* **Clear Visibility:** Keeping the "face" on your torso ensures you don't have anything obstructing your vision while navigating a crowded social dance floor.


<notice type='affiliate' id='pumpkin-headbands'></notice>
<notice type='affiliate' id='pumpkin-stickers'></notice>

Disclosure: As an Amazon Associate, I may earn from qualifying purchases.
`,E=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),H=`---
type: post
title: "Make Any Shoe a Dance Shoe"
date: "2026-04-18"
author: "Ariel Anders"
category: "Gear"
excerpt: "Turn your favorite sneakers or flats into dance shoes with adhesive suede. A DIY modification that improves spins, reduces joint strain, and survives long social dance weekends."
seoDescription: "Turn sneakers or flats into dance shoes with adhesive suede. A DIY change that improves spins, reduces joint strain, and survives long social dance weekends."
image: "/images/gear/diy/hero.webp"
affiliateIds:
  - suede-sheets
tags:
  - diy
  - wcs
---

## Why I Modify My Own Dance Shoes

Dedicated dance shoes are often expensive and lack the ergonomic support of modern athletic footwear. If you're looking for the best sneakers for West Coast Swing, my preferred solution is to build them yourself. Upgrading high-comfort athletic shoes with industrial-strength adhesive suede gives you control over comfort, aesthetics, and floor feel.

The key to a successful conversion is understanding floor friction. Standard athletic soles grip the wood, which can wreak havoc on your knees during multiple spins. By applying chrome leather—the industry standard for dance suede—directly to the pivot points of your sneakers, you get the perfect balance of slip and grip. Proper sole prep is crucial here. Rough up the rubber surface and use an industrial adhesive like contact cement, or the suede peels off halfway through your first Jack & Jill.

Predictable traction is the foundation of safe social dancing. The goal is not maximum grip, but a controlled balance between friction and glide. If you're dancing indoors, you need a shoe that allows controlled rotation. Too much grip can be just as dangerous as too little, especially during spins and turns.

## The Problem With Ballroom Floors

### Inconsistent Traction Is Hard on Your Joints

Hotel ballroom floors, convention centers, and social dance venues rarely offer a consistent dancing surface. Floors range from slippery "slip-and-slides" to sticky surfaces that feel like flypaper. When the floor conditions change unexpectedly, your knees and ankles absorb the cost.

<Notice type="info">
**Technical Takeaway:**
- **Peak Torque Capping:** Suede acts as a mechanical fuse, limiting the maximum rotational force transmitted to your knees.
- **Surface Normalization:** The fibrous nap of the suede adapts to varying floor textures, creating a uniform movement profile.
- **Glide-to-Grip Ratio:** Optimized for the low-friction transitions required in West Coast Swing and Ballroom.
</Notice>

## Why Suede Works: The Physics of Traction

Ballroom and social dance shoes have used suede soles for decades because they provide a consistent balance between grip and glide. Athletic rubber grips aggressively and strains joints during spins; suede creates controlled slip for predictable rotation and reduced torque on your knees.

## Why I Skip Spot Stickers

### The Problem With Ball-Only Traction Patches

While "ball-of-foot" stickers or Bloch-style stickers are popular, I advise against them for high-intensity social dancing. Inconsistent friction profiles—where the ball glides but the rubber heel catches—create a "tripping" hazard during rolling footwork. Furthermore, localized patches are prone to peeling under the high shear forces of torque during a long weekend.

## My Preferred Solution: Full-Sole Suede Coverage

Choosing the right pattern is critical for your safety and long-term movement quality.

### Coverage Option Comparison

![Suede Coverage Comparison](/images/gear/diy/suede-coverage-comparison.svg)

| Option | Pros | Cons |
| :--- | :--- | :--- |
| **Ball Only** | Maximum spin speed; minimal material. | Limited braking control; unstable on sticky floors; peeling under torque. |
| **Split Coverage** | Better stopping power; some rotational assistance. | Can catch during rolling footwork; creates multiple friction zones. |
| **Full Coverage (Recommended)** | Uniform traction profile; predictable movement; best long-term durability; most comfortable. | Requires precision trimming and slightly more material. |

Full coverage has proven the most reliable option during long convention weekends and all-night social dances.

## Required Gear

| Item | Purpose |
| :--- | :--- |
| **[Adhesive suede sheets](/gear/2026-04-12-suede-shoe-diy)** | Creates dance sole |
| **Isopropyl alcohol** | Surface preparation |
| **Scissors or X-Acto knife** | Cutting |
| **Marker or pen** | Tracing |
| **Optional suede brush** | Maintenance |

## Step-by-Step Tutorial

### 1. Clean the Sole
Remove dirt and oils from the rubber sole. Use isopropyl alcohol and let it dry completely. Chemical preparation is essential for a long-lasting bond.

![Cleaning shoe sole](/images/gear/diy/step1-clean.svg)

### 2. Trace the Shoe
Place the shoe sole-down on the backing paper of the suede sheet. Trace the outline carefully.

![Tracing suede outline](/images/gear/diy/step2-trace.svg)

### 3. Cut Inside the Line
Cut the suede sheet. **Important:** Cut approximately 1–2 mm inside the traced outline.

<Notice type="warning">
**Technical Note:** Trimming the suede slightly smaller than the sole prevents the exposed edges from catching on the floor—the primary cause of peeling and adhesive failure.
</Notice>

![Cutting suede sheet](/images/gear/diy/step3-cut.svg)

### 4. Apply the Suede
Peel the backing paper gradually. Apply from toe to heel, pushing out air bubbles and pressing firmly as you go.

![Applying suede](/images/gear/diy/step4-apply.svg)

### 5. Let It Cure
Wait 24 hours for the adhesive to fully bond. Avoid testing the shoes early, as this can weaken the initial cure.

![Curing process](/images/gear/diy/step5-cure.svg)

## Long-Term Performance: Real-World Results

I tested this modification extensively in high-demand environments. In my experience:
- **Survived Major Conventions:** Successfully navigated 4-day events with continuous dancing.
- **8+ Hour Socials:** Maintained consistent traction without edge lifting during all-night sets.
- **Multiple Years of Use:** With occasional maintenance, a single application can last through several seasons of regular dancing.
- **Consistent Traction:** Provides a predictable movement profile across various floor conditions, from hotel ballrooms to studio wood.

## Maintenance and Repairs

### Restoring Traction
Over time, dust and floor wax can compress the suede fibers. Use a [dance shoe suede sole brush](/gear/2026-04-12-suede-shoe-diy) to raise the nap and refresh the glide characteristics after long weekends or heavy use. To keep your dance shoes fresh across multi-day events, see our guide on how to [combat dance shoe odor with electric dryers](/blog/2026-06-01-shoe-care-modification).

### Repairing Minor Peeling
Instead of replacing the entire sheet, apply a drop of Shoe Goo or superglue to any lifted edges and clamp until cured.

## Final Verdict

If you already own a comfortable pair of sneakers or flats, adding adhesive suede is often a better solution than purchasing dedicated dance shoes. The modification is inexpensive, durable, and provides a predictable friction profile across a wide range of ballroom and social dance floors.

## Frequently Asked Questions

### How durable are adhesive suede sheets?
Suede sheets typically last for several months of regular dancing, depending on the floor type. They perform best on smooth wooden or dedicated dance floors. Save suede for the dance floor — concrete, wet floors, and anything outside the ballroom destroy it. Change out of your dance shoes before using the restroom or taking the elevator (you never know what is on the floor).

### How do I remove them?
If you need to replace the sheets or return the shoes to everyday use, peel them off slowly. Rubbing alcohol or an adhesive remover like Goo Gone removes any residual adhesive.

### What is the best material for DIY dance shoe soles?
Chrome leather, also known as industrial-strength adhesive suede, is the industry standard for dance shoe modification. It provides the ideal balance of slip and grip on wooden ballroom floors to protect your joints during spins.

### What kind of glue is used for dance shoe soles?
For DIY conversions, use industrial contact cement or high-grade adhesive backing that comes pre-applied to suede sheets. Sand and rough up the rubber sole first so the adhesive bonds permanently.

<Notice type="related">
Breaking in a new pair for your next convention? The [Ultimate West Coast Swing Event Survival Guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide) covers everything else on your packing list.
</Notice>
`,G=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})),N=`---
type: post
draft: false
status: published
title: "Why the Tier System Decides WCS Finals"
date: "2026-04-18"
author: "Ariel Anders"
category: "Guide"
excerpt: "A data-driven look at the WSDC points system, the 'Tier 3 Sweet Spot', and why survival math is the hardest part of West Coast Swing."
image: "/assets/posts/competition-data-thumb.svg"
imageAlt: "A technical visualization showing the WSDC Tier structure and round requirements, illustrating why the jump from Tier 3 to Tier 4 is the biggest hurdle for competitive dancers."
imageFit: "contain"
tags:
  - research
  - wcs
  - competition
---

## The Reality of WCS Finals

In West Coast Swing, the margin between making a final and being the "first alternate" is razor-thin. But it's not just about how you dance; it's about the **math of the Tier system**.

The World Swing Dance Council (WSDC) defines Tiers based on the number of unique competitors. These Tiers determine both the points awarded and the number of rounds you must survive.

### The Competition Funnel: Survive the Rounds

As the number of competitors grows, so does the complexity of the tournament. The "survival math" changes dramatically once you hit Tier 4.

\`\`\`mermaid
graph TD
    subgraph "Tier 3 (20-39 Dancers)"
        T3A[Prelims] --> T3B[Finals: 10-12 Dancers]
        style T3B fill:#00cfff,stroke:#00cfff,color:#000
    end

    subgraph "Tier 4 (40-79 Dancers)"
        T4A[Prelims] --> T4B[Semifinals]
        T4B --> T4C[Finals: 12-15 Dancers]
        style T4C fill:#00cfff,stroke:#00cfff,color:#000
    end
\`\`\`

In a Tier 3 event, you only have to beat roughly 50-60% of the field once to make finals. In Tier 4, you have to beat the field in Prelims, and then beat a *filtered* field of semi-finalists just to get a chance to place.

### The "Tier 3 Sweet Spot"

For many dancers, Tier 3 is the "Sweet Spot." It offers the best ratio of points-potential to effort.

| Tier | Competitors | Rounds | Points for 1st | Points for 5th | Points for 10th |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Tier 1 | 5-10 | 1 | 3 | 0 | 0 |
| Tier 2 | 11-19 | 1-2 | 6 | 1 | 0 |
| **Tier 3** | **20-39** | **2** | **10** | **2** | **1** |
| Tier 4 | 40-79 | 3 | 15 | 6 | 1 |
| Tier 5 | 80-129 | 3-4 | 20 | 10 | 2 |

**Why Tier 3 is better than Tier 4 for progress:**
1. **Fewer Rounds:** You only need to be "on" for two dances (Prelims and Finals). Tier 4 requires a Semifinal round, which adds fatigue and another opportunity for a bad draw or a single mistake to knock you out.
2. **Probability:** In Tier 3, with 20 dancers, 10 make finals. Your odds are 50%. In Tier 4, with 79 dancers, only 12-15 make finals. Your odds drop to ~18%.
3. **The Bubble:** Because the field is smaller, the "noise" of judging has less impact.

### Strategic Event Selection

If you are hunting for points to move up a division, bigger isn't always better. A massive Tier 5 event like *The Open* or *Wild Wild West* is a "grind" where even elite dancers can get stuck in the "Semis Bubble."

\`\`\`mermaid
graph LR
    A[Small Local Event] --> B{Strategy?}
    B -->|Tier 2| C[Low Points / Easy Final]
    B -->|Tier 3| D[The Sweet Spot: 10pts / 2 Rounds]
    B -->|Tier 4+| E[High Variance / The Grind]
    style D fill:#00cfff,stroke:#00cfff,color:#000
\`\`\`

### Looking at the Big Picture

See also: [WSDC Points Tier Calculation & Scoring Explained](/blog/2026-06-16-wsdc-points-tier-calculation).

I'm building tools in the [DevAI Portfolio](/research) to normalize these results. By tracking whether you are consistently making Semis in Tier 4 or placing in Tier 3, we can see a much more reliable picture of your improvement than a single "No Recall" at a major event.

Let the math inform your expectations. If you made the Semis at a Tier 4 event, you are likely an "above-average" dancer who just got caught in the survival math.
`,L=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),U=`---
type: post
title: "The WCS Travel Pack"
date: "2026-04-19"
updated: "2026-11-21"
excerpt: "A practical packing checklist for West Coast Swing weekends, covering shoes, earplugs, layers, recovery, hygiene, and travel tech."
category: "Travel"
tags: ["guide", "travel", "gear"]
image: "/assets/home/wcs-travel-pack.webp"
imageAlt: "A flat-lay of WCS travel essentials including dance shoes, earplugs, and a travel steamer."
imageFit: contain
author: "Ariel Anders"
affiliateIds:
  - "loop-experience"
  - "portable-steamer"
  - "jbl-flip-6"
  - "portable-charger"
---

> Here is a practical packing checklist for a smoother West Coast Swing weekend, based on common dancer pain points: sore feet, loud ballrooms, sweaty workshops, cold hotel spaces, and late-night social dancing.

For organization strategy once the bag is packed — bundle methods, wrinkle-free outfits, travel-sized essentials — see [Event Travel & Packing](/blog/2026-06-01-event-travel-packing), or generate a custom list with the [WCS competition travel checklist](/wcs-navigator).

## Footwear & Shoe Care
- **At least two pairs of dance shoes:** Rotating your shoes once or twice a day gives your feet a "change of scenery" and prevents intense soreness from pressure points. Suede-soled shoes (like Latin practice heels or practice sandals) are standard.
- **Suede shoe brush:** Helpful for cleaning off dirt and restoring grip if the ballroom floor gets slick or dusty.
- **Shoe glue:** For emergency repairs if a sole starts peeling mid-event.
- **Friction protection:** Blister care pads, athletic tape, or friction-reducing sticks. If you wear open-toed dance sandals, bringing sock-length nylons can prevent strap friction and blisters.
- **Baking soda or baby powder:** To dry out damp shoes and eliminate odor after hours of dancing.

![A portable electric shoe dryer with two heating arms extending upwards, designed to fit into dance shoes to remove moisture and odor after a long social dancing session.](/images/gear/sketches/shoe-dryer-and-deodorizer-enhanced-deodorising-boot-dryer-with-timer-s.webp)

<notice type="affiliate" id="shoe-dryer"></notice>

## Apparel (The Sweat & Temperature Strategy)
- **10 to 15 shirts:** Many dancers find they sweat much more than expected. Plan on bringing extra t-shirts for classes and workshops, and changing into fresh, nice shirts for social dancing. Darker or busy patterned shirts are often helpful because they hide underarm sweat patches.
- **Synthetic pants/trousers:** Stretchy slacks or synthetic dress pants drape nicely, free your leg movement, and pack easily. Avoid heavy denim jeans—they can trap heat, restrict motion, and take too long to dry if you need to wash them.
- **A warm hoodie or light jacket:** Ballrooms are often heavily air-conditioned and can be cold during workshops, competitions, or whenever you are sitting still.
- **Double your socks and underwear:** Plan on showering and changing 2 to 3 times a day (after daytime workshops, before evening social dancing, etc.).
- **Travel laundry detergent sheets:** Synthetic activewear can easily be washed in your hotel sink and will dry overnight if you run low on clean clothes.

![A set of three grey compression packing cubes of varying sizes, shown partially filled with folded dance apparel to demonstrate space-saving efficiency for event travel.](/images/gear/sketches/compression-cubes.webp)

<notice type="affiliate" id="compression-cubes"></notice>
<notice type="affiliate" id="portable-steamer"></notice>

## Ballroom Bag (On-the-Floor Essentials)
Keep a small backpack or messenger bag with you in the ballroom to keep essentials within reach:
- **A small sweat towel:** Useful for wiping down your face and arms between dances.
- **A handheld fan:** A battery-powered fan or a manual folding fan is helpful for cooling down on the sidelines.
- **High-fidelity earplugs:** Ballroom sound systems can be loud. Dampening earplugs (like Loop Experience 2) protect your hearing while still letting you hear the music and talk to your partners.

<notice type="affiliate" id="loop-experience"></notice>

- **Reusable water bottle & electrolyte packets:** Powdered mixes (like Liquid I.V.) help prevent muscle cramps and dehydration from hours of active sweating.

![A slim, black bounce-free running belt with a zippered expandable pouch, designed to discreetly hold a phone, keys, and cash under a dance shirt.](/images/gear/sketches/fanny-pack.webp)

<notice type="affiliate" id="running-belt"></notice>

## Hygiene & Close-Connection Etiquette
- **Deodorant / Antiperspirant:** WCS is an intimate, close-proximity partner dance. Use a strong combination of both and reapply often.
- **Breath mints or gum:** Keep your breath fresh throughout long nights.
- **Hand sanitizer:** Keep a travel-sized bottle in your bag and sanitize your hands every few dances to avoid getting sick.

## Recovery & Downtime
- **A swimsuit:** Early morning hot tub/jacuzzi hangouts are a common social tradition at swing events and can be a great way to soothe aching muscles.
- **A lacrosse ball or hollow foam roller:** Useful for rolling out tight arches, calves, and lower back muscles.
- **Pain relievers:** Standard over-the-counter anti-inflammatories (like ibuprofen or paracetamol) for sore joints and sleep-deprivation headaches.
- **Protein bars & quick snacks:** Keep nuts, fruit, or protein bars in your room and bag. You may get hungry at 3:00 AM when hotel restaurants are closed.

![A high-density black foam roller with a textured surface, positioned as a critical tool for rolling out tight calves and arches after 12+ hours on the dance floor.](/images/gear/sketches/foam-roller.webp)

<notice type="affiliate" id="foam-roller"></notice>

## Daytime Sleep Gear (Circadian Sleep)
Because social dancing often runs until 4:00 AM or 5:00 AM, many dancers find they need to sleep while the sun is up:
- **A contoured sleep mask:** Often helpful to block out bright morning sunlight.
- **Silencing earplugs:** To block out daytime hotel hallway noise and roommates moving around.
- **Clothes pins or binder clips:** A great travel hack to clamp the hotel's blackout curtains completely shut and block annoying light leaks.

## Travel Tech & Practice

Pack around what you need to charge, listen to, and record. A smaller kit is easier to carry between the hotel room, workshops, and socials.

### Power and Cables
- **Power bank:** Charge the bank and your devices before leaving the room. Check that its ports and output suit the phone or speaker you plan to charge. Capacity is only part of the choice; connector compatibility and charging speed matter too.
- **Charging cables:** Bring a cable for each connector your devices actually use. A multi-connector cable can reduce clutter, but check whether it supports charging multiple devices at once rather than assuming every plug works simultaneously. Test the kit together before the trip.
- **Emergency utility kit:** Pack a few safety pins, a travel sewing kit, and spare earring back stoppers in case of a wardrobe malfunction.

<notice type="affiliate" id="portable-charger"></notice>

### Music and Recording
- **Portable speaker:** Useful for small practice sessions away from the ballroom. Keep the volume appropriate for the space and respect hotel quiet hours. For solo video review, headphones may be all you need.
- **Phone and compact tripod:** Record a practice run so you can review it later. Frame both dancers from head to foot, keep the tripod out of the dance path, and check the shot before starting. Ask your partner before recording and follow the event's recording rules.
- **Review with a purpose:** Pick one part of the run to check, such as timing or whether both partners stay in frame, instead of collecting clips you never revisit.

<notice type="affiliate" id="jbl-flip-6"></notice>
`,q=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),J=`---
type: post
draft: true
title: "BoomTick and B\\\\: Rhythmic Architecture of WCS"
date: "2026-05-06"
author: "Ariel Anders"
category: "Opinion"
excerpt: "Exploring the legacy of Skippy Blair, the Universal Unit System, and why the B\\\\ logo represents the soul of syncopated movement."
image: "/assets/posts/boomtick-and-b-thumb.svg"
---

## Welcome to BoomTick.blog: The Pulse of the Music

In music, they call it the backbeat. In West Coast Swing, we call it home.

To understand the fundamental rhythm of this dance, you must look beyond doubles and triple steps. It’s about how we inhabit the space between the notes. That’s the foundation of BoomTick.blog.

## The Anatomy of the Rhythm

To understand the dance, you have to understand the pulse:

- The "Boom": This is the downbeat (1, 3, 5, 7). It’s the bass drum, the floor, and the foundation. In our dance, the "Boom" is where we find our grounding. It’s the "hook" in the handhold and the "pin" in the connection. It’s the moment we drop our level to give our partner a "tell" that something big is coming.
- The "Tick": This is the upbeat (2, 4, 6, 8). It’s the snare, the "high" sound, and the finish line. It’s where we strike our triples and hit our anchors. The "Tick" is the exclamation point at the end of the pattern.

## The Logo: B\\

The logo is a piece of rhythmic shorthand derived from Blair’s [Universal Unit System (UUS)](https://www.worldsdc.com/special-recognition/skippy-blair/).

### The Dot (•) Decoded

In UUS notation, symbols dictate the distribution of weight. While a forward slash (/) represents a non-weight change (a touch, tap, or hold), the dot (•) signifies a full weight change (a step). It is the visual representation of committing your weight into the floor.

### B\\ — The Boom-Step

The B\\ stands for the 'Boom-Step.' It represents that specific moment where the music hits a heavy 'Boom' (Beat 1), and you decisively take that first step, committing your weight and initiating the momentum of the pattern.

It symbolizes the three pillars of modern WCS:

1. Choice: Intentionality over habit.
2. Connection: Committing weight to create a grounded partnership.
3. Momentum: The physical drive to move through the music.

## Visual Rhythmic Aids

To better visualize how the Universal Unit System maps to our fundamental patterns, here is a representation of the notation for common 6-beat and 8-beat structures:

**6-Beat Pattern (e.g., Sugar Push, Left Side Pass)**

\`\`\`text
Beat: | 1 | 2 | 3 & 4 | 5 & 6 |
UUS:  | • | • | •   • | •   • |
\`\`\`

_(Note: In UUS, a smaller dot would be used for the '&' count between beats, but standard dots represent the weight changes here for simplicity.)_

**8-Beat Pattern (e.g., Whip)**

\`\`\`text
Beat: | 1 | 2 | 3 & 4 | 5 | 6 | 7 & 8 |
UUS:  | • | • | •   • | • | • | •   • |
\`\`\`

These simple dots (•) and slashes (/)—if we were to substitute a touch for a step—give dancers a clear, visual map of weight transfer that reads at a glance.

This intersection of technical structure and creative expression is why I dance. Learn more about [author Ariel Anders' dance and engineering background](/about), explore our [personalized WCS Navigator schedule planner](/wcs-navigator), or browse our [West Coast Swing apparel and gear collection](/gear).

## Visual Identity: The Accessible Victorian

The aesthetic of BoomTick.blog is as intentional as a well-timed anchor. We’ve developed the **"Accessible Victorian"** design language—a blend of San Francisco’s architectural heritage and modern accessibility standards.

This design uses a palette of high-contrast teals, corals, and plums, ensuring that every insight is easy to read regardless of your device. Professional-grade research should be accurate, beautiful, and inclusive.

## Sources

- [World Swing Dance Council - Skippy Blair](https://www.worldsdc.com/special-recognition/skippy-blair/)
- [Wikipedia - Skippy Blair](https://en.wikipedia.org/wiki/Skippy_Blair)
- [Universal Unit System Overview](https://www.eijkhout.net/ftb/Music/unit.html)
- [West Coast Swing Foundation Patterns - Skippy Blair (YouTube)](https://www.youtube.com/watch?v=QzGuTBoUamE&t=335)
`,V=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})),Y=`---
type: post
title: "Event Travel & Packing"
date: "2026-06-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "Build your ultimate convention packing checklist with these organizers and garment care essentials for out-of-town West Coast Swing events."
image: "/images/gear/sketches/compression-cubes.webp"
imageAlt: "A set of navy blue compression packing cubes with mesh tops and double-zipper systems, shown compressing stacked clothing to minimize suitcase volume."
imageFit: "contain"
affiliateIds:
  - "compression-cubes"
  - "travel-bottles"
  - "portable-steamer"
tags:
  - "travel"
  - "packing"
  - "organization"
---

## The Convention Packing Checklist

Travel conventions can be stressful, but an organized bag makes a world of difference. These packing essentials help you maximize suitcase space and keep your dance clothes looking their best. Before heading to the airport, generate your [WCS competition travel checklist](/wcs-navigator) and browse our [curated gear essentials](/gear).

## Smart Packing Strategies

Navigating a hotel weekend means packing for multiple scenarios: daytime workshop schedules, evening competitions, and late-night socials. To minimize suitcase volume, prioritize wrinkle-resistant fabrics. For your competition attire, a compact travel garment bag keeps your lines crisp. Pack the invisible essentials: hydration multipliers for your water bottle and high-fidelity earplugs for late-night jam circles — the full item checklist is [The WCS Travel Pack](/blog/2026-04-19-practical-tools-essentials).

### Space-Saving Organization
Standard folding often leaves gaps in your luggage. Instead, try the "bundle" method or use high-quality compression cubes. These cubes allow you to group outfits by day or performance type, making it easy to find exactly what you need while keeping the rest packed. If you are preparing footwear for event ballrooms, see our [DIY suede dance shoe modification guide](/blog/2026-04-18-make-shoe-dance).

<notice type="affiliate" id="compression-cubes"></notice>

### Travel-Sized Essentials
Decant into leak-proof silicone containers that meet TSA regulations. Labeling each bottle ensures you won't mix up your hair gel with your face wash during a quick costume change. Learn how to [combat dance shoe odor with electric dryers](/blog/2026-06-01-shoe-care-modification) during multi-day weekend events.

![Four multi-colored, leak-proof silicone travel bottles with labeled flip-top caps, designed for TSA-compliant storage of liquids.](/images/gear/sketches/leak-proof-refillable-silicone-travel-bottles-3oz-travel-size-containe.webp)

<notice type="affiliate" id="travel-bottles"></notice>

## Maintaining Your Performance Gear

### Wrinkle-Free Outfits
A portable garment steamer fits in your bag and freshens shirts and dresses in minutes — arrive wrinkle-free.

![A lightweight, handheld white garment steamer with an ergonomic handle and a visible water reservoir, used for refreshing dance competition attire.](/images/gear/sketches/travel-steamer.webp)

<notice type="affiliate" id="portable-steamer"></notice>

### Steaming vs. Folding
| Care Method | Best For | Considerations |
| :--- | :--- | :--- |
| **Steaming** | Delicate fabrics, competition wear | Requires bringing a portable steamer |
| **Folding** | Practice wear, casual outfits | Use compression cubes to minimize wrinkles |

<Notice type="related">
For the full weekend playbook beyond packing, see the [Ultimate West Coast Swing Event Survival Guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide).
</Notice>
`,K=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),$=`---
type: post
title: "General Health & Home Care for Dancers"
date: "2026-06-01"
author: "Ariel Anders"
category: "Guide"
excerpt: "Master your post-event recovery routine with targeted foam-rolling techniques, muscle maintenance, and self-care strategies for the active West Coast Swing dancer."
seoDescription: "Post-event recovery for WCS dancers: foam-rolling, muscle maintenance, and self-care strategies to bounce back after long competition weekends."
image: "/images/gear/sketches/foam-roller.webp"
imageAlt: "A technical sketch of a high-density foam roller used for dancer recovery."
imageFit: "contain"
tags:
  - "health"
  - "recovery"
  - "maintenance"
  - "foam-rolling"
  - "self-care"
affiliateIds:
  - "foam-roller"
  - "liquid-iv"
  - "epsom-salt"
  - "hypervolt"
  - "pedialyte"
---

## Post-Event Recovery & Maintenance

Recovery is just as important as practice. After a long weekend of dancing on hard ballroom floors, your muscles need targeted attention to prevent injury, reduce soreness, and maintain the flexibility required for high-level West Coast Swing.

### Muscle Recovery & Myofascial Release

Dancing for three days straight puts immense strain on your lower body, increasing the risk of repetitive stress issues like plantar fasciitis. To ease post-dance soreness and maintain calf mobility, integrate dynamic stretching before your daytime heats. Back in the hotel room, use a dense massage ball on your arches and a travel-friendly foam roller to release tension in your IT band, quads, and hamstrings before you go to sleep.

A high-density foam roller is an essential tool for any dancer's home recovery kit. It uses your own body weight to perform deep tissue massage, easing post-dance soreness and helping tired tissues recover.

#### Targeted Foam-Rolling Techniques

For West Coast Swing dancers, the primary focus should be on the posterior chain and the muscles responsible for stabilization and explosive movement.

#### 1. Calves (Gastrocnemius & Soleus)

\`\`\`mermaid
graph TD
    subgraph Form Guide: Calves
    S[Start: Seated, hands behind for support] --> R[Place roller under ankles]
    R --> L[Lift hips to apply weight]
    L --> M[Roll slowly ankle to below knee]
    M --> P[Pause on tight spots 30s]
    end
\`\`\`

Dancers spend significant time on their toes. Place the roller under your ankles and slowly roll up toward the knee. To increase pressure, cross one leg over the other.

#### 2. IT Band

\`\`\`mermaid
graph TD
    subgraph Form Guide: IT Band
    S[Start: Lie on side, bottom elbow support] --> R[Place roller just below hip]
    R --> T[Top leg crossed in front for balance]
    T --> M[Roll hip to just above knee]
    M --> P[Maintain core tension]
    end
\`\`\`

The Iliotibial band runs along the outside of the thigh. This is often a sensitive area for dancers due to the lateral movements in WCS. Lie on your side with the roller just below the hip and roll down to just above the knee.

#### 3. Quads

\`\`\`mermaid
graph TD
    subgraph Form Guide: Quads
    S[Start: Lie face down, forearms support] --> R[Place roller under mid-thighs]
    R --> M[Roll from hip to above knee]
    M --> C[Keep back flat, core engaged]
    C --> P[Hold trigger points 20s]
    end
\`\`\`

Lie face down with the roller under your thighs. Roll from the hips down to the tops of the knees. Focus on any "trigger points" or particularly tight spots by holding the position for 20-30 seconds.

<notice type="affiliate" id="foam-roller"></notice>

#### Percussive Therapy

While foam rolling is excellent for large muscle groups, percussive therapy offers a more targeted approach. A massage gun like the Hypervolt uses rapid, concentrated pulses to reach deep into muscle tissue, improving range of motion and accelerating recovery after intense social dancing.

<notice type="affiliate" id="hypervolt"></notice>

### The Post-Event Recovery Workflow

Consistency is key to effective recovery. Following a structured workflow after a social dance or a full event weekend can significantly reduce your post-event fatigue.

\`\`\`mermaid
graph LR
    A[End of Social] --> B[Hydrate]
    B --> C[Cool Down Stretch]
    C --> D[Foam Roll]
    D --> E[Epsom Salt]
    E --> F[Sleep]
\`\`\`

### Chemical Recovery: Hydration & Nutrition

During a convention, it's easy to fall into a cycle of caffeine and adrenaline. To recover properly, you must replenish electrolytes.

<notice type="affiliate" id="liquid-iv"></notice>

I recommend using a hydration multiplier like Liquid I.V. before bed and immediately upon waking. This helps combat the dehydration that leads to muscle cramping and the "swung over" feeling many dancers experience on Monday morning.

#### Hydration & Electrolytes

Water alone isn't always enough to recover from hours on the dance floor. Rehydration packets like Pedialyte are formulated with a precise balance of sugar and electrolytes to help you rehydrate faster than sports drinks or water alone, making them an essential part of your "Monday morning" recovery kit.

<notice type="affiliate" id="pedialyte"></notice>

### Soothing the Inflammation

End with a warm soak. Magnesium absorption through the skin can help relax muscles and improve sleep quality.

<notice type="affiliate" id="epsom-salt"></notice>

Add a generous amount of Epsom salts to a warm bath. The magnesium sulfate helps pull toxins from the muscles and reduces swelling in the feet and ankles—the true heroes of every dance weekend.

## Frequently Asked Questions

### How should dancers recover after a multi-day convention?
Dancers should implement a targeted recovery routine: dynamic stretching to ease post-dance soreness, plus massage-ball and foam-roller work on the arches, IT band, quads, and hamstrings before sleep.

### How do you prevent foot pain from social dancing?
Prevent foot pain by wearing ergonomic footwear, utilizing shock-absorbing insoles, and prioritizing myofascial release. Rolling your arches on a massage ball before sleep reduces the risk of repetitive stress issues like plantar fasciitis.

<Notice type="related">
Want the full convention playbook to go with your recovery routine? See the [Ultimate West Coast Swing Event Survival Guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide).
</Notice>
`,Q=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),X=`---
type: post
title: "Outdoor Dancing Gear"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "Gear specifically suited for outdoor events, festivals, or warm-weather dancing."
image: "/images/gear/sketches/fanny-pack.webp"
imageAlt: "Minimalist ink-style sketch of a slim, low-profile fanny pack, emphasizing its lightweight and non-intrusive design for active use."
imageFit: "contain"
affiliateIds:
  - "running-belt"
  - "sunscreen"
  - "visor"
tags:
  - "outdoor"
  - "summer"
  - "gear"
  - "travel"
---

Dancing outdoors brings its own set of challenges, from sun exposure to keeping your valuables secure while you're active. Here’s the essential gear for your next outdoor festival or warm-weather social.

## Keep Your Valuables Safe

A slim fanny pack or running belt keeps your phone, keys, and cash secure and stays out of your way while you dance.

![Ultra-light, bounce-free slim running belt designed for keys and phone, featuring a low-profile silhouette that stays secure on the social floor and fits discreetly under clothing.](/images/gear/amazon/ushake-slim-running-belt-ultra-light-bounce-free-waist-pouch-fitness-w.jpg)

<notice type="affiliate" id="running-belt"></notice>

## Sun Protection is Non-Negotiable

If you're dancing under the sun, SPF 50 sunscreen and a good visor are essential to prevent burns and keep the sun out of your eyes so you can focus on your partner.

![Ergonomic performance visor providing sun protection while maintaining visibility and breathability for outdoor social dancing.](/images/gear/sketches/visor.webp)

<notice type="affiliate" id="sunscreen"></notice>

<notice type="affiliate" id="visor"></notice>
`,Z=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),ee=`---
type: post
title: "Power & Charging Essentials"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "On-the-go backup power sources for phones, speakers, and event accessories."
image: "/images/gear/sketches/short-multi-charging-cable-3a-3pack-multiple-usb-fast-charger-cable-fo.webp"
affiliateIds:
  - "portable-charger"
  - "charging-cables"
tags:
  - "tech"
  - "travel"
  - "power"
---

Long days at conventions mean your devices will likely run out of juice before the social dancing even starts. Keep your phone and speakers powered up with these charging essentials.

## Stay Charged All Weekend
A high-capacity portable power bank from Anker keeps you going when you're away from a wall outlet for 12+ hours.


## Fast and Flexible Charging
Multi-charging cables allow you to charge multiple devices at once with high-speed 3A charging, reducing the number of cords you need to pack.

<notice type="affiliate" id="charging-cables" />

## Choosing the Right Capacity
When selecting a power bank, a higher mAh capacity (e.g., 20,000mAh) is ideal for weekend-long events where wall outlets are scarce, providing multiple full charges for your phone and accessories.
`,ne=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),te=`---
type: post
title: "Practice & Review Tech"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "Electronics and tools for listening to music, rehearsing, or recording practice runs."
image: "/images/gear/sketches/ue-wonderboom.webp"
affiliateIds:
  - "portable-speaker"
  - "tripod"
tags:
  - "tech"
  - "practice"
---

Improving your dance requires consistent practice and review. These tech tools make it easier to rehearse anywhere and analyze your movement.

## Music on the Go
A reliable, portable Bluetooth speaker is essential for hotel room practices or outdoor meetups. The UE Wonderboom 4 offers great sound in a compact, durable package.




## Record Your Progress
Record your sessions so you can see what to fix. A compact travel tripod allows you to easily film your practice sessions or competition heats for later review.

<notice type="affiliate" id="tripod" />

## Recommended Setup
For the best recording angle, place your tripod at chest height and position it near a corner of the floor. This minimizes obstruction while capturing the full scope of your movement.
`,ae=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),oe=`---
type: post
title: "Practice & Social Dance Apparel"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "Functional dance wear, breathable layers, and styling basics for your next West Coast Swing practice or social."
image: "/images/gear/sketches/mesh-fishnet-top.webp"
imageFit: "contain"

affiliateIds:
  - "sports-crop-tops"
  - "fishnet-tights"
  - "mesh-fishnet-top"
  - "reflective-crop-tops"
tags:
  - "fashion"
  - "apparel"
  - "practice"
---

## Building Your Social Dance Wardrobe

Functional dance wear should be comfortable, breathable, and stylish. If you're figuring out what to wear to your first WCS social, these non-merch basics are perfect for layering and creating your own unique look on the floor. Explore our full [curated social dance apparel and gear](/gear) catalog or check out our [lead and follow switch dynamics](/gear/2024-06-01-love-neon-switch-shirt) collection.

![Crop Top](/images/gear/amazon/floerns-women-s-casual-reflective-short-sleeve-round-neck-crop-tops-t.jpg)

### Breathable Basics
Crop tops are a favorite for a reason—they're lightweight and keep you cool during intense workshops.

<notice type="affiliate" id="reflective-crop-tops" />

### Layering with Style
Mesh and fishnet tops add texture to your outfit while letting heat escape, while fishnet tights provide a classic dance look.

<notice type="affiliate" id="mesh-fishnet-top" />
<notice type="affiliate" id="fishnet-tights" />

> Convention ballrooms are notoriously temperature-variable. Always start with a breathable base layer (like a crop top) and bring a light, easily removable over-layer (like a mesh top or light jacket) to adjust as you warm up.
`,ie=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})),re=`---
type: post
title: "How to Combat Smelly Dance Shoes"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "Stop masking odors and start eliminating them. Why an electric shoe dryer has proven to be the most effective tool in my gear bag."
image: "/images/gear/sketches/shoe-dryer-and-deodorizer-enhanced-deodorising-boot-dryer-with-timer-s.webp"
imageAlt: "A minimalist sketch of an electric shoe dryer with a timer control unit, highlighting its portability for dance travel."
imageFit: "contain"
affiliateIds: ["shoe-dryer"]
tags:
  - "shoes"
  - "maintenance"
  - "hygiene"
---

## Eliminating Dance Shoe Odor

Your shoes are your most important piece of equipment, but they are also the most prone to developing that dreaded funk. For years, I tried almost every remedy in the book: foot powders, deodorizing sprays, and even stuffing dryer sheets into my shoes after a long night of social dancing.

While some of these provided temporary relief, none addressed the root cause: deep-seated moisture buildup in the footbed. When sweat gets trapped inside your shoes during a multi-day event, it creates the perfect environment for microbial growth. An electric shoe dryer forces warm air through the material, stopping that growth before it starts. Pair this daily drying routine with proper suede brushing to keep the soles clean, and wear sweat-wicking socks to protect the interior lining.


### The Science of the Stink
The odor is the bacteria that thrive in the warm, damp environment inside your shoes — not the sweat itself. When you dance for hours, your shoes become a petri dish. Dry them completely before the next session — the bacteria keep multiplying in trapped moisture, and the smell gets harder to manage.

![A pair of black strappy ballroom dance shoes, which can trap moisture and bacteria during long social dancing sessions.](/images/gear/amazon/hxyoo-ballroom-dance-shoes-boots-for-women-salsa-latin-wedding-party-2.jpg)
<Text variant="mono" size="micro" color="dim" uppercase textAlign="center" display="block" marginTop={-6} marginBottom={12}>Equipment Hygiene</Text>

### Why the Electric Shoe Dryer is My Top Choice
After experimenting with many different methods, an electric shoe dryer and deodorizer worked best. Passive drying can take days (especially in humid hotel rooms); an electric dryer uses gentle heat and airflow to pull moisture out of the deep foam and fabric layers of your dance shoes.

![Portable electric shoe dryer showing the two heating elements and the wired timer control unit.](/images/gear/amazon/shoe-dryer-and-deodorizer-enhanced-deodorising-boot-dryer-with-timer-s.jpg)
<Text variant="mono" size="micro" color="dim" uppercase textAlign="center" display="block" marginTop={-6} marginBottom={12}>Portable Maintenance Gear</Text>

In my experience, using a dryer for just 30-60 minutes after a dance session makes a world of difference:

- **Complete Moisture Removal:** It reaches areas air-drying misses, ensuring the shoes are bone-dry by morning.
- **Bacterial Prevention:** By eliminating the damp environment, you address the root cause of the odor before it can start.
- **Preserving Your Investment:** Constant moisture breaks down the materials of your shoes faster. Keeping them dry significantly extends their lifespan.
- **Freshness for Multi-Day Events:** A dryer ensures every day starts with a fresh pair.


If you are looking for a reliable way to maintain your gear and your hygiene during long dance weekends, these have been the best investments I've made for my gear bag. Check out our [curated West Coast Swing gear directory](/gear) for more recommendations.

For additional footwear maintenance, use a [dance shoe suede sole brush](/gear/2026-04-12-suede-shoe-diy) to restore traction on compressed nap, or review our [custom adhesive suede shoe modification](/blog/2026-04-18-make-shoe-dance) tutorial. For complete event preparation, see our [WCS competition travel checklist](/blog/2026-06-01-event-travel-packing).

<notice type="affiliate" id="shoe-dryer"></notice>

## Frequently Asked Questions

### How do you get the smell out of dance shoes?
The most effective method is using a portable electric shoe dryer immediately after dancing. This eliminates the deep-seated moisture in the footbed and stops microbial growth before it starts, rather than just masking the odor with powders or sprays.

### Can you wash suede sole dance shoes?
Keep suede soles out of water. To clean them, use a wire suede brush to remove dirt and restore the nap of the leather. Keep moisture restricted to the interior lining.
`,se=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})),le=`---
type: post
title: "Theme Wear, Costumes & Accessories"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "Accessories and props curated for themed social dance nights (e.g., Space/Alien, Glow)."
image: "/images/gear/sketches/glow_suspenders.webp"
imageAlt: "Vibrant neon LED suspenders pulsing with electric blue light on a dark dance floor."
seoTitle: "West Coast Swing Theme Wear & Costumes | BoomTick"
seoDescription: "Find accessories and props for themed West Coast Swing socials, including space and glow parties."
affiliateIds:
  - "alien-mask"
  - "green-bodysuit"
  - "light-up-suspenders"
tags:
  - "fashion"
  - "costumes"
  - "themes"
imageFit: contain
---

<Notice type="info">

**Creative Styling Concept:** Focus on materials that react to event lighting. Holographic finishes, reflective fabrics, and LED accents ensure your movement is visible and dynamic during late-night social sets.

</Notice>

Theme nights are a staple of West Coast Swing conventions. From "Galactic" to "Glow Night," having the right accessories makes your outfit stand out on a budget.

## Galactic & Space Themes

<Box marginY={10}>
<Grid cols={{ base: 1, md: 2 }} gap={8}>

<Stack gap={3}>

![Electric neon green bodysuit with a high-shine holographic finish that shifts color under rhythmic dance floor lighting.](/images/gear/sketches/green-bodysuit.webp)

<Text variant="mono" size="micro" color="dim" align="center" uppercase tracking="widest">Holographic Bodysuit</Text>

</Stack>

<Stack gap={3}>

![Hyper-realistic silver metallic alien mask featuring oversized obsidian-gloss eyes that catch every laser flash.](/images/gear/sketches/alien-mask.webp)

<Text variant="mono" size="micro" color="dim" align="center" uppercase tracking="widest">Metallic Alien Mask</Text>

</Stack>

</Grid>
</Box>

Commit to the alien look with a full-body spandex suit and a latex mask.

<notice type="affiliate" id="green-bodysuit" />
<notice type="affiliate" id="alien-mask" />


## Glow Nights

![Vibrant neon LED suspenders that pulse with electric blue light, perfect for cutting through the darkness of a late-night social dance.](/images/gear/sketches/glow_suspenders.webp)

Light up the dance floor with LED suspenders. These are a favorite for late-night social dancing when the main lights go down.

<notice type="affiliate" id="light-up-suspenders" />
`,ce=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=`---
type: post
title: "WCS Essentials (Local & Travel)"
date: "2026-06-01"
author: "Ariel Anders"
category: "Gear"
excerpt: "High-priority essentials to bring to any West Coast Swing event, whether local or out-of-town."
image: "/images/gear/sketches/loop-earplugs.webp"
imageAlt: "A hand-drawn sketch of a pair of blue Loop earplugs on a sketchbook page, showing their circular design and silicone tips."
affiliateIds:
  - "rave-fan"
  - "loop-experience"
tags:
  - "essentials"
  - "gear"
  - "wcs"
---

Whether you're heading to a local social or traveling across the country for a convention, these items are high-priority essentials for any West Coast Swing dancer. For event planning, try our [interactive WCS Navigator event planner](/wcs-navigator) and browse our [essential West Coast Swing gear collection](/gear).

![A hand-drawn sketch of a large holographic rave fan with black bamboo ribs, shown both folded and fully open with a vibrant rainbow pattern, alongside its blue carrying pouch.](/images/gear/sketches/zolee-large-rave-folding-hand-fan-with-bamboo-ribs-for-men-women-chine.webp)

## Stay Cool on the Floor
Crowded dance floors can get incredibly hot. A large folding fan cools you down (and your partners) between songs.

<notice type="affiliate" id="rave-fan" />

## Protect Your Hearing
Ballroom sound systems are often cranked up to high volumes. High-fidelity earplugs let you enjoy the music at full volume and wake up without ringing ears. They lower the decibels while preserving the clarity of the music and conversation.

<notice type="affiliate" id="loop-experience" />

## Last Minute Checklist
* Extra socks
* Blister kit / bandaids
* Mints or gum
* Deodorant
* Refillable water bottle

For a full breakdown of out-of-town preparation, read our [WCS competition travel checklist](/blog/2026-06-01-event-travel-packing) and our [DIY suede dance shoe modification guide](/blog/2026-04-18-make-shoe-dance).
`,he=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})),ue=`---
type: post
title: "The Ultimate West Coast Swing Event Survival Guide"
seoTitle: "The Ultimate West Coast Swing Event Survival Guide"
date: "2026-06-15"
author: "Ariel Anders"
category: "Travel"
excerpt: "Your hub for mastering West Coast Swing conventions: from packing essentials and DIY dance shoes to recovery routines and understanding WSDC points calculation."
image: "/assets/home/wcs-travel-pack.webp"
tags:
  - travel
  - wcs
  - events
  - guide
---

Multi-day West Coast Swing events are a marathon. Between daytime workshops, Jack & Jill competitions, and social dancing until 4 AM, you need stamina, preparation, and the right gear. Whether you're heading to Boogie by the Bay or Capital Swing, here are the core resources to help you survive the weekend.

## 1. The WCS Travel Pack

A well-packed bag is the foundation of a successful event.

→ **[The WCS Travel Pack](/blog/2026-04-19-practical-tools-essentials)** covers shoes, earplugs, layers, recovery tools, and travel tech.

## 2. Upgrading Your Footwear

You will be spending hours on your feet. If you want the comfort of your favorite sneakers with the performance of dedicated dance shoes, a DIY modification is often the best path.

→ **[Make Any Shoe a Dance Shoe (DIY Suede Tutorial)](/blog/2026-04-18-make-shoe-dance)**

## 3. Post-Event Recovery

Dancing all night takes a toll. You need a targeted recovery strategy to survive a weekend event (and the days that follow).

→ **[General Health & Home Care for Dancers](/blog/2026-06-01-general-health-home-care)**

## 4. WSDC Points and Scoring

If you are competing, understanding how the World Swing Dance Council points system works is crucial for tracking your progress. → **[WSDC Points by Tier](/blog/2026-06-16-wsdc-points-tier-calculation)**
`,ge=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),pe=`---
type: post
title: "WSDC Points by Tier"
date: "2026-06-16"
author: "Ariel Anders"
category: "Guide"
excerpt: "See how WSDC Jack & Jill points are awarded by tier and placement, why partners can earn different points, and when to move up a division."
image: "/assets/home/wcs-travel-pack.webp"
tags:
  - wcs
  - competition
  - scoring
  - wsdc
---

Your World Swing Dance Council (WSDC) points come from two numbers: your final placement and the number of unique competitors in your role and division. Count leaders and followers separately. Partners can finish in the same place and earn different points.

## How Scoring Works in Prelims

Before you can earn points, you have to make the finals. In preliminary rounds, judges use a callback system evaluating timing, technique, and teamwork. Instead of assigning a numerical score, judges vote "Yes", "Alternate", or "No" for each competitor. Earn enough "Yes" votes, and you move on to the next round.

## WSDC points by tier and placement

This is Chart 5 of the [2026 WSDC Registry Event Rules (PDF)](https://www.worldsdc.com/wp-content/uploads/2026/03/Revised-WSDC-Registry-Event-Rules-Updated-Jan172026-V2026.1B.pdf#page=17). At least five unique leaders and five unique followers must make finals for the division to award points. The [WSDC rules page](https://worldsdc.com/rules/) also lists a 2027 draft; the table below uses the effective 2026 rules.

| Tier | Entries per role | 1st | 2nd | 3rd | 4th | 5th | Remaining finalists |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | 5–10 | 3 | 2 | 1 | 0 | 0 | 0 |
| 2 | 11–19 | 6 | 4 | 3 | 2 | 1 | 0 |
| 3 | 20–39 | 10 | 8 | 6 | 4 | 2 | 1 each, 6th–10th |
| 4 | 40–79 | 15 | 12 | 10 | 8 | 6 | 1 each, 6th–12th |
| 5 | 80–129 | 20 | 16 | 14 | 12 | 10 | 2 each, 6th–15th |
| 6 | 130+ | 25 | 22 | 18 | 15 | 12 | 2 each, 6th–15th |

### Worked scoring examples

- **Same couple, different tiers:** A Novice final has 35 leaders entered and 45 followers entered. Second place pays the leader 8 points (Tier 3) and the follower 12 points (Tier 4).
- **A final without points:** With 14 entries in your role, you are in Tier 2. Fifth place earns 1 point; sixth earns none.
- **Moving up after an event:** If you have 24 Novice points as a follower and win a Tier 2 final in that role, the win adds 6 points. At 30, you must enter Intermediate as a follower the next time you compete.

## When you may or must move up

Use the points for the role you plan to dance, not your combined leader and follower total. The skill-level thresholds below come from Chart 3 and the Champions eligibility rule in the same WSDC rules.

| Move from → to | May move up at | Must move up at |
| --- | --- | --- |
| Novice → Intermediate | 16 Novice points | 30 Novice points or 1 Intermediate point |
| Intermediate → Advanced | 30 Intermediate points | 45 Intermediate points or 1 Advanced point |
| Advanced → All Star | 60 Advanced points | 90 Advanced points or 1 All Star point |
| All Star → Champion | 150 All Star points or 1 Champion point | 225 All Star points or 10 Champion points |

The Champion thresholds apply when the event offers a WSDC Champion Jack & Jill. The rules also cover combined All Star/Champion contests and secondary-role exceptions. Check the [Points Registry](https://worldsdc.com/registry/) before registering. Strictly Swing and Pro-Am results do not count toward this Jack & Jill chart.

<!-- TODO(author): Add verified WSDC #21613 points history if you want to share it. -->

## Related Reading

Read [Why Finals Are Hard](/blog/2026-04-18-why-finals-are-hard) to see how field size affects callbacks, or use [WCS Navigator event planner](/wcs-navigator) to plan a weekend around contests and workshops.

## Frequently Asked Questions

### How are WSDC points calculated?
Find the row for the number of entrants in your role and division, then read across to your final placement.

### Do Strictly Swing points count toward Jack & Jill advancement?
No — they don't count toward Jack & Jill advancement.

<Notice type="related">
Chasing points at your next event? Read the [Ultimate West Coast Swing Event Survival Guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide) before you go.
</Notice>
`,me=Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})),fe=`---
type: post
title: "Building the Ultimate Renter-Friendly West Coast Swing Practice Space"
seoTitle: "Home Practice Space | West Coast Swing Guide | BoomTick"
date: "2026-06-20"
author: "Ariel Anders"
category: "Guide"
excerpt: "Learn how to build a renter-friendly WCS practice space at home using drywall-safe, stick-on mirrors to easily drill basics and check styling."
image: "/assets/blog/wcs-practice-space-mirrors.jpeg"
imageAlt: "Illustrated drawing of Ariel in a West Coast Swing home practice space with stick-on wall mirrors"
imageFit: "cover"
imagePosition: "top"
affiliateIds:
  - "stick-on-mirrors"
tags:
  - practice
  - wcs
  - home studio
---

Practicing West Coast Swing at home usually means dodging furniture and guessing what your footwork actually looks like. I finally decided to upgrade my home office and workout space into a proper practice area, and the secret turned out to be surprisingly simple: stick-on mirrors.

I picked up a pack of 20 mirror panels from Amazon ([you can find the exact ones here](/gear/2026-06-20-stick-on-mirrors)), and they completely transformed the room. For drilling basics or checking styling, these beat an expensive studio mirror.

![West Coast Swing Practice in front of Stick-On Mirrors](/assets/blog/practice_mirror.gif)

## Why These Mirrors Work for Home Studios

The biggest hurdle with installing large mirrors is usually the mounting process, especially if you want to protect your drywall. These panels bypass that completely. They are incredibly lightweight and mount with adhesive alone — no drilling, no anchors, no holes in your drywall. The installation and removal process is fast and entirely drywall-safe, making it a solid setup for any home practice space.

![Stick-on Mirrors Architectural Sketch and Installation](/images/gear/sketches/stick-on-mirrors.jpeg)

## Shatterproof and Versatile

Shatterproof, so you can practice right next to your desk and dumbbell rack — an accidental collision is a bump, not a disaster. The pack of 20 panels gave me plenty of coverage to see my full body for dance drills, and I even had a few left over that I used to line the inside of my cabinet.

Having a dedicated visual feedback setup makes a clear difference in how efficiently you can practice away from the studio.
`,ye=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})),be=`---
type: post
title: "My Favorite Credit Cards for Hyatt-Hosted West Coast Swing Events"
seoTitle: "Best Credit Cards for Hyatt Dance Weekends | BoomTick"
seoDescription: "How two Chase cards, one $95 and one $795, cover hotel bills at Hyatt-hosted West Coast Swing dance weekends."
date: "2026-10-22"
author: "Ariel Anders"
category: "Travel"
excerpt: "How two Chase cards, one $95 and one $795, cover the hotel bill at Hyatt-hosted dance weekends."
image: "/assets/blog/hyatt-regency-orange-county.jpg"
imageAlt: "Hyatt Regency Orange County at dusk — the Jack & Jill O'Rama event hotel in Garden Grove"
imageFit: "cover"
imagePosition: "center"
tags:
  - "travel"
  - "credit-cards"
  - "hyatt"
  - "wcs"
  - "hotel-rewards"
---

This post is about one cost: the hotel at Hyatt-hosted West Coast Swing events. The event pass is rarely the expensive part of a dance weekend. The three or four hotel nights are — and you want to be in the event hotel, not driving across town at 3 a.m. after social dancing. Two cards cover the Hyatt nights:

- **World of Hyatt Credit Card ($95/year).** An anniversary free night at a Category 1–4 Hyatt, every year. Used at an event hotel, that night is usually worth more than the fee.
- **Chase Sapphire Reserve ($795/year).** The premium card that earns flexible points which transfer 1:1 to World of Hyatt.

## WCS Events Hosted at Hyatts

Hyatt hotels currently host these WCS events:

| Event | Event hotel | Where |
| --- | --- | --- |
| Jack & Jill O'Rama (JJorama) | Hyatt Regency Orange County | Garden Grove, CA |
| Boogie by the Bay | Hyatt Regency San Francisco Airport | Burlingame, CA |
| Swingtacular: The Galactic Open | Hyatt Regency San Francisco Airport | Burlingame, CA |
| Swing City Chicago | Hyatt Regency Schaumburg | Schaumburg, IL |
| MADjam | Hyatt Regency Reston | Reston, VA |
| Easter Swing | Hyatt Regency Bellevue | Bellevue, WA |

Always confirm the current hotel on the event's own page before counting on points or a certificate there.

## World of Hyatt Card ($95/yr)

![World of Hyatt Credit Card and Chase Sapphire Reserve](/assets/blog/hyatt-and-sapphire-reserve-cards.jpg)

*The World of Hyatt Credit Card and Chase Sapphire Reserve.*

- **Annual fee:** $95.
- **Anniversary free night:** one free night a year at any Category 1–4 Hyatt.
- **A second free night** after spending $15,000 on the card in a calendar year.
- **Status:** automatic Discoverist status while the card is open, plus 5 tier-qualifying night credits a year — and 2 more per $5,000 spent.
- **Earning at Hyatt:** up to 9 points per $1 — 4 bonus points from the card on top of member base points — plus bonus categories like dining and transit.
- **No foreign transaction fees.**

**How I use it:** Hyatt stays go on this card, and I time the anniversary night to an event weekend. Line up an event for the certificate before it expires.

**[World of Hyatt Credit Card — Official Application & Terms](https://creditcards.chase.com/travel-credit-cards/world-of-hyatt-credit-card)**

## Chase Sapphire Reserve ($795/yr)

The Reserve's standard annual fee is $795. I keep it for Hyatt, because its points transfer 1:1 to the World of Hyatt program.

- **$300 annual travel credit**, applied automatically to a broad range of travel purchases — no portal booking, no activation. Event travel triggers it on its own.
- **Earning:** 10 points per $1 on hotels and car rentals purchased through Chase Travel, 3 per $1 on other travel and dining — the categories a dance weekend actually runs through.
- **Flexibility:** the same points transfer 1:1 to World of Hyatt and airline partners.

**[Earn bonus points with Sapphire Reserve® or Sapphire Preferred® — apply here](https://www.referyourchasecard.com/19y/K7GDL8QMKO)** — I can be rewarded if you apply here and are approved for either card.

## Booking Strategy & Tips

- **Book on points when cash rates spike.** Event weekends compress demand into one property, so cash rates jump — exactly when a category-based award chart favors you.
- **Anchor with the free night.** Use the Hyatt card's anniversary certificate for one night and points for the rest; a four-night weekend can drop to a fraction of its cash price.
- **Pay cash costs with the right card.** Paid Hyatt stays go on the Hyatt card for its bonus earning; flights, dining, and other travel go on the Reserve, earning the points that become next event's Hyatt points.
- **Events move.** The Hyatt advantage lasts only while your events stay in Hyatts. Verify the venue each year; spend points on hotels your events still use.
- **Award space isn't guaranteed.** Certificates cover Category 1–4 only, and event blocks sell out. Book early.
- *Coming next: Is Hyatt Globalist status actually worth it? I held Globalist for a few years, initially qualifying through a work promotion that granted it for 20 nights. The follow-up post runs the real numbers to see if it's worth it for dancers.*

*Disclosure: This post contains credit card referral links. If you apply through these links, I may earn bonus points or a referral credit at no extra cost to you. Card terms, fees, welcome offers, and transfer rates change frequently; confirm current details directly with Chase and Hyatt before applying. This article reflects the author's personal use and terms; it is not financial advice.*

`,ve=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})),we=`---
type: post
title: "The Heart Rate Monitor Behind My Remote Workouts"
seoTitle: "Heart Rate Monitor for Remote Training | BoomTick"
date: "2026-11-04"
author: "Ariel Anders"
category: "Gear"
excerpt: "I train over Zoom with a personal trainer, and he can't see my effort through the camera, so I stream my heart rate to him live. Here's the chest strap that makes it work."
seoDescription: "I train over Zoom and my trainer can’t see my effort on camera, so I stream my heart rate to him live. Here’s the chest strap that makes it work."
image: "/assets/blog/hrm-dashboard-hero.png"
imageAlt: "HRM dashboard showing live heart rate zones during a remote workout"
imageFit: "cover"
imagePosition: "top"
affiliateIds:
  - "magene-h64"
tags:
  - gear
  - fitness
---

I do my workouts over Zoom with a personal trainer. He can't see my effort through the camera, so I built a dashboard that streams my heart rate to him in real time: [arii.github.io/hrm](https://arii.github.io/hrm/).

The hardware side is a chest strap. I use the Magene H64 — it speaks the standard Bluetooth Heart Rate Profile, which is all the dashboard needs. Any compliant monitor works (Polar, Garmin, Wahoo), but the Magene costs a fraction of those.

<notice type="affiliate" id="magene-h64" />

The project started in 2020, when gyms closed and training moved online. I wanted my trainer to see my heart rate zones live, the way he'd read my face in person. The current version pairs the strap through Web Bluetooth, runs a Tabata timer synced to Spotify, and shows a trainer dashboard with everyone's zones.

![Pairing a Bluetooth heart rate monitor through the browser](/assets/blog/hrm-pairing.webp)

The full architecture is here: [arii.github.io/devai/hrm-architecture](https://arii.github.io/devai/hrm-architecture/).

I open-sourced the dashboard — it's at [arii.github.io/hrm](https://arii.github.io/hrm/), and it works with any Bluetooth heart rate strap.
`,ke=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})),_e=`---
type: post
draft: true
title: "How Much Does a West Coast Swing Weekend Cost?"
slug: "how-much-a-wcs-weekend-costs"
date: "2026-12-09"
author: "Ariel Anders"
category: "Travel"
excerpt: "Budget a West Coast Swing weekend: passes, Jack & Jill entries, hotel shares, rides, and the meals that don't show up at registration."
image: "/assets/home/wcs-travel-pack.webp"
tags:
  - wcs
  - events
  - travel
---

I've paid $180–$280 for West Coast Swing weekend passes and $20–$37 per Jack & Jill entry. The hotel is the biggest expense. Before you buy the pass, check what your room and ride will cost in the event's Facebook rides and roommates group.

## Price the whole weekend

[Easter Swing's 2027 pricing page](https://easterswing.org/pricing-2027) lists a $215 early-bird weekend pass. That's an organizer price, not a past spend. Use it as a starting point, then swap in your own quotes for a weekend like this one:

| Expense | Example |
| --- | ---: |
| Easter Swing early-bird pass | $215 |
| One Jack & Jill entry (budgeted) | $30 |
| Hotel share, three nights at $90 per person per night | $270 |
| Share of the ride | $35 |
| Groceries and dinners out | $85 |
| **Example total** | **$635** |

The entry, lodging, ride, and food figures are planning amounts, not Easter Swing quotes. If your room rate doesn't include taxes or parking, add your share before you commit. See the [WCS event survival guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide) for what to agree on before booking.

<!-- TODO(author): a real weekend total from one past event -->

## Budget for meals and ask about volunteering

Count the dinners you plan to eat out. Make a Trader Joe's grocery stop for the meals and snacks you'll eat at the hotel. If you'd like to volunteer for a free pass, ask the organizer whether that's an option and what shifts it takes before subtracting the pass from your budget.

## Use the No-FOMO rule

Fund your Roth IRA first if you're eligible and it's part of your plan. Use credit cards like debit cards: only charge what you already have the cash to pay off. If the whole weekend doesn't fit without debt, skip it and pick another date in [WCS Navigator event planner](/wcs-navigator).

For a Hyatt-hosted weekend, compare [my Hyatt credit card picks](/blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events). For packing and pace, read the [WCS event survival guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide).

If you already have Wells Fargo Attune, check which dance and transit purchases may earn 4% before counting rewards toward the budget.

Once you’ve picked a weekend, save its dates and plan your sessions in [WCS Navigator event planner](/wcs-navigator).

Not financial advice.
`,Se=Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"})),Te=`---
type: post
draft: true
title: "Sharing a Hotel Room at West Coast Swing Events"
slug: "sharing-a-hotel-room-at-wcs-events"
date: "2026-12-09"
author: "Ariel Anders"
category: "Travel"
excerpt: "Find a roommate for a West Coast Swing event and agree on beds, quiet hours, check-in, and how to split the hotel bill before you book."
image: "/assets/home/wcs-travel-pack.webp"
tags:
  - wcs
  - events
  - travel
---

Sharing a hotel room can cut the biggest expense of a West Coast Swing weekend. Before you book, make sure everybody knows where they're sleeping, when they can get into the room, and what they owe.

## Find roommates in the event group

Start with the official Facebook rides and roommates group linked by the event organizer. In your post, give your check-in and checkout dates, whether you already have a reservation, and what sleep setup you're looking for. If you need a ride too, give your arrival and departure times in the same post.

## Agree on the room before anyone pays

- **Dates and access:** Confirm which nights each person needs, who's checking in, and how others will get a key. Agree on what to do if someone arrives before the reservation holder.
- **Beds, cots, and floor space:** Name who gets each bed, who shares, and who gets the floor or a cot. Check with the hotel before counting on a cot.
- **Sleep and schedules:** Share early workshop or competition times and plans for late-night socials. Pick quiet hours and agree on lights, alarms, and getting ready while someone sleeps.
- **Cost split:** Write down each person's share, including taxes, parking, or cot fees if they apply. Decide whether a floor spot costs less than a bed and how to split nights when not everyone stays. Agree on when to pay and what happens if someone cancels.

Put the agreement in the group chat so everyone can check the same details before they book their travel.

<!-- TODO(author): add a real room-sharing example from a past WCS event -->

Use the [WCS event survival guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide) to see how your room share fits into the full trip, or check [WCS Navigator event planner](/wcs-navigator) before you pick checkout dates.
`,Ae=Object.freeze(Object.defineProperty({__proto__:null,default:Te},Symbol.toStringTag,{value:"Module"})),Ce=`---
type: post
draft: true
title: "Wells Fargo Attune for West Coast Swing"
slug: "wells-fargo-attune-wcs-card"
date: "2026-12-09"
author: "Ariel Anders"
category: "Travel"
excerpt: "Already have Wells Fargo Attune? See which dance, fitness, transit, and ticket purchases may earn 4% cash rewards, and what to use instead."
image: "/assets/home/wcs-travel-pack.webp"
tags:
  - "wcs"
  - "credit-cards"
  - "travel"
---

Wells Fargo [stopped accepting new Attune applications on June 15, 2026](https://upgradedpoints.com/news/wells-fargo-attune-card/). If you already have the card, the bonus categories may help with dance classes, local transit, and some tickets. If you don't have it, skip the search for an application and start with the card you already use.

## Where the 4% cash rewards may apply

[Wells Fargo's Attune bonus category list](https://www.wellsfargo.com/attunebonus) and [card terms](https://www.wellsfargo.com/credit-cards/documents/attune-terms/) explain which merchant categories qualify. The **4% is the total cash rewards rate** on eligible purchases, not a bonus on top of that rate.

| What you're buying | What Wells Fargo lists |
| --- | --- |
| Group class or studio social | Dance halls, studios and schools are listed. A class bought through another business may code differently. |
| Gym membership or conditioning class | Gym memberships and fitness studios are listed. |
| Train, local transit or ferry | The list includes passenger railways and local and suburban commuter passenger transportation, including ferries. |
| Dance weekend pass or competition entry | Sports and live entertainment tickets and ticket agencies are listed. Registration is not a category on its own; a pass or Jack & Jill entry qualifies only if the merchant codes it in an eligible category. |

The merchant category matters more than the name on the event flyer. If you need to pay for a pass anyway, check what the purchase earned once it posts. Don't plan a weekend around 4% that may not show up.

<!-- TODO(author): Add a verified personal example only if you can confirm the merchant and rewards on the statement. -->

## If you don't have Attune

- **Start with the hotel.** For a Hyatt-hosted event, compare the options in [the Hyatt credit card guide](/blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events). Compare the cost after fees with the event room rate or your share of a room.
- **Use rewards you already have.** A flat-rate cash-back card you already carry can cover spending that doesn't fit a bonus category. If your current card has a transit or entertainment bonus, check its terms before assuming an event registration will count.
- **Price the weekend before the rewards.** Use the [WCS event survival guide](/blog/2026-06-15-ultimate-wcs-event-survival-guide) to add up the pass, room, rides, entries, and meals. Stick to the total you can pay off in full rather than spending more to earn cash back.

*Not financial advice.*
`,Pe=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})),Ie=`---
type: post
title: "Dressed Like a Champion: The NorCal Cardigan"
slug: "dressed-like-a-champion-norcal-cardigan"
date: "2026-12-24"
author: "Ariel Anders"
excerpt: "The oatmeal cardigan is a classic champion look for NorCal dancers. Buttons down the front, relaxed fit, clean in photos."
category: "Gear"
tags: ["gear", "competition"]
image: "/images/gear/sketches/amazon-essentials-cardigan.svg"
imageAlt: "Sketch of a plain oatmeal heather button-front cardigan."
imageFit: contain
---

This is what NorCal champions wear.

The oatmeal cardigan is a classic champion look for NorCal dancers. Buttons down the front, relaxed fit, clean in photos. It works over a competition shirt and as a layer between dances at a social.

I ordered a Small. My plan is to tie dye it for June.

This is the cardigan: [Amazon Essentials Men's Relaxed-Fit Cotton Blend Cardigan](https://link.amazon/B0abf921c).

Affiliate disclosure: links on this page are affiliate links. If you buy through them, BoomTick may earn a commission at no extra cost to you.
`,xe=Object.freeze(Object.defineProperty({__proto__:null,default:Ie},Symbol.toStringTag,{value:"Module"})),We=`---
type: post
title: "How I Make Dance Clothes Smell Good"
slug: "what-i-actually-use-dance-clothes-smell-good"
date: "2026-12-24"
author: "Ariel Anders"
excerpt: "I use ARM & HAMMER Odor Blasters Laundry Scent Booster to make my dance clothes smell good when I wash them."
category: "Gear"
tags: ["gear", "dance clothes"]
image: "/images/gear/sketches/odor-blasters-laundry-scent-booster.svg"
imageAlt: "Sketch of a laundry scent booster canister with a purple cap."
imageFit: contain
---

This is my personal recommendation for washing dance clothes.

I use [ARM & HAMMER Odor Blasters Laundry Scent Booster](https://link.amazon/B0eSs9zYQ) to make my dance clothes smell good when I wash them. I add it to the wash, and my clothes come out smelling clean.

Dance clothes take a beating. You sweat through a shirt at a social, it sits in a bag until laundry day, and a normal wash does not always get the smell all the way out. This is what I use for that load.

The bottle I buy is the 45 oz Fresh Burst.

Affiliate disclosure: links on this page are affiliate links. If you buy through them, BoomTick may earn a commission at no extra cost to you.
`,je=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})),De=`---
type: blog
title: "The Story Behind the Merch: From Jack & Jill Orama to NorCal Pride"
seoTitle: "The Story Behind the Merch | BoomTick"

date: "2026-06-14"
author: "Ariel Anders"
category: "Merch"
excerpt: "How a last-minute scramble to get shirts printed for Jack & Jill Orama turned into a fun side project making dance tees."
image: "/assets/events/jjo-hero.svg"
imageAlt: "Dancers at Jack & Jill Orama wearing event t-shirts."
tags: ["merch", "community", "NorCal", "WCS"]
affiliateIds:
  - "norcal-bestcal-tshirt"
  - "norcal-pride-gate-shirt"
  - "love-neon-switch-shirt"
---
The idea for these shirts started while getting ready for Jack & Jill Orama.

## The Origin Story: Jack & Jill Orama

Jack & Jill Orama (JJO) features the Orama Cup, where different regions go head-to-head in a friendly team competition.

We wanted matching shirts for our NorCal group, but we completely missed the deadline to get them printed in time.

![Jack & Jill Orama Hero](/assets/events/jjo-hero.svg)

Rather than showing up without anything, I looked into print-on-demand as a fast alternative so we’d actually have shirts in hand for the weekend.

Here's the original T-shirt design with the colorful NorCal Best Cal bear graphic:

![Original Shirt](/assets/posts/original_shirt.jpg)

## NorCal Pride: The Orama Cup & "Best Cal" Backstory

The Orama Regional Cup brings together teams from different regions across the swing community for a high-energy team competition. 

As part of the NorCal crew, we wanted our shirts to represent our corner of the West Coast swing scene while celebrating SF Pride with vibrant rainbow colors. The "Nor Cal Best Cal" design brought that spirit together, featuring the California bear and the Golden Gate Bridge layered over rainbow stripes.

Setting up the print-on-demand store was surprisingly fun, and since the setup was already done, I ended up designing a few more dance ideas—like the switch-friendly shirts—and adding them in too.

<Grid cols={{ base: 2, md: 2 }} gap={4} marginY={6}>
  <img src="/assets/posts/mewearing_new_norcal_shirt.jpg" alt="Me wearing new NorCal shirt (black)" />
  <img src="/assets/posts/me_wearing_new_norcalshirt.jpg" alt="Me wearing new NorCal shirt (pink)" />
</Grid>

<notice type="affiliate" id="norcal-bestcal-tshirt" />

What started as a single "NorCal BestCal" tee quickly expanded. We added rainbow pride versions, cropped hoodies for those foggy San Francisco nights, and tanks for the summer workshop season.

<notice type="affiliate" id="norcal-pride-gate-shirt" />

## Evolution of Designs: Celebrating Every Dancer

As the community grew, so did our vision. We realized that WCS is more than just a location; it's a culture of inclusion and versatility. This led to the expansion of our "Lead, Follow, Switch" collection.

We wanted to move away from traditional gendered roles and celebrate the fact that many of us do it all on the floor. The neon "LOVE" series was designed to be bold, high-visibility, and role-positive.

<notice type="affiliate" id="love-neon-switch-shirt" />

From the intricate "War Eagle" back prints to the minimalist role checklists, every design is a conversation starter. We aim to create apparel that you don't just wear to the ballroom, but that you're proud to wear to the airport or the coffee shop.

## Check Out the Collection

And then I went on to create more BoomTick style merchandise like the slot era mug.

![Boomtick Merch](/assets/posts/booomtick_merch.jpg)

The store is a living project. We’re constantly adding new designs based on community feedback and the latest events. Whether you're a NorCal local, a dedicated switch dancer, or just someone who loves a good graphic tee, there’s something for you.

**[Browse the full collection on our Merch page](/merch)**

Support the community, represent your role, and we'll see you on the dance floor!
`,ze=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"})),Me=`---
type: study
draft: true
unlisted: true
title: "How I used GitHub Actions to power this site"
date: "2026-04-18"
author: "Ariel Anders"
category: "DevAI"
excerpt: "Automated deployments and CI/CD pipelines for a tech-forward dance blog."
image: ""
tags:
  - automation
  - cicd
  - github
---

<Notice type="warning">
**Technical Notes: Dev-Ops**
Automating the "Impeccable" audit gate and bundle size checks to maintain high design standards and performance.
</Notice>

## Reliable Deployments for BoomTick.blog

Building a "living portfolio" requires a way to handle the mundane tasks of deployment. I use **GitHub Actions** to automate the build, test, and release cycles of this platform. This ensures that every update, from a new gear review to a research study, is verified before it goes live.

### The CI/CD Setup

My process is split into three primary stages: **Verification**, **Audit**, and **Deployment**.

#### 1. Verification (Lint & Test)

This stage ensures code quality and functional correctness.

\`\`\`yaml
name: CI
on: [push, pull_request]

jobs:
  lint-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: '.nvmrc'
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint
      - run: pnpm run type-check
      - run: pnpm test
\`\`\`

#### 2. Anti-Pattern Audit

To maintain the "Impeccable" design standards of this site, I've integrated a custom audit script.

\`\`\`yaml
audit:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - run: pnpm install
    - name: UI Anti-Pattern Audit
      run: |
        node boomtick-pkg/scripts/detect-antipatterns.mjs || true
        td-cli audit-gate
\`\`\`

#### 3. Build & E2E Testing

I run end-to-end (E2E) tests before deployment.

\`\`\`yaml
test-build:
  needs: lint-typecheck
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - run: pnpm install
    - name: Build App
      run: pnpm run build
    - name: Run Playwright Smoke Test
      run: pnpm run test:e2e
\`\`\`

### Troubleshooting Common Issues

Even the best pipelines fail. Here are the most common issues:

- **Stale Lockfile:** If CI fails on the \`Verify lockfile integrity\` step, run \`pnpm install\` locally.
- **Visual Regression Failure:** If UI changes are intentional, run \`pnpm test:e2e --update-snapshots\`.
- **Node Engine Mismatch:** The project pins Node.js to version 22. Use \`nvm use\` or check \`.node-version\`.

Automating the boring parts allows me to focus on what matters: analyzing dance data and sharing insights with the WCS community.
`,Oe=Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"})),Be=`---
type: study
title: "VersionTruth: The Antidote to Version Hallucinations"
date: "2026-07-10"
author: "Ariel Anders"
category: "DevAI"
tags: ["automation", "ci", "dependencies", "ai"]
excerpt: "A follow-up to the actions/checkout@v4 hallucination study — this time, shipping VersionTruth, a live API and skill that keeps coding agents grounded."
readTime: 3
status: "published"
---

Last month I wrote about watching my own coding agent [confidently downgrade \`actions/checkout@v6\` back to \`v4\`](/research/confidently-incorrect-v4) — not because \`v6\` was wrong, but because the agent had never seen it during training and treated "unfamiliar" as "hallucinated." Classic out-of-distribution error. Harmless-looking, expensive in CI minutes.

I said at the time I'd keep pushing dependabot rather than fight it. That's still mostly true. But NandaHack gave me a good excuse to actually close the loop: instead of just diagnosing the failure mode, ship something that prevents it.

## The shape of the problem

The pattern repeats across three surfaces in this repo:

- \`package.json\` dependency versions
- \`.nvmrc\` / \`.node-version\` / \`engines.node\`
- \`.github/workflows/*.yml\` \`uses:\` pins

In every case, the failure is the same: an agent's internal sense of "the latest version I know about" silently overrides what's actually true right now. My existing \`verify_versions.py\` / \`version_utils.py\` tooling already catches this *after the fact* — it diffs a PR, checks proposed versions against HEAD and against the real registries (npm, nodejs.org, GitHub Releases), and hard-blocks Node.js downgrades unless explicitly overridden. It's a good backstop.

What it isn't is something an agent can consult *before* it writes the bad edit in the first place.

## VersionTruth

For NandaHack I packaged the same live-registry-lookup logic as a small public API called VersionTruth, along with a hosted \`SKILL.md\` that tells any agent how to use it.

![VersionTruth Solution](/images/studies/AI_Version_Hallucination_Solution.webp)

\`\`\`
GET /api/latest-version?ecosystem=gh-action&name=actions/checkout
→ { "ecosystem": "gh-action", "name": "actions/checkout", "latest": "v6.0.1", ... }

GET /api/compare-version?ecosystem=gh-action&name=actions/checkout&candidate=v4
→ { "candidate": "v4", "latest": "v6.0.1", "isOutdated": true, "isDeprecated": false, ... }
\`\`\`

The instruction to the agent is deliberately blunt: if you don't recognize a version string, that's a reason to *check*, not a reason to *revert*. Unfamiliarity isn't evidence of error.

## Keeping it additive

The API lives at \`boomtick.blog/api/*\` as serverless functions sitting next to the existing Vite SPA — same domain, same deploy pipeline, zero changes to \`src/\`. That constraint mattered more to me than the feature itself: I wasn't willing to risk the blog's uptime over a hackathon entry. It shipped on a feature branch, got curl-tested against a Vercel preview URL, and merged only once the preview responses looked right.

The Python side (\`dev_tools/verify_versions.py\`) keeps doing what it already does — gating PR diffs in CI. The new API is a separate, narrower tool: a live oracle an agent can query mid-edit, not a replacement for the existing CI gate.

## What's next

Right now \`compare-version\` answers "is this a downgrade relative to the real latest," which covers the case from the original post. The natural extension is teaching it about *deprecation* and *EOL* too — flagging when a candidate version still resolves but is EOL (like Node 18 or deprecated npm packages), which is a related but distinct failure mode from the one that started this.

If you're building agent tooling and hitting the same "confidently wrong about recency" problem, the \`SKILL.md\` and endpoints are public — feel free to point your own agents at them, or fork the idea.

---

*This project is also on my engineering portfolio: [VersionTruth](https://arii.github.io/devai/versiontruth/).*
`,Fe=Object.freeze(Object.defineProperty({__proto__:null,default:Be},Symbol.toStringTag,{value:"Module"})),Re=`---
title: "Stop Asking the LLM to Review Everything"
date: "2024-05-10"
author: "Ariel Anders"
category: "DevAI"
tags: ["DevOps", "AI", "Gemini", "GitHub Models", "GitHub Actions", "Playwright"]
excerpt: "A practical hybrid AI review pipeline using GitHub Actions, Gemini, GitHub Models, and Playwright. Not a replacement for human review, but a way to make first-pass review more repeatable."
seoDescription: "A hybrid AI review pipeline with GitHub Actions, Gemini, GitHub Models, and Playwright. Not a replacement for human review, but a more repeatable first pass."
readTime: 14
status: "published"
---

The first version of my AI review workflow made the classic mistake: I asked the model to do everything.

It had to understand the repo, inspect the diff, infer the design system, read CI logs, and decide what mattered. Sometimes it worked. Often it produced a confident wall of feedback that was hard to trust.

The better pattern was smaller and more boring: collect the important pull request context first, then ask the model to review that prepared packet.

This article walks through the hybrid review pipeline I use for BoomTick.blog: GitHub Actions collects the context, Gemini and GitHub Models review it, structured findings decide what blocks the PR, and Playwright screenshots catch UI changes that normal tests miss.

It is not a fully autonomous engineer. It is a review assistant made from scripts, prompts, CI glue, and a few hard safety boundaries.

## What you will build

By the end of this walkthrough, you will understand how to build a small hybrid review assistant that can:

- collect pull request context and perform token budgeting before calling an LLM
- send a focused prompt to Gemini or GitHub Models
- request structured findings instead of vague prose
- map findings into GitHub review states
- optionally use CI logs and Playwright screenshots as review inputs

This is not a replacement for human review. It is a way to make first-pass review more repeatable.

---

## The shape of the pipeline

\`\`\`mermaid
flowchart TD
  PR[Pull request opened] --> Collect[Collect review context]
  Collect --> Packet[Create review-context.md]

  Packet --> Models[Send packet to AI Service]
  Models --> Findings[Return structured findings]

  Findings --> Decide{Any blocking issues?}
  Decide -->|Yes| Changes[Request changes]
  Decide -->|No| Summary[Post summary or approve]

  CI[CI logs] --> Collect
  Diff[PR diff] --> Collect
  Rules[Project review rules] --> Collect
\`\`\`

The important part is not the exact command name. It is the handoff.

The model does not start with a vague instruction like "review this PR." It starts with a prepared packet: the diff, failing logs, linked context, and the project rules that matter for this repo.

That one change makes the review easier to repeat, easier to debug, and easier to distrust when it gets something wrong.

---

## What is real in this repo?

This article mixes two things:

- the workflow I actually use in this repo
- the general pattern someone else could copy

I call that out because AI automation articles often blur the line between "this works today" and "this would be cool if finished."

For this article:

- **Implemented** means the script, command, or workflow exists in the repo.
- **Experimental** means it exists but still needs manual setup, review, or judgment.
- **Pattern** means it is the architecture I recommend, even if the exact command name in your repo would be different.

---

## Command naming note

This article uses two kinds of commands:

- **Generic example commands** show the shape of the pipeline and are meant to be adapted.
- **Repo-specific commands** are the actual commands used in this project.

When a command is repo-specific, I call that out explicitly. When a command is generic, treat it as pseudocode for your own repo.

---

## 1. Make the model review a packet, not the repo

The biggest improvement came from taking work away from the model.

A weak review prompt looks like this:

> Review this PR.

That sounds simple, but it hides too many jobs. The model has to discover what changed, infer which files matter, understand the project conventions, notice CI failures, and decide which issues are worth blocking.

A better prompt starts with a prepared context packet.

That packet can include:

- the PR title and description
- the changed files
- the relevant diff
- CI failure logs
- linked issue text
- project-specific review rules
- design-system constraints

Now the model has a narrower job: review the packet and produce findings.

\`\`\`bash
# Generic example: adjust command names to match your repo
python dev-tools/aggregate_pr_context.py \\
  --target-branch main \\
  --output .devai/review-context.md
\`\`\`

> **Implemented:** \`dev-tools/td-cli gh audit-pr <PR_NUMBER> --fetch\` fetches PR diffs, CI logs, and linked issue context into a structured review packet. \`dev-tools/aggregate-prs.sh\` handles batch aggregation.

The point is not that my aggregation command is special. The point is that the model should receive a curated artifact instead of wandering through the repo.

---

## 2. Orchestrate with Hybrid AI Services

The AI part should be the least interesting part of the system. We use a hybrid approach, prioritizing **GitHub Models** (via the Azure inference endpoint) and **Gemini** (via Google Generative AI) for production reliability, with local models as a fallback.

The quality comes from everything around it: the context packet, the review rules, the output schema, and the script that decides what to do with the result.

\`\`\`python
import os
import requests
from pathlib import Path

# GitHub Models (OpenAI-compatible)
GITHUB_MODELS_URL = "https://models.inference.ai.azure.com/chat/completions"
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")

context = Path(".devai/review-context.md").read_text()

prompt = f"""
You are reviewing a pull request.

Focus on:
1. correctness bugs
2. broken UI states
3. accessibility regressions
4. design-token violations
5. missing tests

Return:
- blocking issues
- non-blocking suggestions
- files to inspect manually

Context:
{context}
"""

response = requests.post(
    GITHUB_MODELS_URL,
    headers={
        "Authorization": f"Bearer {GITHUB_TOKEN}",
        "Content-Type": "application/json"
    },
    json={
        "model": "gpt-4o-mini",
        "messages": [{"role": "user", "content": prompt}],
        "stream": False,
    },
    timeout=120,
)

response.raise_for_status()
print(response.json()["choices"][0]["message"]["content"])
\`\`\`

This is intentionally boring. If this part feels magical, the pipeline is probably too hard to debug. Using remote models provides higher consistency and allows us to use larger context windows when needed.

The model should not be responsible for knowing your repo's entire history. It should receive a bounded task, produce bounded output, and leave the final decision to deterministic code.

> **Implemented:** The AI orchestration logic (prioritizing GitHub Models and Gemini) is centralized in \`dev-tools/utils.py\`.

---

## 3. Ask for findings the code can understand

A paragraph of AI feedback is easy to read and hard to automate.

For a human-only workflow, prose is fine. For a CI workflow, prose is a problem. A script cannot reliably tell whether "this might be worth revisiting" should block a PR.

So I ask the model for structured findings.

\`\`\`json
{
  "blocking": [
    {
      "file": "src/components/Nav.tsx",
      "reason": "Mobile menu button has no accessible label",
      "suggestion": "Add aria-label=\\"Open navigation menu\\""
    }
  ],
  "non_blocking": [
    {
      "file": "src/styles/tokens.ts",
      "reason": "Spacing token could be reused here"
    }
  ],
  "summary": "One blocking accessibility issue found."
}
\`\`\`

The model can still be wrong. The schema does not make it truthful.

What the schema does is make the next step testable. A script can check whether \`blocking\` is empty. It can format comments consistently. It can refuse to request changes if the model returns malformed output.

---

## 4. Let scripts decide what blocks the PR

I do not want the model deciding whether a pull request is approved.

The model can describe findings. A deterministic script should decide how those findings map to GitHub review states.

That separation matters. It keeps the model from turning a stylistic opinion into a blocked PR, and it keeps a serious failure from being buried inside a friendly summary.

### Blocking

Use \`REQUEST_CHANGES\` when the finding should stop the merge: broken builds, accessibility regressions, missing required props, or known design-system violations.

### Non-blocking

Use \`COMMENT\` for feedback that may be useful but should not stop the PR: naming, refactors, minor cleanup, or subjective UI polish.

### Clean

Use \`APPROVE\` or a summary comment only when there are no blocking findings.

\`\`\`python
# dev-tools/submit_review.py
import json

with open(".devai/review-result.json") as f:
    findings = json.load(f)

event = "REQUEST_CHANGES" if findings["blocking"] else "APPROVE"

pr.create_review(
    body=findings["summary"],
    comments=findings["blocking"] + findings["non_blocking"],
    event=event,
)
\`\`\`

> **Implemented:** \`dev-tools/submit_review.py\` handles \`APPROVE\`, \`REQUEST_CHANGES\`, and \`COMMENT\` states.

The model proposes the facts. The script applies the policy.

---

## 5. Use CI failures as context, not permission to auto-merge

CI failures are useful because they are specific. They tell the agent where the pain is.

But a failing test should not give an agent permission to silently rewrite the project. The safer pattern is to treat the failure as context for a repair suggestion.

The workflow is:

1. CI fails.
2. A script extracts the relevant log section.
3. The repair agent receives the log, changed files, and recent diff.
4. The agent comments or proposes a patch.
5. A human reviews the result before merge.

\`\`\`mermaid
sequenceDiagram
  participant CI as GitHub Actions
  participant Script as Log extractor
  participant Agent as Repair agent
  participant PR as Pull request

  CI->>Script: Build or test failure
  Script->>Script: Extract relevant error block
  Script->>Agent: Send logs, diff, and affected files
  Agent->>PR: Comment or propose patch
  PR->>PR: Human reviews before merge
\`\`\`

That last step is not ceremony. It is the safety boundary.

> **Experimental:** \`dev-tools/td-cli ai repair\` can be triggered when CI fails. A GitHub Actions workflow (\`jules-fix-trigger.yml\`) exists to initiate repair sessions. Treat the output as a suggestion; always review before merge.

---

## 6. Use Playwright screenshots as a tripwire

For a UI-heavy site, "the tests pass" is not the same as "the page still looks right."

A layout can shift. A button can wrap. A mobile nav can cover the page. TypeScript will not care.

That is why I use Playwright screenshots as a tripwire. They do not decide whether a design change is good. They just tell me something changed.

\`\`\`ts
import { test, expect } from "@playwright/test";

test("home page visual smoke test", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveScreenshot("home-page.png", {
    fullPage: true,
  });
});
\`\`\`

This works best for stable routes: home pages, article pages, navigation states, and important UI shells. It works poorly for pages with constantly changing content unless you mask or stabilize the dynamic areas.

> **Pattern:** Playwright visual regression is the architecture this repo is moving toward. The test runner config exists. Baseline screenshot generation and CI comparison are not yet fully automated; that is the next step.

---

## The smallest useful version

You do not need the whole pipeline to get value from this pattern.

The smallest useful version is just two steps:

1. Create a review context file.
2. Ask an AI model to review that file.

Everything else, including GitHub comments, review states, CI repair, and screenshot analysis, can come later.

\`\`\`text
.devai/
  review-context.md
  review-result.json

dev-tools/
  aggregate_pr_context.py
\`\`\`

\`\`\`bash
# Generic example: file names are adaptable
python dev-tools/aggregate_pr_context.py > .devai/review-context.md
python dev-tools/ai_review.py .devai/review-context.md > .devai/review-result.json
python dev-tools/submit_review.py .devai/review-result.json
\`\`\`

Even if you never post the result back to GitHub automatically, you still get something useful: a repeatable review artifact that can be inspected, improved, and rerun.

---

## What this does not solve

This pipeline makes review more repeatable. It does not make the model trustworthy.

Local models can still:

- hallucinate file paths
- miss subtle bugs
- over-focus on style
- misunderstand project conventions
- produce confident but invalid suggestions

That is why the model is boxed in on both sides.

Before the model, deterministic scripts collect the context. After the model, deterministic scripts decide how to handle the findings.

The model is useful, but it is not the source of truth.

---

## The lesson: shrink the model's job

The biggest improvement was not switching models. It was changing the shape of the task.

> Ask the model to inspect the repo, infer the architecture, find the diff, understand CI, and review the code.

That is the bad pattern. It produces feedback that is hard to trust and harder to automate.

> Give the model a prepared packet and ask it to perform one narrow review task.

That is the better pattern.

The more deterministic the pipeline is before and after the model call, the more useful the model becomes.

That is the pattern I would copy first: not the exact scripts, not the exact prompts, and not even the models. Start by shrinking the job.

---

*More of my writing on AI and developer tools is on my engineering portfolio: [DevAI](https://arii.github.io/devai/).*
`,Ee=Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"})),He=`---
type: study
title: "Confidently incorrect: The latest stable major version is @v4"
seoTitle: "AI Agent Errors: actions/checkout@v4 Downgrades"
date: "2026-06-20"
author: "Ariel Anders"
category: "DevAI"
tags: ["AI", "GitHub Actions", "Agentic Workflows", "LLM"]
excerpt: "An exploration of AI's out-of-distribution data errors, where models confidently recommend outdated versions of software due to training data cutoffs."
readTime: 2
status: "published"
---

Like everyone else I have been playing around with agentic workflows and wanted to create a targeted code reviewer (read: lower token usage with a smaller model, essential code diffs, minimal external context, etc).

Both my agentic coder and reviewer suggested downgrading my github actions/checkout version to v4. For context v4.1.0 was released Sep 22, 2023 and v5.0.1 was released Nov 17, 2025.

![Screenshot of an AI code review finding titled 'Critical Issues' incorrectly flagging actions/checkout@v6 as invalid and suggesting a downgrade to @v4, stating there is no official v6.](/images/studies/ai-incorrect-v4-suggestion.png)

This is a classic out-of-distribution data error. It is illuminating to see how AI-generated outputs remain susceptible to providing dated results based on their training data cutoff. It wasn’t just my minimal reviewer (gpt-4o-mini released July 2024): Even recent larger reasoning models can provide similar responses; for instance, Gemini 3.1 Pro (released Feb 2026) also incorrectly identified v4 as the latest stable version during a brief check.

![Screenshot of the GitHub Releases page for actions/checkout showing version v7.0.0 released by aiqiaoy, confirming that versions well beyond v4 are available and stable.](/images/studies/github-checkout-v7-release.png)

That being said I’m still impressed and excited about AI assistant engineering to increase engineering velocity, but I would also recommend dependbot to keep your version up to date.

---

*More of my writing on AI and developer tools is on my engineering portfolio: [DevAI](https://arii.github.io/devai/).*
`,Ge=Object.freeze(Object.defineProperty({__proto__:null,default:He},Symbol.toStringTag,{value:"Module"})),Ne=`---
type: study
title: "Technical Deep-Dive: Building the Deployment Impact Analyzer"
seoTitle: "Building the Deployment Impact Analyzer"
date: "2026-06-19"
author: "Ariel Anders"
category: "DevAI"
tags: ["Playwright", "Dependency Graph", "CI/CD", "Automation", "Visual Review"]
excerpt: "How we built a semantic visual impact analysis pipeline using dependency-cruiser, Playwright screenshot diffing, and automated severity scoring."
readTime: 12
status: "published"
---

A common challenge in modern web development is understanding the "blast radius" of a change. When you modify a shared utility or a global CSS variable, how do you know which pages across your entire application are affected?

Manual regression testing is slow and error-prone. Full end-to-end suites are expensive to run on every commit. Our solution is the **Deployment Impact Analyzer**: a CI/CD pipeline that semantically determines the scope of a change and performs targeted visual validation.

## The Architecture

The Deployment Impact Analyzer operates in four distinct phases:

1.  **Import Graph Parsing**: Identifying which files are affected by the PR.
2.  **Route Mapping**: Translating affected files into user-facing routes.
3.  **Visual Diffing**: Capturing and comparing screenshots using Playwright and pixelmatch.
4.  **Severity Scoring**: Calculating the impact and reporting findings to the PR.

\`\`\`mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'darkMode': true, 'primaryColor': '#1e293b', 'primaryTextColor': '#f1f5f9', 'primaryBorderColor': '#334155', 'lineColor': '#22d3ee' }, 'flowchart': { 'nodeSpacing': 50, 'rankSpacing': 50 }}}%%
flowchart TD
  PR[Pull Request] --> Diff[Identify Changed Files]
  Diff --> Graph[dependency-cruiser Graph Analysis]
  Graph --> Routes[Map to Affected Routes]
  Routes --> Playwright[Playwright Capture & Diff]
  Playwright --> Scoring[Severity Scoring Engine]
  Scoring --> Report[GitHub PR Comment]
\`\`\`

---

## 1. Import Graph Parsing with dependency-cruiser

We don't want to test every page if only the "About" section changed. To achieve targeted testing, we use \`dependency-cruiser\` to analyze the project's import graph.

When a file is modified, we trace its dependents up the tree until we reach an entry point (a route or a page component).

\`\`\`bash
# Example logic for finding dependents
npx depcruise --exclude "^node_modules" --output-type json src | \\
  jq '.modules[] | select(.dependencies[].resolved == "src/components/Button.tsx") | .source'
\`\`\`

By identifying the "semantic blast radius," we reduce the number of screenshots we need to capture by up to 90% in large-scale applications.

---

## 2. Automated Playwright Screenshot Diffing

Once we have a list of affected routes, we trigger a Playwright-based capture service.

The pipeline performs a "sandwich" comparison:
1.  **Baseline**: Capture screenshots of the affected routes on the \`main\` branch.
2.  **Current**: Capture screenshots of the same routes on the feature branch.
3.  **Diff**: Use \`pixelmatch\` to generate a pixel-level delta.

To improve the signal-to-noise ratio, we automatically crop the diff to the bounding box of the changed area. This helps reviewers focus on the specific UI shift rather than scanning a full-page screenshot.

---

## 3. Severity Scoring & Reporting

Not all pixel diffs are created equal. A 1px shift in a footer is different from a broken hero section.

Our scoring engine calculates a **Severity Score** based on:
- **Pixel Count**: The absolute number of changed pixels.
- **Percentage**: The ratio of changed pixels to the total area.
- **Layout Shift**: Detection of significant element movement.

If the score exceeds a configurable threshold, the pipeline marks the check as failed and requests a manual visual review.

---

## 4. GitHub Actions Integration

The entire system is orchestrated via GitHub Actions. We've optimized the workflow to use caching for the \`dependency-cruiser\` graph and parallelize Playwright workers to keep execution times under 5 minutes.

\`\`\`yaml
name: Deployment Impact Analysis
on: [pull_request]

jobs:
  impact:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pnpm install
      - name: Run Impact Analysis
        run: pnpm run impact:analysis
      - name: Visual Diffing
        run: pnpm run impact:visual-diff
      # Post Report step retired with scripts/send-jules-impact.py
      # (removed: boomtick-cli dropped its Jules client)
\`\`\`

### Example Report Output

When a PR is opened, the analyzer posts a summary directly to the GitHub conversation. This allows developers to see the impact at a glance without leaving their workflow.

| Route | Visual Diff | Severity | Action |
| :--- | :--- | :--- | :--- |
| \`/blog/:slug\` | 12.4% | 🔴 HIGH | Manual Review Required |
| \`/about\` | 0.0% | 🟢 LOW | Auto-passed |
| \`/merch\` | 1.2% | 🟡 MEDIUM | Review Suggested |

> **Implemented:** We use the \`cropped\` diff artifacts to show exactly where the pixels changed, saving reviewers from playing "spot the difference" on full-page screenshots.

The comparison report places the baseline, the new state, and the highlighted pixel delta side by side for each changed route.

### Real-World Finding: From 404 to Overflow Resolution

Visual regression testing is particularly effective for catching "cumulative" bugs—issues that only appear once multiple components are integrated. During the development of this tool, we encountered a three-stage regression that perfectly illustrated the system's value.

#### 1. The Initial State (Missing Route)
Initially, a routing configuration error caused the analyzer to hit a "Content Not Found" page. While the code for the tool existed, the dynamic route hadn't been registered in the main portfolio index.

#### 2. The Regression (Text Overflow)
After fixing the routing, the page rendered, but a new issue emerged on mobile viewports. Long file paths in the \`ArchitecturalAssetsList\` component were overflowing their containers, breaking the layout and pushing the "Category" labels off-screen. This is a classic "invisible" regression that passes unit tests and type-checks but fails the "eyeball test."

#### 3. The Resolution (Truncation & Wrapping)
We implemented a fix using Tailwind's \`truncate\` and \`flex-wrap\` utilities, ensuring that assets are readable even on the narrowest devices.

The mobile sequence went from a 404 state, to an overflow regression, to the resolved responsive layout.

## Lessons Learned

Building this tool taught us that **context is king**. An LLM can review code, but it struggles to "see" layout shifts. By combining deterministic graph analysis with visual regression, we create a "tripwire" that catches regressions before they reach production.

The next evolution of this tool involves agentic auto-resolution: using LLMs to analyze the visual diff and decide if a change is an intentional improvement or an accidental regression.

---

*This project is also on my engineering portfolio: [Deployment Impact Analyzer](https://arii.github.io/devai/deployment-impact-analyzer/).*
`,Le=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})),Ue=`---
type: study
title: "WCS Navigator Architecture Deep Dive"
date: "2026-08-28"
author: "Ariel Anders"
category: "DevAI"
tags: ["DevAI", "FastAPI", "Gemini", "React", "WCS", "Automation"]
excerpt: "Explore how WCS Navigator uses a search-first UI, pre-flight footprint analysis, auto-advancing card questionnaires, dynamic rule engines, taskmaker debug telemetry, and stateless in-memory calendar streaming to deliver personalized convention itineraries."
seoDescription: "How WCS Navigator uses a search-first UI, pre-flight footprint analysis, card questionnaires, and rule engines to build personalized convention itineraries."
readTime: 8
status: "published"
---

## Building a Stateless Multi-Modal Agent

When designing the WCS Navigator API, the primary engineering constraint was straightforward but demanding: the **Stateless In-Memory Guarantee**. We required zero database dependencies (no PostgreSQL, no Redis, no Firestore) and zero disk writes (no \`/tmp\` scratch files or filesystem container mounts). Every byte of data—from raw multi-page convention PDF schedules and URL scrapings to the generated RFC 5545 \`.ics\` calendar files—is ingested, processed, and streamed entirely within memory via standard HTTP request/response lifecycles.

To achieve production reliability, dynamic arrival adaptations, transparent fallback capability, and zero friction UX, WCS Navigator operates across a modern multi-stage architecture:

![Search Omnibox & Custom Schedule Ingestion Dropzone](/assets/research/wcs-navigator/screenshot-wcs-navigator-hero.png)

---

## 1. Two-Pass Dual Gateway Architecture

WCS Navigator decouples schedule discovery from schedule optimization through a hybrid client/backend execution pipeline:

\`\`\`mermaid
sequenceDiagram
    autonumber
    participant SPA as React SPA (Frontend)
    participant GW as Dual Gateway Services
    participant API as FastAPI / Gemini-3.5-Flash Backend
    participant Heuristic as Client Heuristic / Rule Engine

    Note over SPA,API: Stage 1 Schedule Discovery
    SPA->>GW: POST /api/v1/discover (PDF File / Event URL)
    alt Live Gateway Connected
        GW->>API: Ingest & Parse via Gemini-3.5-Flash / PyPDF
        API-->>SPA: DiscoveryResponse (Taxonomy & Footprint)
    else Live Gateway Offline / Unreachable
        GW->>Heuristic: Trigger Client Heuristic Extractor
        Heuristic-->>SPA: Fallback Discovery & Suggested Questions
        Note over SPA: GatewayFallbackBanner Notifies User
    end

    Note over SPA,API: Stage 2 Constraint Optimization & Itinerary Generation
    SPA->>GW: POST /api/v1/generate (Questionnaire Answers)
    alt Live Backend Optimization
        GW->>API: Constraint Optimization & Schedule Stream
        API-->>SPA: GenerateResponse (.ics & Decision Trace)
    else Offline Rule Engine
        GW->>Heuristic: Execute scheduleRuleEngine.ts
        Heuristic-->>SPA: Adapted Decision Trace & Local .ics Stream
    end
\`\`\`

### Key Architectural Characteristics
- **Stage 1 Discovery (\`/api/v1/discover\`)**: Fast timetable extraction utilizing Gemini-3.5-Flash, PyPDF, or client heuristic extractors to build the event footprint (audition bands, parallel track streams, headlining champions, and airport logistics).
- **Stage 2 Generation (\`/api/v1/generate\`)**: Constraint-optimized schedule synthesis, returning personalized RFC 5545 \`.ics\` streams and mobile Markdown (\`.md\`) itineraries.
- **Transparent Gateway Fallback**: If the live FastAPI backend is offline or unreachable, the application smoothly transitions using \`GatewayFallbackBanner\` to client-side heuristic extraction without disrupting user workflow.

---

## 2. Pre-Flight Footprint Analysis & Dynamic Questionnaire

Rather than presenting dancers with a generic survey, the agent evaluates the event timetable payload dynamically before generating interactive question steps:

\`\`\`typescript
export function analyzeEventFootprint(
  eventName: string,
  discovery?: DiscoveryResponse
): DynamicQuestionStep[] {
  // 1. Evaluate Audition Tiers & Division prerequisite gates
  // 2. Isolate Parallel Workshop Track themes
  // 3. Extract Headlining Champion Instructors scheduled for the weekend
  // 4. Determine Host Venue Airport Transit conditions & touchdown targets
  return [personaStep, trackStep, instructorStep, arrivalStep];
}
\`\`\`

![Dynamic Card Questionnaire with Tactile Selection](/assets/research/wcs-navigator/screenshot-wcs-navigator-questionnaire.png)

- **Audition Bands**: Events with audition requirements (e.g., *Boogie by the Bay Level 4/5*) ask for tier placement.
- **Parallel Tracks**: Classes are filtered by distinct workshop streams (e.g., *Footwork & Connection*, *Musicality*, *Momentum Flow*).
- **Fluid Auto-Advancing**: Selecting any option highlights the card with a cyan glow and automatically advances to the next step after 180ms. Dancers can also skip individual questions or click **"Skip All & Generate Itinerary"** to immediately inspect their schedule.

---

## 3. Dynamic Rule Engine & Arrival Buffer Mathematics

The schedule rule engine (\`scheduleRuleEngine.ts\`) deterministically computes travel buffers and adjusts flight deadlines based on dancer choices:

\`\`\`typescript
export function adaptTraceToUserPreferences(
  baseTrace: AgentDecisionTrace,
  answers: Record<string, QuestionAnswerValue>,
  eventName: string = 'WCS Event'
): AgentDecisionTrace {
  // Evaluates arrival target & intensive registrations
  if (isLocalCommute) {
    calculatedArrivalDeadline = 'Local Commute (Drive-In)';
    calculatedStagingTime = '5:15 PM Friday';
  } else if (hasIntensive) {
    calculatedArrivalDeadline = '12:00 PM Friday';
    calculatedStagingTime = '1:45 PM Friday';
  } else if (isEveningArrival) {
    calculatedArrivalDeadline = '6:30 PM Friday';
    calculatedStagingTime = '8:00 PM Friday';
  }
  // Recalculates backward staging buffer: Transit + Hotel Settle + Shoe Check & Warmup
  return updatedTrace;
}
\`\`\`

### Arrival Buffer Modes
1. **Local Commuter (\`arrival: "local"\`)**: Sets target to *Local Commute (Drive-In)* and buffer step to *Local Hotel / Venue Arrival Buffer (4:15 PM)*, eliminating unnecessary airport flight transit calculations.
2. **Pre-Convention Intensive Attendees (\`intensive: "yes"\`)**: Shifts safe flight touchdown target to **12:00 PM Friday** to accommodate 2:00 PM pre-convention masterclasses.
3. **Friday Evening Arrivals (\`arrival: "evening"\`)**: Adjusts flight landing target to **6:30 PM Friday** and staging call to **8:00 PM Friday**.
4. **Zero-Assumption Dance Role Contract**: Dance role (lead, follow, switch) remains strictly empty/unspecified unless explicitly chosen by the user, avoiding unconfirmed role assumptions.

---

## 4. Real-Time Taskmaker Debug Inspector (\`DecisionDebugInspector\`)

To ensure complete transparency and satisfy WCS Navigator's **Explainability First** requirement, the interface incorporates a four-tab real-time debug inspector:

![Real-Time Decision Logic & Taskmaker Debug Inspector](/assets/research/wcs-navigator/screenshot-wcs-navigator-debug-inspector.png)

### The 4-Tab Inspector Architecture
1. **🎯 Confirmed Inputs & Persona Extraction**: Displays extracted competitor divisions, explicit or universal dance roles, computed arrival targets, and raw questionnaire answer mappings.
2. **⚡ Gateway & Engine Telemetry (\`ServiceTelemetry\`)**: Tracks real-time service endpoints (e.g., \`/api/v1/discover\`, \`/api/v1/generate\`), execution latency (\`durationMs\`), HTTP response statuses (e.g., \`200 OK\`), active processing engine (\`FastAPI / Gemini-3.5-Flash\` vs. \`Client Rule Engine\`), and collapsible request/response payloads.
3. **🔍 Rule Engine Filtering Audit Matrix**: Step-by-step human-readable justification matrix listing every session evaluated, showing inclusion (\`✅ Included\`) or filtering (\`⛔ Filtered Out\`) status alongside specific rule reasons.
4. **📦 Raw JSON Schemas**: Interactive schema inspection and one-click clipboard export for \`DiscoveryResponse\`, \`AgentDecisionTrace\`, and \`FlightBuffer\` structures.

---

## 5. Event-Based Local Transit & Chronological Schedule Feed

Generic countdown math is paired with verified host venue logistics:

\`\`\`typescript
const EVENT_LOGISTICS_MAP = {
  'boogie-by-the-bay': {
    venueName: 'Hyatt Regency San Francisco Airport (Burlingame, CA)',
    primaryAirport: 'SFO — 5 mins away',
    transitTip: 'Complimentary 24/7 Hyatt Airport Shuttle departs every 15-20 mins. No rental car needed.',
    baggageAndCheckin: 'Complimentary bell desk luggage holding prior to 3:00 PM check-in; 3rd-floor atrium connects directly to Grand Ballroom.',
    travelBuffer: 'Target SFO landing by 2:30 PM Friday for zero-rush ballroom check-in before evening workshops.'
  }
};
\`\`\`

![Unified Chronological Schedule & Action Bar Export](/assets/research/wcs-navigator/screenshot-wcs-navigator-itinerary.png)

The schedule dashboard presents:
- **Scannable Session Cards**: Purely focused on Title, Time (\`Clock\`), Location (\`MapPin\`), and Category Badges (Workshops, Competitions, Socials).
- **Custom Schedule Persistence**: Dancers can toggle individual sessions on/off or reset back to the AI plan.
- **One-Click Exports**: Download \`.ics\` calendar files directly for Apple/Google Calendar or \`.md\` Markdown files for offline mobile viewing.

By pairing deterministic travel buffer mathematics with dynamic dual-gateway fallback execution and complete telemetry transparency, WCS Navigator delivers a sub-second, explainable schedule optimization platform.
`,qe=Object.freeze(Object.defineProperty({__proto__:null,default:Ue},Symbol.toStringTag,{value:"Module"})),Je=`---
type: resource
title: "Loop Experience 2 Earplugs"
label: "Earplugs"
category: "Gear"
author: "Ariel Anders"
date: "2023-10-01"
price: "$35.00"
image: "/images/gear/sketches/loop-earplugs.jpg"
affiliateIds: ["loop-experience", "loop-quiet"]
affiliateProvider: "amazon"
featured: true
verdict: "Best High-Fidelity Earplugs for Social Dancers"
description: "Loop Experience 2 earplugs reduce noise by 17-18 decibels while keeping music clear and speech legible. Perfect for social dancing in loud ballrooms."
specs:
  "Attenuation": "17-18 dB SNR"
  "Acoustic Channel": "Flat-Frequency Response"
  "Ear Tip Sizes": "XS, S, M, L Included"
  "Weight": "0.1 oz (3 g)"
  "Carry Case": "Keychain-Mountable Hard Case"
---

## Hearing protection engineered for the dance floor

Convention ballrooms regularly operate at volume levels exceeding 95 to 100 dB. Over a four-day West Coast Swing event featuring late-night social dancing until 5:00 AM, exposed ears suffer permanent high-frequency fatigue. Standard foam earplugs muffle treble and bass unevenly, turning crisp acoustic guitar tracks and bass drops into muddy noise while making partner conversation nearly impossible.

Loop Experience 2 earplugs solve this problem with high-fidelity acoustic filtering. By combining a patented square acoustic channel with an engineered mesh membrane, they reduce overall volume by 17 to 18 decibels without distorting music tonal balance or cutting off voice frequencies.

### Loop Experience 1 vs. Loop Experience 2 improvements

The upgraded Experience 2 introduces meaningful ergonomic and acoustic refinements over the original first-generation model:

* **Redesigned acoustic channel:** A restructured internal sound nozzle provides flatter frequency attenuation, eliminating the high-end treble muffling present in generation one.
* **Refined nozzle geometry:** The nozzle angle and depth have been tweaked for a more natural seal inside smaller and narrower ear canals.
* **Softer silicone tip formulation:** The redesigned ear tips distribute pressure evenly across the ear canal walls, preventing soreness during extended wear.

### Dance floor comfort and stability

When leading or following dynamic whip combinations, triple spins, and sharp directional changes, earplug stability is paramount. In live dance testing, the Experience 2 demonstrated superior retention:

* **Spin and turn security:** The low-profile ring design nestles flush inside the outer ear concha, preventing centrifugal forces from dislodging the plug during multi-rotation spins.
* **Long-wear comfort:** At under 3 grams per earplug, the soft silicone tips eliminate cartillaginous pressure points. You can comfortably wear them continuously across 3- to 4-hour social dance sessions without needing to adjust them.
* **Sweat resistance:** Silicone materials resist moisture build-up during intense dance sets, retaining a consistent acoustic seal even on warm, crowded floors.

### Occlusion and conversation clarity

Traditional earplugs suffer from heavy bone-conduction occlusion—the booming internal echo you hear when speaking, breathing, or counting timing aloud.

While any ear canal seal generates minor occlusion, Loop Experience 2 minimizes this effect significantly. Partner chatter, floor calls, and verbal rhythm counting ("1, 2, 3 and 4...") sound natural rather than muffled underwater. You can effortlessly converse with partners on the dance floor between songs without removing your ear protection.

### Included accessories and customization

Every pair of Loop Experience 2 earplugs includes a comprehensive accessory package:

* **Four ear tip sizes (XS, S, M, L):** Allows dancers to customize left and right ear fits independently for an optimal seal.
* **Redesigned keychain carry case:** A compact, twist-lock hard capsule that attaches securely to your ballroom bag or house keys, ensuring protection is always within reach when stepping into the hall.
* **Loop Mute accessory compatibility:** Optional silicone insert rings can be snapped into the center loop to provide an additional 3 dB of noise attenuation for extraordinarily loud main-stage finals or live band performances.

### Technical specifications

| Feature | Specification |
| --- | --- |
| Noise Reduction Rating | 17–18 dB SNR (Flat Frequency Response) |
| Core Technology | Acoustic Channel & Mesh Filter Membrane |
| Ear Tip Material | Medical-Grade Hypoallergenic Silicone |
| Included Tip Sizes | Extra Small (XS), Small (S), Medium (M), Large (L) |
| Carrying Solution | Compact Twist-Lock Keychain Capsule |
| Optional Mute Insert | Adds +3 dB Additional Sound Reduction |

### Loop Quiet for rest and recovery

For sleeping at events in noisy convention hotels, consider the Loop Quiet version. They are made of soft silicone for comfort and provide even more decibel reduction to help you rest and recover.

## Why I wear them

loop experience is better to reduce loud noises but still hear the beat they come in a variety of different colors

the quiet version of the loop earplugs are good for very loud ballrooms and sleeping with roommates
`,Ve=Object.freeze(Object.defineProperty({__proto__:null,default:Je},Symbol.toStringTag,{value:"Module"})),Ye=`---
type: resource
title: "Travel Steamer Pro"
date: "2023-11-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "Compact, efficient, and dual-voltage. Keep your competition shirts and skirts wrinkle-free on the road."
image: "/images/gear/sketches/travel-steamer.webp"
affiliateIds: ["portable-steamer"]
tags: ["competition"]
verdict: "Essential for Competitors"
updatedDate: "Nov 2023"
affiliateProvider: "amazon"
specs:
  "Heat-Up Time": "30 Seconds"
  "Voltage": "Dual-Voltage (110V - 240V)"
  "Tank Capacity": "120 ml (4.0 oz)"
  "Weight": "1.1 lbs (500 g)"
  "Continuous Steam": "8-10 Minutes"
---

## Competition ready, anywhere

Wrinkles ruin your competition outfits before you even step onto the floor. When you pull a tailored shirt or floor-length satin skirt out of a carry-on after six hours of travel, hotel irons present a terrifying risk: one wrong temperature setting can scorch delicate fabrics, melt synthetic mesh, or leave shiny press marks across dark cotton collars. A compact garment steamer eliminates those risks by relaxing fibers with safe, even heat.

For complete out-of-town event preparation, check out our [WCS competition travel checklist](/blog/2026-06-01-event-travel-packing) and browse our [full dance gear directory](/gear).

### Performance on delicate dance fabrics

Dance garments feature high-maintenance materials that rarely survive standard hotel iron soles. In testing across common West Coast Swing performance apparel, the steamer delivered consistent results:

* **Chiffon & Mesh:** Sheer sleeves and floating skirts smooth out almost instantly without water spotting or fiber heat distortion.
* **Satin & Silk Blends:** Relaxes heavy packing creases in flowy skirts without creating press shine or watermark stains.
* **Spandex & Synthetic Stretch:** Safely removes deep wrinkles from form-fitting tops and pants where direct metal contact risks melting elastic fibers.
* **Structured Cotton Collars:** Provides enough continuous steam flow to restore crispness to woven competition button-downs, keeping lines sharp under ballroom lighting.

### Packing and travel logistics

At just 1.1 pounds, the steamer adds minimal weight to carry-on luggage while taking up less space than a pair of dance shoes. Key logistical features include:

* **Dual-voltage compatibility:** Automatic 110V/240V switching allows global use at international swing events across Europe and Asia with only a plug adapter.
* **Spill-proof angle testing:** The internal baffle system prevents hot water spitting during horizontal touch-ups on flat surfaces or low hanging angles.
* **Tank capacity vs. weight:** The 120 ml reservoir yields 8 to 10 minutes of continuous steam—enough to press a full competition outfit (shirt, trousers, and vest or dress) on a single fill without adding bulk to your bag.

### Practical hotel hacks

When prepping in cramped hotel rooms between workshop tracks and prelims, efficiency is crucial:

1. **The bathroom door hook setup:** Hang your garment on a sturdy wooden hanger attached to the bathroom door hook. The vertical elevation gives you full 360-degree access to steam sleeves and skirts evenly.
2. **Post-shower humidity boost:** Hang tricky satin pieces inside the bathroom while taking a hot shower before applying direct steam. The ambient moisture softens deep creases, cutting your steaming time in half.
3. **Distilled water tip:** Use bottled water from hotel pantries in hard-water cities to prevent mineral buildup in the steam nozzle during long convention weekends.
`,Ke=Object.freeze(Object.defineProperty({__proto__:null,default:Ye},Symbol.toStringTag,{value:"Module"})),$e=`---
type: resource
title: "Portable Bluetooth Speaker (UE Wonderboom 4)"
date: "2024-01-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Rugged, waterproof, and surprisingly loud. Perfect for hotel practice sessions or outdoor social gatherings."
image: "/images/gear/sketches/ue-wonderboom.webp"
affiliateIds: ["portable-speaker"]
tags: ["practice", "music", "travel"]
verdict: "Best for Travel"
updatedDate: "Jan 2024"
affiliateProvider: "amazon"
bestFor: ["Travel"]
---

## Practice Anywhere

The UE Wonderboom 4 is the gold standard for portable practice. It's loud enough for a small studio space and rugged enough to survive being tossed in a dance bag.
`,Qe=Object.freeze(Object.defineProperty({__proto__:null,default:$e},Symbol.toStringTag,{value:"Module"})),Xe=`---
type: resource
title: "Alien Latex Mask"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Commit to the Galactic theme with a high-quality alien mask."
image: "/images/gear/sketches/alien-mask.webp"
affiliateIds: ["alien-mask"]
tags: ["costume", "galactic", "theme"]
verdict: "Thematic commitment"
bestFor: ["Theme Nights", "Galactic Open"]
affiliateProvider: "amazon"
---

## Out of This World

Take your Swingtacular outfit to the next level. (Pro tip: use for photos/grand entrances, as masks can be hot for social dancing).
`,Ze=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"})),en=`---
type: resource
title: "Multi-Charging Cables (USB 3A Fast Charge)"
date: "2024-06-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "Fast-charging USB cables for keeping your devices powered during multi-day conventions."
image: "/images/gear/sketches/short-multi-charging-cable-3a-3pack-multiple-usb-fast-charger-cable-fo.webp"
affiliateIds: ["charging-cables"]
tags: ["travel", "electronics", "essentials"]
verdict: "Essential for travel"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
---

3-pack of fast-charging USB cables perfect for convention weekends. Having backups means you're never without power.
`,nn=Object.freeze(Object.defineProperty({__proto__:null,default:en},Symbol.toStringTag,{value:"Module"})),tn=`---
type: resource
title: "Compression Packing Cubes"
date: "2024-06-01"
author: "Ariel Anders"
category: "Travel Gear"
excerpt: "Maximize luggage space and keep your dance outfits organized and wrinkle-free."
image: "/images/gear/sketches/compression-cubes.webp"
affiliateIds: ["compression-cubes"]
tags: ["travel", "organization", "packing"]
verdict: "Essential for air travel"
bestFor: ["Air Travel", "Organization"]
affiliateProvider: "amazon"
---

## Pack More, Stress Less

Compression cubes are a game-changer for dancers flying to events. They allow you to fit more outfits into a carry-on while keeping everything organized.
`,an=Object.freeze(Object.defineProperty({__proto__:null,default:tn},Symbol.toStringTag,{value:"Module"})),on=`---
type: resource
title: "Sports Crop Tank Tops"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Comfortable and stylish crop tops for dancing."
image: "/images/gear/sketches/porvike-3-pack-sports-crop-tank-tops-women-s-cotton-racerback-yoga-gym.webp"
affiliateIds: ["sports-crop-tops"]
tags: ["fashion", "clothing"]
verdict: "Best for social dancing"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Social dancing"]
---

Great for staying cool and comfortable on the dance floor.
`,rn=Object.freeze(Object.defineProperty({__proto__:null,default:on},Symbol.toStringTag,{value:"Module"})),sn=`---
type: resource
title: "Fishnet Lace Tights"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Six-pack of fishnet lace tights for elegant leg coverage and style."
image: "/images/gear/sketches/isadora-paccini-women-s-6-pack-fishnet-lace-pantyhose-tights-queen-bla.webp"
affiliateIds: ["fishnet-tights"]
tags: ["fashion", "footwear", "elegance"]
verdict: "Best for elegance"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Elegance"]
---

Quality fishnet tights that complement both casual and formal dancewear. Durable and affordable when buying in bulk.

we don't often wear dresses or shorts/skirts but if so fishnets are a great addition
`,ln=Object.freeze(Object.defineProperty({__proto__:null,default:sn},Symbol.toStringTag,{value:"Module"})),cn=`---
type: resource
title: "High-Density Foam Roller"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "A high-density solid foam roller that is excellent for post-dance muscle recovery at home or local socials."
image: "/images/gear/sketches/foam-roller.webp"
affiliateIds: ["foam-roller"]
tags: ["recovery", "health", "fitness"]
verdict: "Essential for recovery"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Post-event", "Home Recovery"]
---

## Deep Tissue Recovery

Don't let muscle tightness ruin your weekly routine. While this solid-core foam roller is not hollow and is less convenient for packing in flight luggage, it is a high-density recovery essential to use at home or after your local weekly social dances to relieve sore calves, quads, and back muscles.
`,dn=Object.freeze(Object.defineProperty({__proto__:null,default:cn},Symbol.toStringTag,{value:"Module"})),hn=`---
type: resource
title: "Green Full-Body Spandex Suit"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "The ultimate 'Dress to Impress' base for Galactic-themed events."
image: "/images/gear/sketches/green-bodysuit.webp"
affiliateIds: ["green-bodysuit"]
tags: ["costume", "galactic", "theme"]
verdict: "Galactic Essential"
bestFor: ["Dress to Impress Night", "Alien Themes"]
affiliateProvider: "amazon"
---

## Alien Aesthetic

A breathable, full-body spandex suit is the perfect foundation for an alien look at Swingtacular.
`,un=Object.freeze(Object.defineProperty({__proto__:null,default:hn},Symbol.toStringTag,{value:"Module"})),gn=`---
type: resource
title: "Light Up Suspenders"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Battery-operated LED light up suspenders to glow on the social dance floor."
image: "/images/gear/sketches/glow_suspenders.webp"
affiliateIds: ["light-up-suspenders"]
tags: ["costume", "glow", "theme"]
verdict: "Perfect for Glow theme nights"
bestFor: ["Glow Parties", "Theme Nights"]
affiliateProvider: "amazon"
---

## Light Up the Night

Stand out on the dance floor with these battery-operated LED light up suspenders. They feature multiple flashing modes and are a fun addition to any glow-themed dance event.
`,pn=Object.freeze(Object.defineProperty({__proto__:null,default:gn},Symbol.toStringTag,{value:"Module"})),mn=`---
type: resource
title: "LOVE neon tshirt - ask me to follow"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Express your style and your role on the floor with this neon-inspired follow shirt."
image: "/assets/gear/love-neon-tshirt-ask-me-to-follow-front.webp"
imageBack: "/assets/gear/love-neon-tshirt-ask-me-to-follow-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Stylish & Social"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/love-neon-tshirt-ask-me-to-follow
displayMode: "pair"
featuredSide: "back"
internalSku: love-neon-follow
fulfillmentType: "print-on-demand"
provider: "printful"
---

The LOVE neon tshirt is part of the NorCal BestCal collection, designed for dancers who want to make a statement. This version is perfect for followers who want to clearly communicate their role while sporting a vibrant, Pride-inspired aesthetic.
`,fn=Object.freeze(Object.defineProperty({__proto__:null,default:mn},Symbol.toStringTag,{value:"Module"})),yn=`---
type: resource
title: "Love neon tshirt - ask me to lead"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Express your style and your role on the floor with this neon-inspired lead shirt."
image: "/assets/gear/love-neon-tshirt-ask-me-to-lead-front.webp"
imageBack: "/assets/gear/love-neon-tshirt-ask-me-to-lead-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Stylish & Social"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/love-neon-tshirt-ask-me-to-lead
displayMode: "pair"
featuredSide: "back"
internalSku: love-neon-lead
fulfillmentType: "print-on-demand"
provider: "printful"
---

The LOVE neon tshirt is part of the NorCal BestCal collection, designed for dancers who want to make a statement. This version is perfect for leaders who want to clearly communicate their role while sporting a vibrant, Pride-inspired aesthetic.
`,bn=Object.freeze(Object.defineProperty({__proto__:null,default:yn},Symbol.toStringTag,{value:"Module"})),vn=`---
type: resource
title: "Lead follow or switch LOVE shirt in Neon"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Show your versatility on the dance floor with this neon 'Lead, Follow, or Switch' LOVE shirt."
image: "/assets/gear/lead-follow-or-switch-love-shirt-in-neon-front.webp"
imageBack: "/assets/gear/lead-follow-or-switch-love-shirt-in-neon-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Versatile & Vibrant"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/lead-follow-or-switch-love-shirt-in-neon
displayMode: "pair"
featuredSide: "back"
internalSku: lead-follow-switch-love-neon
fulfillmentType: "print-on-demand"
provider: "printful"
---

Perfect for the multi-role dancer, this neon shirt expresses the inclusive spirit of West Coast Swing.
`,wn=Object.freeze(Object.defineProperty({__proto__:null,default:vn},Symbol.toStringTag,{value:"Module"})),kn=`---
type: resource
title: "LOVE Lead Follow or Switch Unisex shirt"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Unisex 'Lead, Follow, or Switch' LOVE shirt."
image: "/assets/gear/unisex-t-shirt-front.webp"
imageBack: "/assets/gear/unisex-t-shirt-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Classic & Inclusive"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/unisex-t-shirt
displayMode: "pair"
featuredSide: "back"
internalSku: love-lead-follow-switch-unisex
fulfillmentType: "print-on-demand"
provider: "printful"
---

A classic unisex fit for everyone in the community who loves to do it all on the floor.
`,_n=Object.freeze(Object.defineProperty({__proto__:null,default:kn},Symbol.toStringTag,{value:"Module"})),Sn=`---
type: resource
title: "Mesh Fishnet Top"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Sheer mesh fishnet top for layering and statement styling on the dance floor."
image: "/images/gear/sketches/mesh-fishnet-top.webp"
imageFit: "contain"
affiliateIds: ["mesh-fishnet-top"]
tags: ["fashion", "style", "layering"]
verdict: "Best for layering"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Layering"]
---

Versatile mesh fishnet top that works over dance tanks or as a statement piece for social dancing.
`,Tn=Object.freeze(Object.defineProperty({__proto__:null,default:Sn},Symbol.toStringTag,{value:"Module"})),An=`---
type: resource
title: "Nerd Hat, Socks, Bowtie & Suspenders Set"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "A complete nerd accessory kit featuring a nerdy hat, socks, bowtie, and suspenders for Nerd Night."
image: "/images/gear/sketches/suspenders.webp"
affiliateIds: ["nerd-set"]
tags: ["costume", "nerd-night", "theme"]
verdict: "Nerd Night essential"
bestFor: ["Nerd Night", "Themed Events"]
affiliateProvider: "amazon"
---

## Nerd Night Ready

This complete nerd costume accessory kit comes with a nerdy hat, socks, bowtie, and suspenders—everything you need to stand out on Nerd Night.
`,Cn=Object.freeze(Object.defineProperty({__proto__:null,default:An},Symbol.toStringTag,{value:"Module"})),Pn=`---
type: resource
title: "Men's Bear Tank Nor Cal Best Cal"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Comfortable men's tank top with the NorCal Best Cal bear design."
image: "/assets/gear/norcal-bear-tank-front.webp"
imageBack: "/assets/gear/norcal-bear-tank-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Cool & Casual"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/mens-bear-tank-nor-cal-best-cal
internalSku: mens-bear-tank-norcal
fulfillmentType: "print-on-demand"
provider: "printful"
---

Stay cool in the SoCal heat with this NorCal Best Cal bear tank top, a social dancing essential.
`,In=Object.freeze(Object.defineProperty({__proto__:null,default:Pn},Symbol.toStringTag,{value:"Module"})),xn=`---
type: resource
title: "NorCal BestCal"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "The original NorCal BestCal t-shirt."
image: "/assets/gear/norcal-bestcal-front.webp"
imageBack: "/assets/gear/norcal-bestcal-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Essential Merch"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/norcal-bestcal
internalSku: norcal-bestcal-classic
fulfillmentType: "print-on-demand"
provider: "printful"
---

The core piece of the NorCal BestCal collection. Simple, bold, and indispensable for Team NorCal.
`,Wn=Object.freeze(Object.defineProperty({__proto__:null,default:xn},Symbol.toStringTag,{value:"Module"})),jn=`---
type: resource
title: "NorCal Best Cal Cropped top"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Stylish cropped top for NorCal dancers."
image: "/assets/gear/norcal-crop-top-front.webp"
imageBack: "/assets/gear/norcal-crop-top-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Trendy & Airy"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/norcal-best-cal-cropped-top
internalSku: norcal-bestcal-cropped-top
fulfillmentType: "print-on-demand"
provider: "printful"
---

A stylish crop top designed for movement and regional pride.
`,Dn=Object.freeze(Object.defineProperty({__proto__:null,default:jn},Symbol.toStringTag,{value:"Module"})),zn=`---
type: resource
title: "NorCal BestCal Golden Gate Crop Hoodie"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Cozy crop hoodie with the Golden Gate bridge design."
image: "/assets/gear/norcal-gate-crop-hoodie.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Cozy & Regional"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/norcal-bestcal-golden-gate-crop-hoodie
internalSku: norcal-bestcal-golden-gate-hoodie
fulfillmentType: "print-on-demand"
provider: "printful"
---

The perfect layer for those early morning workshops or chilly ballroom social sets.
`,Mn=Object.freeze(Object.defineProperty({__proto__:null,default:zn},Symbol.toStringTag,{value:"Module"})),On=`---
type: resource
title: "NorCal Best Cal Pride California Bear Apparel"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "The iconic California bear, redesigned with Pride colors for the West Coast Swing community."
image: "/assets/gear/norcal-best-cal-pride-california-bear-apparel-front.webp"
imageBack: "/assets/gear/norcal-best-cal-pride-california-bear-apparel-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "California Classic"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/norcal-best-cal-pride-california-bear-apparel
internalSku: norcal-bestcal-pride-bear
fulfillmentType: "print-on-demand"
provider: "printful"
---

The NorCal Best Cal Pride California Bear shirt combines the state's iconic symbol with the rainbow flag. High-quality fabric and a comfortable fit make it perfect for long workshop days and late-night social dancing.
`,Bn=Object.freeze(Object.defineProperty({__proto__:null,default:On},Symbol.toStringTag,{value:"Module"})),Fn=`---
type: resource
title: "NorCal BestCal Golden Gate Rainbow Pride Shirt"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Classic Golden Gate bridge design with a vibrant rainbow twist for NorCal dancers."
image: "/assets/gear/norcal-bestcal-golden-gate-rainbow-pride-shirt-front.webp"
imageBack: "/assets/gear/norcal-bestcal-golden-gate-rainbow-pride-shirt-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Regional Pride"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/norcal-bestcal-golden-gate-rainbow-pride-shirt
internalSku: norcal-bestcal-golden-gate-pride
fulfillmentType: "print-on-demand"
provider: "printful"
---

Celebrate your Northern California roots and Pride month with this custom Golden Gate bridge design. It's a favorite for Team NorCal BestCal members at flagship events like Jack & Jill O'Rama.
`,Rn=Object.freeze(Object.defineProperty({__proto__:null,default:Fn},Symbol.toStringTag,{value:"Module"})),En=`---
type: resource
draft: true
title: "Anker Portable Power Bank"
date: "2024-06-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "High-capacity charger to keep your phone alive during long event days."
image: "/images/gear/amazon/anker-20000mah-power-bank.jpg"
affiliateIds: ["portable-charger"]
tags: ["travel", "electronics"]
verdict: "Essential for travel"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
---

Don't let your phone die during workshops.
`,Hn=Object.freeze(Object.defineProperty({__proto__:null,default:En},Symbol.toStringTag,{value:"Module"})),Gn=`---
type: resource
title: "Halloween Pumpkin Headbands"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Cute pumpkin headbands for themed social dancing without sacrificing movement."
image: "/images/gear/sketches/pumpkin-headbands.webp"
imageFit: "contain"
affiliateIds: ["pumpkin-headbands"]
tags: ["fashion", "halloween", "accessories"]
verdict: "Best for theming"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Theming"]
---

Perfect for Halloween-themed social dances. Lightweight and won't interfere with dancing.

headband for one of my most popular halloween costumes -- diy pumpkin
`,Nn=Object.freeze(Object.defineProperty({__proto__:null,default:Gn},Symbol.toStringTag,{value:"Module"})),Ln=`---
type: resource
title: "Halloween Adhesive Felt Stickers"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Adhesive felt pumpkin stickers for easy costume assembly."
image: "/images/gear/sketches/pumpkin-stickers.webp"
affiliateIds: ["pumpkin-stickers"]
tags: ["fashion", "halloween", "diy"]
verdict: "Best for easy DIY"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Easy DIY"]
---

Adhesive felt jack-o'-lantern face stickers. These are easier than cutting felt by hand, and you can test the layout before committing.
`,Un=Object.freeze(Object.defineProperty({__proto__:null,default:Ln},Symbol.toStringTag,{value:"Module"})),qn=`---
type: resource
title: "Large Rave Folding Fan"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Stay cool while adding a touch of flair to your performance."
image: "/images/gear/sketches/zolee-large-rave-folding-hand-fan-with-bamboo-ribs-for-men-women-chine.webp"
affiliateIds: ["rave-fan"]
tags: ["fashion", "accessory"]
verdict: "Best for staying cool"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Staying cool"]
---

A must-have for the social dance floor.
`,Jn=Object.freeze(Object.defineProperty({__proto__:null,default:qn},Symbol.toStringTag,{value:"Module"})),Vn=`---
type: resource
title: "Reflective Crop Tops"
date: "2024-06-01"
author: "Ariel Anders"
category: "Fashion"
excerpt: "Reflective casual crop tops for visibility and style on and off the dance floor."
image: "/images/gear/sketches/floerns-women-s-casual-reflective-short-sleeve-round-neck-crop-tops-t.webp"
affiliateIds: ["reflective-crop-tops"]
tags: ["fashion", "visibility"]
verdict: "Great for visibility"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
---

Comfortable reflective crop tops perfect for social dancing and visibility during evening events.
`,Yn=Object.freeze(Object.defineProperty({__proto__:null,default:Vn},Symbol.toStringTag,{value:"Module"})),Kn=`---
type: resource
title: "Slim Fanny Pack"
date: "2024-06-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "Ultra-light bounce-free waist perfect for outdoor dancing at Lindy in the Park."
image: "/images/gear/sketches/fanny-pack.webp"
affiliateIds: ["running-belt"]
tags: ["travel", "packing", "storage"]
verdict: "Best for carry-on"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Carry-on"]
---

Discreet waist belt that holds essentials without the bounce. Essentially a low-profile fanny pack, it's particularly great for social dancing and high-energy styles like Lindy Hop, allowing you to carry your ID, cash, or phone safely without it getting in the way.
`,$n=Object.freeze(Object.defineProperty({__proto__:null,default:Kn},Symbol.toStringTag,{value:"Module"})),Qn=`---
type: resource
title: "Electric Shoe Dryer and Deodorizer"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Fast shoe dryer-- the best way to handle stinky shoes."
image: "/images/gear/sketches/shoe-dryer-and-deodorizer-enhanced-deodorising-boot-dryer-with-timer-s.webp"
affiliateIds: ["shoe-dryer"]
tags: ["gear", "shoes", "maintenance"]
verdict: "Essential maintenance"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
---

Keeps your dance shoes dry and fresh between events. The timer makes it perfect for overnight drying without damage.
`,Xn=Object.freeze(Object.defineProperty({__proto__:null,default:Qn},Symbol.toStringTag,{value:"Module"})),Zn=`---
type: resource
title: "Coppertone Glow Shimmering Sunscreen Spray SPF 50, 5 OZ"
date: "2024-06-01"
author: "Ariel Anders"
category: "Self Care"
excerpt: "Stay protected during outdoor social events and pool parties with this shimmering sunscreen spray."
image: ""
affiliateIds: ["sunscreen"]
tags: ["safety", "outdoor", "pool"]
verdict: "Summer Essential"
bestFor: ["Pool Parties", "Outdoor Events"]
affiliateProvider: "amazon"
---

## Sun Protection

Essential for events with outdoor components or pool parties.
`,et=Object.freeze(Object.defineProperty({__proto__:null,default:Zn},Symbol.toStringTag,{value:"Module"})),nt=`---
type: resource
title: "Silicone Travel Bottles"
date: "2024-06-01"
author: "Ariel Anders"
category: "Travel"
excerpt: "Leak-proof refillable containers for TSA-approved liquids."
image: "/images/gear/sketches/leak-proof-refillable-silicone-travel-bottles-3oz-travel-size-containe.webp"
affiliateIds: ["travel-bottles"]
tags: ["travel", "packing"]
verdict: "Best for carry-on"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
bestFor: ["Carry-on"]
---

Perfect for shampoo, conditioner, and body wash.
`,tt=Object.freeze(Object.defineProperty({__proto__:null,default:nt},Symbol.toStringTag,{value:"Module"})),at=`---
type: resource
title: "Compact Travel Tripod"
date: "2024-06-01"
author: "Ariel Anders"
category: "Tech Gear"
excerpt: "Perfect for filming your competition heats and practice sessions."
image: ""
affiliateIds: ["tripod"]
tags: ["tech", "video", "practice"]
verdict: "Essential for self-review"
bestFor: ["Competition Video", "Practice Sessions"]
affiliateProvider: "amazon"
---

## Capture Every Moment

A tripod is a dancer's best friend for improvement. Whether you're filming your Jack & Jill heats or a hotel room practice session, having a stable shot is key. This compact travel tripod fits easily in a dance bag and sets up in seconds.
`,ot=Object.freeze(Object.defineProperty({__proto__:null,default:at},Symbol.toStringTag,{value:"Module"})),it=`---
type: resource
title: "Sport Visor / Sun Hat"
date: "2024-06-01"
author: "Ariel Anders"
category: "Dance Gear"
excerpt: "Keep the sun out of your eyes during daytime outdoor sets."
image: "/images/gear/sketches/visor.webp"
affiliateIds: ["visor"]
tags: ["outdoor", "summer"]
verdict: "Outdoor Essential"
bestFor: ["Pool Parties", "Outdoor Events"]
affiliateProvider: "amazon"
---

## Stay Cool and Shaded

A lightweight visor is perfect for outdoor dancing.
`,rt=Object.freeze(Object.defineProperty({__proto__:null,default:it},Symbol.toStringTag,{value:"Module"})),st=`---
type: resource
title: "War Eagle oversized high neck t-shirt"
date: "2024-06-01"
author: "Ariel Anders"
category: "fashion"
excerpt: "Oversized high-neck t-shirt featuring the War Eagle design."
image: "/assets/gear/war-eagle-oversized-high-neck-t-shirt-front.webp"
imageBack: "/assets/gear/war-eagle-oversized-high-neck-t-shirt-back.webp"
tags: ["merch", "norcal", "rainbow", "pride"]
verdict: "Oversized & Comfortable"
updatedDate: "June 2024"
shopUrl: https://boomtick.printful.me/product/war-eagle-oversized-high-neck-t-shirt
displayMode: "pair"
featuredSide: "back"
internalSku: war-eagle-oversized
fulfillmentType: "print-on-demand"
provider: "printful"
---

The War Eagle oversized t-shirt offers a modern high-neck silhouette and maximum comfort for long dance weekends.
`,lt=Object.freeze(Object.defineProperty({__proto__:null,default:st},Symbol.toStringTag,{value:"Module"})),ct=`---
type: resource
title: "Adhesive Suede Sheets for DIY Dance Shoes"
date: '2026-04-12'
author: Ariel Anders
category: Dance Gear
excerpt: "Recommended materials for converting your favorite sneakers into high-performance dance shoes."
image: /images/gear/amazon/suede-stick-on-sheets.jpg
affiliateIds:
- suede-sheets
tags:
- footwear
- shoes
- diy
- dance
updatedDate: Mar 2024
affiliateProvider: amazon
---

## Recommended Materials

If you are looking to convert your own shoes for ballroom or social dancing, these are the specific adhesive suede sheets I use and recommend.

## Why I use these

these sheets are suede stick on that i used to make my dance sneaker work for indoor settings. I haven't had to replace them. I was alwso able to use them to repair suede that fell off the heel of one of my dance sandals

### Product Overview

- **Material:** Industrial-strength adhesive-backed suede.
- **Purpose:** Creates a consistent "grip and glide" surface on rubber-soled shoes.
- **Durability:** Convention-tested for 8+ hour social sets.

## Looking for the full tutorial?

For detailed step-by-step instructions, coverage analysis, and maintenance tips, read my authoritative guide:

→ **[Make Any Shoe a Dance Shoe](/blog/2026-04-18-make-shoe-dance)**

This guide covers:
- Surface preparation
- Cutting patterns
- Full-coverage vs. ball-only placement
- Long-term maintenance
- Convention-tested durability

### Maintenance Supplies

To keep your suede soles in top condition, I also recommend:
- **[Dance shoe suede sole brush](/gear/2026-04-12-suede-shoe-diy):** Essential for restoring the nap after the suede becomes compressed.
- **Shoe Goo:** Useful for repairing minor edge peeling over time.

Explore our full [curated West Coast Swing gear catalog](/gear) for additional footwear care and dance travel items.

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,dt=Object.freeze(Object.defineProperty({__proto__:null,default:ct},Symbol.toStringTag,{value:"Module"})),ht=`---
type: resource
title: "Stick-on Mirrors for Home Studios"
date: '2026-06-20'
author: Ariel Anders
category: Dance Gear
excerpt: "Renter-friendly, shatterproof mirror panels perfect for building a West Coast Swing home practice space."
image: /images/gear/sketches/stick-on-mirrors.jpeg
affiliateIds:
- stick-on-mirrors
tags:
- practice
- home studio
- diy
updatedDate: Jun 2026
affiliateProvider: amazon
---

## Product Overview

If you are building a home practice space for West Coast Swing, these renter-friendly mirror panels are the perfect solution for checking your basics and styling.

![Product Overview](/images/gear/sketches/stick-on-mirrors.jpeg)

### Key Features
- **Shatterproof Material:** Made from durable, flexible acrylic that won't break if bumped.
- **Renter-Friendly:** Requires zero drilling or heavy lifting. The adhesive backing mounts safely to compatible surfaces.
- **Versatile:** Great for practice spaces, home gyms, or anywhere you need visual feedback.

![Acrylic Material](/assets/blog/wcs-practice-space-mirrors-acrylic.jpg)

### Installation Guide

These mirror panels can be safely applied to smooth surfaces such as flat marble, smooth tile, glass, flat board, or flat metal. Avoid installing on uneven walls, loose paint, wallpaper, or rough cement, as the adhesive may not stick correctly or could damage fragile surfaces upon removal.

![Applicable Surfaces](/assets/blog/wcs-practice-space-mirrors-surfaces.jpg)
`,ut=Object.freeze(Object.defineProperty({__proto__:null,default:ht},Symbol.toStringTag,{value:"Module"})),gt=`---
type: resource
title: "Magene H64 Heart Rate Monitor"
label: "Heart Rate Monitor"
category: "Gear"
author: "Ariel Anders"
date: "2026-11-04"
affiliateIds: ["magene-h64"]
affiliateProvider: "amazon"
tags: ["health", "practice"]
image: "/images/gear/amazon/magene-h64-heart-rate-monitor.jpg"
verdict: "Affordable Chest-Strap Heart Rate Monitor"
description: "Magene H64 chest-strap heart rate monitor with Bluetooth and ANT+. Speaks the standard Bluetooth Heart Rate Profile, so it pairs with the HRM dashboard and any compliant app."
seoDescription: "Magene H64 chest-strap heart rate monitor with Bluetooth and ANT+. It pairs with the HRM dashboard and any app using the standard Heart Rate Profile."
specs:
  "Type": "Chest strap"
  "Connectivity": "Bluetooth + ANT+"
---

## The strap behind the HRM dashboard

The [HRM dashboard](https://arii.github.io/hrm/) connects to any monitor speaking the standard Bluetooth Heart Rate Profile (GATT \`0x180D\`). The Magene H64 is the one I use — a chest strap, so it reads the heart's electrical signal directly and holds steady through an entire workout.

It pairs over Bluetooth with a phone or browser, and over ANT+ with bike computers and gym equipment.
`,pt=Object.freeze(Object.defineProperty({__proto__:null,default:gt},Symbol.toStringTag,{value:"Module"})),mt=`---
type: resource
title: "Bloch Grecian Sandal"
label: "Dance Shoes"
category: "Dance Gear"
author: "Ariel Anders"
date: "2026-11-30"
affiliateIds: ["bloch-grecian"]
affiliateProvider: "amazon"
tags: ["footwear", "shoes"]
image: "/images/gear/amazon/bloch-women-s-grecian-sandal-dance-shoes.jpg"
verdict: "The sandal I wore my first year"
description: "I use these bloch dance shoes with a custom suede. I found the suede lasted longer and set better than the spot sticker they provide."
---

## Why I wore them

I use these bloch dance shoes with a custom suede. I found the suede lasted longer and set better than the spot sticker they provide

popular show worn by champin swing dancer. i wore these initially for my first year but would not recommend them for beginners since they require lots of foot strength YMMV

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,ft=Object.freeze(Object.defineProperty({__proto__:null,default:mt},Symbol.toStringTag,{value:"Module"})),yt=`---
type: resource
title: "DOBREVA Front Closure Bra"
label: "Bra"
category: "Dance Gear"
author: "Ariel Anders"
date: "2026-11-30"
affiliateIds: ["dobreva-bra"]
affiliateProvider: "amazon"
tags: ["clothing"]
image: "/images/gear/amazon/dobreva-women-s-push-up-bra-racerback-front-closure-bras-lace-padded-u.jpg"
verdict: "Bought it in another color"
description: "always get complements on this bra and purchased it in another color I like it so much amazing back design"
---

## Why I wear it

always get complements on this bra and purchased it in another color I like it so much amazing back design

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,bt=Object.freeze(Object.defineProperty({__proto__:null,default:yt},Symbol.toStringTag,{value:"Module"})),vt=`---
type: resource
title: "Escolite UV Blacklight"
label: "Blacklight"
category: "Gear"
author: "Ariel Anders"
date: "2026-11-30"
affiliateIds: ["escolite-uv-blacklight"]
affiliateProvider: "amazon"
tags: ["costume", "theme"]
image: "/images/gear/amazon/escolite-uv-flashlight-black-light-51-led-395-nm-ultraviolet-blackligh.jpg"
verdict: "Check outfits under blacklight before the event"
description: "yoiuwill never know if ti pops or not until you get it under a blacklite (Wear sunglasses don't loom directly!)"
---

## Why I use it

yoiuwill never know if ti pops or not until you get it under a blacklite (Wear sunglasses don't loom directly!)

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,wt=Object.freeze(Object.defineProperty({__proto__:null,default:vt},Symbol.toStringTag,{value:"Module"})),kt=`---
type: resource
title: "Kaximil Bodycon Dress Set"
label: "Dress"
category: "Dance Gear"
author: "Ariel Anders"
date: "2026-11-30"
affiliateIds: ["kaximil-dress"]
affiliateProvider: "amazon"
tags: ["clothing", "theme"]
image: "/images/gear/amazon/kaximil-women-s-sexy-bodycon-midi-club-dresses-basic-casual-2-piece-ou.jpg"
verdict: "Pops under blacklight"
description: "while skirts are not common if you are going to wear one this is great and stre=chy and pops under backlight"
---

## Why I wear it

while skirts are not common if you are going to wear one this is great and stre=chy and pops under backlight

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,_t=Object.freeze(Object.defineProperty({__proto__:null,default:kt},Symbol.toStringTag,{value:"Module"})),St=`---
type: resource
title: "Long Zip-Up Hoodie"
label: "Hoodie"
category: "Dance Gear"
author: "Ariel Anders"
date: "2026-11-30"
affiliateIds: ["womens-long-zip-hoodie"]
affiliateProvider: "amazon"
tags: ["clothing", "events"]
image: "/images/gear/amazon/ablanczoom-hoodies-for-women-casual-full-zip-up-hoodie-comfortable-wom.jpg"
verdict: "For cold ballrooms"
description: "perfect for wcs event wear long hoody that snuggly and warm for cold ballropoms can wearthorough the day"
---

## Why I wear it

perfect for wcs event wear long hoody that snuggly and warm for cold ballropoms can wearthorough the day

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Tt=Object.freeze(Object.defineProperty({__proto__:null,default:St},Symbol.toStringTag,{value:"Module"})),At=`---
type: resource
title: "Bling Keychain Pill Case"
label: "Pill Case"
category: "Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["bling-keychain-pill-case"]
affiliateProvider: "amazon"
tags: ["travel", "earplugs"]
image: "/images/gear/amazon/wllhyf-2-pieces-bling-pill-container-waterproof-pill-bottle-case-porta.jpg"
verdict: "A better container for your earplugs"
description: "never lose your earplugs again! put them in a better container that has some bling"
---

## Why I use it

never lose your earplugs again! put them in a better container that has some bling

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Ct=Object.freeze(Object.defineProperty({__proto__:null,default:At},Symbol.toStringTag,{value:"Module"})),Pt=`---
type: resource
title: "Convenience Travel Kit"
label: "Toiletry Kit"
category: "Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["convenience-travel-kit"]
affiliateProvider: "amazon"
tags: ["travel"]
image: "/images/gear/amazon/convenience-kits-international-women-s-15-pc-kit-featuring-palmer-s-ha.jpg"
verdict: "Ship toiletries to the hotel instead of checking a bag"
description: "if its very expensive to pack a bag then ship th products you need to the hotel!"
---

## Why I use it

if its very expensive to pack a bag then ship th products you need to the hotel!

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,It=Object.freeze(Object.defineProperty({__proto__:null,default:Pt},Symbol.toStringTag,{value:"Module"})),xt=`---
type: resource
title: "Drawer Organizer Clothes 8 Pack"
label: "Drawer Organizer"
category: "Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["drawer-organizer"]
affiliateProvider: "amazon"
tags: ["organization", "storage"]
image: "/images/gear/sketches/drawer-organizer.webp"
verdict: "Fold clothes, keep better space"
description: "Drawer organizer bins (8 pack) for folded clothes."
---

## Why it earns a drawer

If you buy too many things like me, you need to start folding clothes to keep better space.

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Wt=Object.freeze(Object.defineProperty({__proto__:null,default:xt},Symbol.toStringTag,{value:"Module"})),jt=`---
type: resource
title: "Freeprance Paper Bag Pants"
label: "Pants"
category: "Fashion"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["freeprance-pants"]
affiliateProvider: "amazon"
tags: ["fashion"]
image: "/images/gear/sketches/freeprance-paper-bag-pants.webp"
imageFit: "contain"
verdict: "Elegant, not for competitions"
description: "elegant not recomend for competitons (although you may prefer them)"
---

## Why I use it

elegant not recomend for competitons (although you may prefer them)

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Dt=Object.freeze(Object.defineProperty({__proto__:null,default:jt},Symbol.toStringTag,{value:"Module"})),zt=`---
type: resource
title: "Glitter Gel and Glitter Freckles"
label: "Glitter"
category: "Dance Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["glitter-gel", "glitter-freckles"]
affiliateProvider: "amazon"
tags: ["costume", "theme", "makeup"]
image: "/images/gear/amazon/glitter-gel.jpg"
verdict: "Festival makeup for theme nights"
description: "12-color chunky body glitter gel set, and silver glitter freckles makeup patches. The freckles pair with the gel to fill in tattoo gaps."
---

## The two products

12-color chunky body glitter gel set. Perfect for festival makeup and filling in temporary tattoo gaps.

Silver glitter freckles makeup patches (30-pack). Quick-apply faux glitter freckles, great paired with glitter gel to fill in tattoo gaps.

## Worth knowing before you fly

Fyi Clear doesn't recognize your face if there is glitter or gold freckles on it

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Mt=Object.freeze(Object.defineProperty({__proto__:null,default:zt},Symbol.toStringTag,{value:"Module"})),Ot=`---
type: resource
title: "The Gym People Running Shorts"
label: "Shorts"
category: "Fashion"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["gym-people-shorts"]
affiliateProvider: "amazon"
tags: ["fashion", "late-night"]
image: "/images/gear/sketches/gym-people-running-shorts.webp"
imageFit: "contain"
verdict: "Bright shorts for hot late night dancing"
description: "amazing bright shorts for late night dancing that is very hot"
---

## Why I use it

amazing bright shorts for late night dancing that is very hot

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Bt=Object.freeze(Object.defineProperty({__proto__:null,default:Ot},Symbol.toStringTag,{value:"Module"})),Ft=`---
type: resource
title: "HXYOO Ballroom Dance Boots"
label: "Dance Boots"
category: "Fashion"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["hxyoo-dance-boots"]
affiliateProvider: "amazon"
tags: ["fashion", "footwear"]
image: "/images/gear/sketches/hxyoo-dance-boots.webp"
imageFit: "contain"
verdict: "Comfortable and fun for a fancy night out"
description: "not a traditional west coast swing shoe but very comfortable and fun for going fancy night out"
---

## Why I use it

not a traditional west coast swing shoe but very comfortable and fun for going fancy night out

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Rt=Object.freeze(Object.defineProperty({__proto__:null,default:Ft},Symbol.toStringTag,{value:"Module"})),Et=`---
type: resource
title: "Mebak Piercing Aftercare Swabs"
label: "Piercing Aftercare"
category: "Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["piercing-aftercare-swabs"]
affiliateProvider: "amazon"
tags: ["travel"]
image: "/images/gear/amazon/mebak-piercing-aftercare-swabs-saline-solution-for-piercings-earring-n.jpg"
verdict: "Must have for travel with a new piercing"
description: "if you have a (new) piercing these are a must have for travel"
---

## Why I use it

if you have a (new) piercing these are a must have for travel

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Ht=Object.freeze(Object.defineProperty({__proto__:null,default:Et},Symbol.toStringTag,{value:"Module"})),Gt=`---
type: resource
title: "Rainbow Bustle Skirt"
label: "Bustle Skirt"
category: "Fashion"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["rainbow-bustle"]
affiliateProvider: "amazon"
tags: ["fashion", "theme"]
image: "/images/gear/amazon/nhsunray-women-girls-dancing-tutu-skirt-layered-organza-lace-rainbow-b.jpg"
imageFit: "contain"
verdict: "Fun to wear while dancing, no extra heat"
description: "this bustle is amazing and funt o wear while dancign no extra heat"
---

## Why I use it

this bustle is amazing and funt o wear while dancign no extra heat

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Nt=Object.freeze(Object.defineProperty({__proto__:null,default:Gt},Symbol.toStringTag,{value:"Module"})),Lt=`---
type: resource
title: "Urban Decay 24/7 Moondust Eyeshadow - Space Cowboy"
label: "Eyeshadow"
category: "Gear"
author: "Ariel Anders"
date: "2026-12-01"
affiliateIds: ["urban-decay-moondust"]
affiliateProvider: "amazon"
tags: ["makeup", "competition", "fashion"]
image: "/images/gear/sketches/urban-decay-moondust-space-cowboy.webp"
verdict: "Understated shimmer that works on so many complexions"
description: "Moondust eyeshadow works on many complexions and looks great worn understated."
---

## Why I use it

Moondust eyeshadow works on many complexions and looks great worn understated.

_Affiliate disclosure: Links in this guide may earn a commission at no cost to you._
`,Ut=Object.freeze(Object.defineProperty({__proto__:null,default:Lt},Symbol.toStringTag,{value:"Module"})),qt=`---
type: resource
id: "relavel-travel-bag"
title: "Relavel Travel Hanging Toiletry Bag"
date: "2024-06-01"
author: "Ariel Anders, PhD"
category: "Travel"
excerpt: "An absolute must-have travel bag for dance conventions. Waterproof, spacious, and hangs in hotel bathrooms for instant organization."
image: "/images/gear/sketches/relavel-travel-bag.webp"
url: "https://www.amazon.com/dp/B07TBCXCJH?tag=onasafari0a-20"
affiliateIds: ["relavel-travel-bag"]
tags: ["travel", "packing", "organization", "toiletry"]
verdict: "Essential for Travel"
updatedDate: "Jun 2024"
affiliateProvider: "amazon"
featured: false
---

An absolute MUST-HAVE travel bag. The Relavel Travel Hanging Toiletry Bag is an essential item for anyone who travels frequently. It's waterproof, spacious, and features multiple compartments to keep your makeup and shaving gear organized. Hang it in the bathroom for easy access to all your toiletries.
`,Jt=Object.freeze(Object.defineProperty({__proto__:null,default:qt},Symbol.toStringTag,{value:"Module"})),Vt=`---
type: resource
id: "slot-era-mug"
title: "Slot Era Black Ceramic Mug"
category: "Accessories"
badge: "Merch"
price: "$16.50"
image: "/assets/slot_era_mug.webp"
shopUrl: "https://boomtick.printful.me/product/boomtick-slot-era-west-coast-swing-dancer-mug"
author: "Ariel Anders"
date: "2024-06-01"
tags: ["merch", "slot-era", "accessories", "mug"]
featured: false
excerpt: "11oz black ceramic coffee mug featuring the colorful Slot Era BoomTick branding. A funny gift for WCS dancers for birthdays and holidays to power your dance event mornings and late-night competition reviews."
seoDescription: "11oz black ceramic mug with the colorful Slot Era BoomTick design. A funny gift for WCS dancers, for event mornings and late-night competition reviews."
description: "11oz black ceramic coffee mug featuring the colorful Slot Era BoomTick branding. A funny gift for WCS dancers for birthdays and holidays to power your dance event mornings and late-night competition reviews."
---

Dishwasher and microwave safe black ceramic mug to power your dance event mornings and late-night competition reviews.

## Highlights & Features
- **High-Gloss Ceramic**: Premium glossy black ceramic finish with scratch-resistant rainbow Slot Era graphic print.
- **Microwave & Dishwasher Safe**: Durable build safe for daily dishwashers and microwave heating.
- **Comfortable C-Handle**: Ergonomic handle designed for a sturdy, comfortable grip.

`,Yt=Object.freeze(Object.defineProperty({__proto__:null,default:Vt},Symbol.toStringTag,{value:"Module"})),Kt=`---
type: resource
id: "slot-era-tank-top"
title: "Slot Era WCS Women's Racerback Tank Top"
category: "Apparel"
badge: "Merch"
price: "$16.50"
image: "/assets/slot_era_racerback.webp"
shopUrl: "https://boomtick.printful.me/product/boomtick-slot-era-west-coast-swing-dancer-womens-fitted-racerback-tank-top"
author: "Ariel Anders"
date: "2024-06-01"
tags: ["merch", "slot-era", "apparel", "dance"]
featured: true
excerpt: "Fitted racerback tank top featuring the vibrant retro Slot Era design and BoomTick branding. A funny gift for WCS dancers for birthdays, holidays, and summer events."
seoDescription: "Fitted racerback tank with the retro Slot Era design and BoomTick branding. A funny WCS gift for birthdays, holidays, and summer dance events."
description: "Fitted racerback tank top featuring the vibrant retro Slot Era design and BoomTick branding. A funny gift for WCS dancers for birthdays, holidays, and summer events."
---

Features soft, breathable fabric and a flattering racerback cut built for long social dancing nights and intense workshop weekends. 

## Why You'll Love It
- **Dance-Floor Ready**: Lightweight, breathable blend (60% combed ring-spun cotton, 40% polyester) keeps you cool during high-energy sets.
- **Racerback Cut**: Provides full range of shoulder and arm movement for turns, spins, and expressive styling.
- **Signature Slot Era Artwork**: High-definition print that stays vibrant through countless wash and dance cycles.
- **Direct Fulfillment**: Printed on demand and shipped directly to your door by Printful.

`,$t=Object.freeze(Object.defineProperty({__proto__:null,default:Kt},Symbol.toStringTag,{value:"Module"})),Qt=`---
type: resource
id: "slot-era-tote-bag"
title: "Slot Era WCS Tote Bag - Canvas West Coast Swing Dance Bag, Black 15x15"
seoTitle: "Slot Era WCS Tote Bag | BoomTick"
category: "Accessories"
badge: "Merch"
price: "$27.00"
image: "/assets/slot_era_tote.webp"
shopUrl: "https://boomtick.printful.me/product/boomtick-slot-era-west-coast-swing-dancer-tote-bag"
author: "Ariel Anders"
date: "2024-06-01"
tags: ["merch", "slot-era", "accessories", "tote"]
featured: true
excerpt: "Show off your West Coast Swing pride with this durable 15\\" x 15\\" black canvas tote bag, featuring the signature Slot Era dancer graphic and BoomTick branding. Made from 100% spun polyester canvas, it's sturdy enough for dance shoes, water bottles, and convention gear — perfect for WCS dancers heading to socials, workshops, or weekend dance events. Makes a funny gift for WCS dancers for birthdays or holidays."
description: "Show off your West Coast Swing pride with this durable 15\\" x 15\\" black canvas tote bag, featuring the signature Slot Era dancer graphic and BoomTick branding. Made from 100% spun polyester canvas, it's sturdy enough for dance shoes, water bottles, and convention gear — perfect for WCS dancers heading to socials, workshops, or weekend dance events. Makes a funny gift for WCS dancers for birthdays or holidays."
---

Spacious and durable spun polyester canvas tote designed to carry dance shoes, shoe brushes, water bottles, and event essentials between workshop ballrooms.

## Highlights & Features
- **Heavy-Duty Construction**: 100% spun polyester canvas with reinforced stitching holds up to dance shoes, extra shirts, and electronics.
- **Spacious 15" x 15" Capacity**: Large enough for multiple pairs of dance shoes plus toiletries and personal accessories.
- **Dual Handles**: Comfortable black cotton webbing handles for shoulder or hand carry.

`,Xt=Object.freeze(Object.defineProperty({__proto__:null,default:Qt},Symbol.toStringTag,{value:"Module"})),y={posts:Object.assign({"/content/posts/2026-04-18-competition-metrics.md":O,"/content/posts/2026-04-18-financial-literacy-dancers.md":F,"/content/posts/2026-04-18-halloween-costumes.md":E,"/content/posts/2026-04-18-make-shoe-dance.md":G,"/content/posts/2026-04-18-why-finals-are-hard.md":L,"/content/posts/2026-04-19-practical-tools-essentials.md":q,"/content/posts/2026-05-06-boomtick-and-b-the-rhythmic-architecture-of-west-coast-swing.md":V,"/content/posts/2026-06-01-event-travel-packing.md":K,"/content/posts/2026-06-01-general-health-home-care.md":Q,"/content/posts/2026-06-01-outdoor-dancing.md":Z,"/content/posts/2026-06-01-power-charging.md":ne,"/content/posts/2026-06-01-practice-review-tech.md":ae,"/content/posts/2026-06-01-practice-social-dance-apparel.md":ie,"/content/posts/2026-06-01-shoe-care-modification.md":se,"/content/posts/2026-06-01-theme-wear-costumes-accessories.md":ce,"/content/posts/2026-06-01-wcs-essentials.md":he,"/content/posts/2026-06-15-ultimate-wcs-event-survival-guide.md":ge,"/content/posts/2026-06-16-wsdc-points-tier-calculation.md":me,"/content/posts/2026-06-20-ultimate-wcs-home-practice-space.md":ye,"/content/posts/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events.md":ve,"/content/posts/2026-11-04-the-heart-rate-monitor-behind-my-remote-workouts.md":ke,"/content/posts/2026-12-09-how-much-a-wcs-weekend-costs.md":Se,"/content/posts/2026-12-09-sharing-a-hotel-room-at-wcs-events.md":Ae,"/content/posts/2026-12-09-wells-fargo-attune-wcs-card.md":Pe,"/content/posts/2026-12-24-dressed-like-a-champion-norcal-cardigan.md":xe,"/content/posts/2026-12-24-what-i-actually-use-dance-clothes-smell-good.md":je}),blogs:Object.assign({"/content/blog/2026-06-14-the-story-behind-the-merch-page.md":ze}),studies:Object.assign({"/content/studies/2026-04-18-github-actions.md":Oe,"/content/studies/2026-07-10-latest-version-check-skill.md":Fe,"/content/studies/ai-devops-pipeline.md":Ee,"/content/studies/confidently-incorrect-v4.md":Ge,"/content/studies/deployment-impact-analyzer.md":Le,"/content/studies/wcs-navigator-architecture.md":qe}),resources:Object.assign({"/content/resources/2023-10-01-loop-earplugs.md":Ve,"/content/resources/2023-11-01-travel-steamer.md":Ke,"/content/resources/2024-01-01-portable-speaker.md":Qe,"/content/resources/2024-06-01-alien-mask.md":Ze,"/content/resources/2024-06-01-charging-cables.md":nn,"/content/resources/2024-06-01-compression-cubes.md":an,"/content/resources/2024-06-01-crop-tops.md":rn,"/content/resources/2024-06-01-fishnet-tights.md":ln,"/content/resources/2024-06-01-foam-roller.md":dn,"/content/resources/2024-06-01-green-bodysuit.md":un,"/content/resources/2024-06-01-light-up-suspenders.md":pn,"/content/resources/2024-06-01-love-neon-follow-shirt.md":fn,"/content/resources/2024-06-01-love-neon-lead-shirt.md":bn,"/content/resources/2024-06-01-love-neon-switch-shirt.md":wn,"/content/resources/2024-06-01-love-unisex-shirt.md":_n,"/content/resources/2024-06-01-mesh-fishnet-top.md":Tn,"/content/resources/2024-06-01-nerd-set.md":Cn,"/content/resources/2024-06-01-norcal-bear-tank.md":In,"/content/resources/2024-06-01-norcal-bestcal-tshirt.md":Wn,"/content/resources/2024-06-01-norcal-crop-top.md":Dn,"/content/resources/2024-06-01-norcal-gate-crop-hoodie.md":Mn,"/content/resources/2024-06-01-norcal-pride-bear-shirt.md":Bn,"/content/resources/2024-06-01-norcal-pride-gate-shirt.md":Rn,"/content/resources/2024-06-01-portable-charger.md":Hn,"/content/resources/2024-06-01-pumpkin-headbands.md":Nn,"/content/resources/2024-06-01-pumpkin-stickers.md":Un,"/content/resources/2024-06-01-rave-fan.md":Jn,"/content/resources/2024-06-01-reflective-crop-tops.md":Yn,"/content/resources/2024-06-01-running-belt.md":$n,"/content/resources/2024-06-01-shoe-dryer.md":Xn,"/content/resources/2024-06-01-sunscreen.md":et,"/content/resources/2024-06-01-travel-bottles.md":tt,"/content/resources/2024-06-01-tripod.md":ot,"/content/resources/2024-06-01-visor.md":rt,"/content/resources/2024-06-01-war-eagle-shirt.md":lt,"/content/resources/2026-04-12-suede-shoe-diy.md":dt,"/content/resources/2026-06-20-stick-on-mirrors.md":ut,"/content/resources/2026-11-04-magene-h64-heart-rate-monitor.md":pt,"/content/resources/2026-11-30-bloch-grecian-sandals.md":ft,"/content/resources/2026-11-30-dobreva-front-closure-bra.md":bt,"/content/resources/2026-11-30-escolite-uv-blacklight.md":wt,"/content/resources/2026-11-30-kaximil-bodycon-dress.md":_t,"/content/resources/2026-11-30-long-zip-hoodie.md":Tt,"/content/resources/2026-12-01-bling-keychain-pill-case.md":Ct,"/content/resources/2026-12-01-convenience-travel-kit.md":It,"/content/resources/2026-12-01-drawer-organizer.md":Wt,"/content/resources/2026-12-01-freeprance-paper-bag-pants.md":Dt,"/content/resources/2026-12-01-glitter-gel-and-freckles.md":Mt,"/content/resources/2026-12-01-gym-people-running-shorts.md":Bt,"/content/resources/2026-12-01-hxyoo-dance-boots.md":Rt,"/content/resources/2026-12-01-mebak-piercing-aftercare-swabs.md":Ht,"/content/resources/2026-12-01-rainbow-bustle-skirt.md":Nt,"/content/resources/2026-12-01-urban-decay-moondust.md":Ut,"/content/resources/relavel-travel-bag.md":Jt,"/content/resources/slot-era-mug.md":Yt,"/content/resources/slot-era-tank-top.md":$t,"/content/resources/slot-era-tote-bag.md":Xt})};function _(n,a){const h=t=>Array.isArray(t)?t:[];return Object.entries(n).map(([t,s])=>{const u=typeof s=="string"?s:s.default,{data:e,content:c}=D(u),v=e.type||a;return e.image=C(e.image),e.imageBack=C(e.imageBack),{...e,type:v,title:String(e.title||"Untitled"),category:String(e.category||"General"),excerpt:String(e.excerpt||e.description||""),date:String(e.date||""),author:String(e.author||"Ariel Anders").replace(/,?\s*PhD/i,"").trim(),tags:h(e.tags),affiliateIds:h(e.affiliateIds),canonicalPath:e.canonicalPath?String(e.canonicalPath):void 0,seoTitle:e.seoTitle?String(e.seoTitle):void 0,seoDescription:e.seoDescription?String(e.seoDescription):void 0,imageAlt:e.imageAlt?String(e.imageAlt):void 0,imageFit:e.imageFit==="cover"||e.imageFit==="contain"?e.imageFit:void 0,imagePosition:e.imagePosition==="top"||e.imagePosition==="bottom"||e.imagePosition==="center"?e.imagePosition:void 0,unlisted:!!e.unlisted,status:z(e.status),readTime:I(e.readTime),content:c||"",slug:W(t,e.slug)}}).filter(t=>typeof t=="object"&&t!==null&&"unlisted"in t&&t.unlisted===!0?!1:t.draft?t.type==="study"&&(t.status==="planned"||t.status==="draft"):!0).sort((t,s)=>{const u=t.date?new Date(t.date).getTime():0,e=s.date?new Date(s.date).getTime():0,c=Number.isNaN(u)?0:u;return(Number.isNaN(e)?0:e)-c})}let S=null,T=null;function b(){return S||(S={posts:_({...y.posts,...y.blogs},"post"),studies:_(y.studies,"study"),resources:_(y.resources,"resource")}),S}function P(){if(!T){const n=b();T={posts:new Map(n.posts.map(a=>[a.slug,a])),studies:new Map(n.studies.map(a=>[a.slug,a])),resources:new Map(n.resources.map(a=>[a.slug,a]))}}return T}const na=()=>b().posts,ta=()=>b().studies,aa=n=>P().posts.get(n),oa=()=>b().resources,ia=n=>P().resources.get(n);export{aa as a,oa as b,ia as c,ta as d,na as g,C as n};
