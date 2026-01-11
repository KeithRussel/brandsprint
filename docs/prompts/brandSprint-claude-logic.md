@ai-lock

You are a senior frontend engineer and system logic designer.

Project: BrandSprint AI
Goal: Implement the logic to generate a design starter kit based on project inputs.

Inputs:
- Project Title
- Optional Tagline / App Type

Task:
1. Decide **color palettes** based on project type:
   - Fintech / SaaS → Blue, slate, trust-based
   - Creative / Portfolio → High contrast, bold accent
   - Health / Wellness → Soft greens, neutrals
   - AI / Dev Tool → Dark mode first, neon accent

2. Decide **font pairing logic**:
   - Use Google Fonts
   - Heading, Body, Optional Mono
   - Ensure readability & style consistency

3. Decide **design personality values** programmatically:
   - Tone
   - Border radius
   - Shadow style
   - Spacing scale
   - Button style

4. Output format:
   - JSON object with:
     {
       title: string,
       tagline: string,
       colors: { ... },
       fonts: { ... },
       design: { ... }
     }
   - Include reasoning for choices in comments or separate field

Rules:
- Do not generate UI layout or JSX
- Do not write Tailwind / Shadcn classes
- Focus purely on logic and consistency rules
- Ensure all outputs are deterministic based on input
