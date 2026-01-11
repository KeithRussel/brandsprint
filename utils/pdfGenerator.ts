import jsPDF from 'jspdf';
import type { DesignSystem } from '@/types/design-system';

export async function generateDesignSystemPDF(designSystem: DesignSystem): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  let yPosition = margin;

  // Helper function to add new page if needed
  const checkPageBreak = (neededSpace: number) => {
    if (yPosition + neededSpace > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };

  // Helper function to draw color swatch
  const drawColorSwatch = (x: number, y: number, color: string, width: number = 15, height: number = 10) => {
    doc.setFillColor(color);
    doc.rect(x, y, width, height, 'F');
    doc.setDrawColor(200, 200, 200);
    doc.rect(x, y, width, height, 'S');
  };

  // Cover Page - Full height background
  doc.setFillColor(66, 99, 235); // Indigo background
  doc.rect(0, 0, pageWidth, 120, 'F');

  // Title section
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(36);
  doc.setFont('helvetica', 'bold');

  // Wrap title if too long
  const titleLines = doc.splitTextToSize(designSystem.projectTitle, contentWidth - 40);
  const titleStartY = titleLines.length > 1 ? 50 : 60;
  titleLines.forEach((line: string, index: number) => {
    doc.text(line, pageWidth / 2, titleStartY + (index * 12), { align: 'center' });
  });

  // Tagline
  const taglineY = titleStartY + (titleLines.length * 12) + 15;
  if (designSystem.tagline) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    const taglineLines = doc.splitTextToSize(designSystem.tagline, contentWidth - 40);
    taglineLines.forEach((line: string, index: number) => {
      doc.text(line, pageWidth / 2, taglineY + (index * 8), { align: 'center' });
    });
  }

  // Subtitle
  doc.setFontSize(11);
  doc.setTextColor(230, 230, 255);
  doc.text('Design System Documentation', pageWidth / 2, 105, { align: 'center' });

  // Project info section with better spacing
  yPosition = 140;
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Project Information', margin, yPosition);

  yPosition += 12;

  // Info cards with better formatting
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, yPosition, contentWidth, 35, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, yPosition, contentWidth, 35, 'S');

  yPosition += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('APP TYPE', margin + 5, yPosition);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(designSystem.appType, margin + 5, yPosition + 6);

  yPosition += 13;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('DESIGN TONE', margin + 5, yPosition);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(designSystem.designPersonality.tone, margin + 5, yPosition + 6);

  yPosition += 20;
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date(designSystem.generatedAt || Date.now()).toLocaleString()}`, margin, yPosition);

  // Footer on cover page
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Generated with BrandSprint AI', pageWidth / 2, pageHeight - 10, { align: 'center' });

  // Page 2: Design Rationale
  doc.addPage();
  yPosition = margin;

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Design Rationale', margin, yPosition);
  yPosition += 12;

  if (designSystem.rationale) {
    let rationaleText = '';

    // Parse rationale if it's an object
    if (typeof designSystem.rationale === 'object' && designSystem.rationale !== null) {
      const rationale = designSystem.rationale as any;

      // Format each section
      if (rationale.overview) {
        rationaleText += `Overview\n${rationale.overview}\n\n`;
      }
      if (rationale.colorStrategy) {
        rationaleText += `Color Strategy\n${rationale.colorStrategy}\n\n`;
      }
      if (rationale.typographyReasoning) {
        rationaleText += `Typography\n${rationale.typographyReasoning}\n\n`;
      }
      if (rationale.personalityExplanation) {
        rationaleText += `Design Personality\n${rationale.personalityExplanation}\n\n`;
      }
      if (rationale.targetAudience) {
        rationaleText += `Target Audience\n${rationale.targetAudience}\n\n`;
      }
      if (rationale.keyPrinciples && Array.isArray(rationale.keyPrinciples)) {
        rationaleText += `Key Principles\n`;
        rationale.keyPrinciples.forEach((principle: string) => {
          rationaleText += `• ${principle}\n`;
        });
      }
    } else {
      rationaleText = String(designSystem.rationale);
    }

    // Render the formatted text
    const sections = rationaleText.split('\n\n');
    sections.forEach((section) => {
      const lines = section.split('\n');
      lines.forEach((line, index) => {
        checkPageBreak(7);

        // Check if this is a section header (no bullet, not empty)
        const isHeader = index === 0 && !line.startsWith('•') && line.trim().length > 0 &&
                        !line.includes(' ') && line.length < 30;

        if (isHeader) {
          doc.setFontSize(11);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
        } else {
          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(60, 60, 60);
        }

        const wrappedLines = doc.splitTextToSize(line, contentWidth);
        wrappedLines.forEach((wrappedLine: string) => {
          checkPageBreak(7);
          doc.text(wrappedLine, margin, yPosition);
          yPosition += 6;
        });
      });
      yPosition += 4; // Extra space between sections
    });
  }

  // Page 3: Color System - Light Mode
  checkPageBreak(50);
  yPosition += 10;

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Color System', margin, yPosition);
  yPosition += 15;

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Light Mode', margin, yPosition);
  yPosition += 10;

  // Light mode colors
  const lightColors = designSystem.colorSystem.light;
  const colorKeys = ['primary', 'secondary', 'accent', 'background', 'text', 'success', 'error', 'warning', 'info'] as const;

  colorKeys.forEach((key) => {
    const color = lightColors[key];
    if (color) {
      checkPageBreak(20);

      // Draw color card background
      doc.setFillColor(250, 250, 250);
      doc.rect(margin, yPosition, contentWidth, 16, 'F');
      doc.setDrawColor(235, 235, 235);
      doc.rect(margin, yPosition, contentWidth, 16, 'S');

      // Draw color swatch - larger
      drawColorSwatch(margin + 3, yPosition + 3, color, 20, 10);

      // Color name and value
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(key.charAt(0).toUpperCase() + key.slice(1), margin + 28, yPosition + 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(color.toUpperCase(), contentWidth - 20, yPosition + 10, { align: 'right' });

      yPosition += 18;
    }
  });

  // Dark Mode
  checkPageBreak(50);
  yPosition += 8;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Dark Mode', margin, yPosition);
  yPosition += 10;

  const darkColors = designSystem.colorSystem.dark;

  colorKeys.forEach((key) => {
    const color = darkColors[key];
    if (color) {
      checkPageBreak(20);

      // Draw color card background
      doc.setFillColor(250, 250, 250);
      doc.rect(margin, yPosition, contentWidth, 16, 'F');
      doc.setDrawColor(235, 235, 235);
      doc.rect(margin, yPosition, contentWidth, 16, 'S');

      // Draw color swatch - larger
      drawColorSwatch(margin + 3, yPosition + 3, color, 20, 10);

      // Color name and value
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(key.charAt(0).toUpperCase() + key.slice(1), margin + 28, yPosition + 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(color.toUpperCase(), contentWidth - 20, yPosition + 10, { align: 'right' });

      yPosition += 18;
    }
  });

  // Page 4: Typography
  checkPageBreak(60);
  yPosition += 10;

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Typography', margin, yPosition);
  yPosition += 15;

  // Heading Font Card
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, yPosition, contentWidth, 30, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, yPosition, contentWidth, 30, 'S');

  yPosition += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('HEADING FONT', margin + 5, yPosition);

  yPosition += 7;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text(designSystem.fontPairing.heading, margin + 5, yPosition);

  yPosition += 6;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  if (designSystem.fontPairing.headingUsage) {
    const headingUsageLines = doc.splitTextToSize(designSystem.fontPairing.headingUsage, contentWidth - 10);
    if (headingUsageLines.length > 0) {
      doc.text(headingUsageLines[0], margin + 5, yPosition);
    }
  }

  yPosition += 12;

  // Body Font Card
  checkPageBreak(35);
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, yPosition, contentWidth, 30, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, yPosition, contentWidth, 30, 'S');

  yPosition += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('BODY FONT', margin + 5, yPosition);

  yPosition += 7;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text(designSystem.fontPairing.body, margin + 5, yPosition);

  yPosition += 6;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  if (designSystem.fontPairing.bodyUsage) {
    const bodyUsageLines = doc.splitTextToSize(designSystem.fontPairing.bodyUsage, contentWidth - 10);
    if (bodyUsageLines.length > 0) {
      doc.text(bodyUsageLines[0], margin + 5, yPosition);
    }
  }

  yPosition += 12;

  // Monospace Font (if available)
  if (designSystem.fontPairing.mono) {
    checkPageBreak(35);
    doc.setFillColor(249, 250, 251);
    doc.rect(margin, yPosition, contentWidth, 30, 'F');
    doc.setDrawColor(229, 231, 235);
    doc.rect(margin, yPosition, contentWidth, 30, 'S');

    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(100, 100, 100);
    doc.text('MONOSPACE FONT', margin + 5, yPosition);

    yPosition += 7;
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text(designSystem.fontPairing.mono, margin + 5, yPosition);

    yPosition += 6;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    if (designSystem.fontPairing.mono) {
      doc.text(`Monospace: ${designSystem.fontPairing.mono}`, margin + 5, yPosition);
    }
    yPosition += 12;
  }

  // Page 5: Design Personality
  checkPageBreak(80);
  yPosition += 10;

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Design Personality', margin, yPosition);
  yPosition += 15;

  // Tone Card
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, yPosition, contentWidth, 20, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, yPosition, contentWidth, 20, 'S');

  yPosition += 7;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('TONE', margin + 5, yPosition);

  yPosition += 6;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  doc.text(designSystem.designPersonality.tone, margin + 5, yPosition);

  yPosition += 12;

  // Border Radius Card
  checkPageBreak(25);
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, yPosition, contentWidth, 20, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, yPosition, contentWidth, 20, 'S');

  yPosition += 7;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 100, 100);
  doc.text('BORDER RADIUS', margin + 5, yPosition);

  yPosition += 6;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  doc.text(designSystem.designPersonality.borderRadius, margin + 5, yPosition);

  yPosition += 15;

  // Spacing Scale Section
  checkPageBreak(80);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Spacing Scale', margin, yPosition);
  yPosition += 10;

  const spacingLabels = ['XS', 'SM', 'MD', 'LG', 'XL', '2XL', '3XL', '4XL'];
  const spacingsPerRow = 2;

  for (let i = 0; i < designSystem.designPersonality.spacingScale.length; i += spacingsPerRow) {
    checkPageBreak(20);

    for (let j = 0; j < spacingsPerRow && i + j < designSystem.designPersonality.spacingScale.length; j++) {
      const index = i + j;
      const spacing = designSystem.designPersonality.spacingScale[index];
      const xPos = margin + (j * (contentWidth / spacingsPerRow));
      const cardWidth = (contentWidth / spacingsPerRow) - 3;

      // Draw spacing card
      doc.setFillColor(249, 250, 251);
      doc.rect(xPos, yPosition, cardWidth, 16, 'F');
      doc.setDrawColor(229, 231, 235);
      doc.rect(xPos, yPosition, cardWidth, 16, 'S');

      // Label - with bounds check
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(100, 100, 100);
      const label = index < spacingLabels.length ? spacingLabels[index] : `S${index + 1}`;
      doc.text(String(label), Number(xPos + 3), Number(yPosition + 6));

      // Value
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(String(`${spacing}px`), Number(xPos + 3), Number(yPosition + 12));
    }

    yPosition += 18;
  }

  // Accessibility Information (optional feature)
  if ((designSystem as any).accessibility && false) { // Disabled for now
    checkPageBreak(60);
    yPosition += 10;

    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Accessibility', margin, yPosition);
    yPosition += 15;

    // WCAG Compliance Card
    doc.setFillColor(240, 253, 244); // Green tint
    doc.rect(margin, yPosition, contentWidth, 35, 'F');
    doc.setDrawColor(209, 250, 229);
    doc.rect(margin, yPosition, contentWidth, 35, 'S');

    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(100, 100, 100);
    doc.text('WCAG COMPLIANCE', margin + 5, yPosition);

    yPosition += 8;
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 163, 74); // Green
    doc.text((designSystem as any).accessibility.wcagCompliance.grade, margin + 5, yPosition);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(`Level ${(designSystem as any).accessibility.wcagCompliance.level}`, margin + 30, yPosition - 5);

    yPosition += 6;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Score: ${(designSystem as any).accessibility.wcagCompliance.score}/100`, margin + 30, yPosition);

    yPosition += 15;

    if ((designSystem as any).accessibility.contrastChecks.length > 0) {
      checkPageBreak(50);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(14);
      doc.text('Contrast Checks', margin, yPosition);
      yPosition += 10;

      (designSystem as any).accessibility.contrastChecks.slice(0, 6).forEach((check: any) => {
        checkPageBreak(18);

        // Contrast check card
        const passColor = check.passes.AA ? [240, 253, 244] : [254, 242, 242];
        const borderColor = check.passes.AA ? [209, 250, 229] : [254, 202, 202];

        doc.setFillColor(passColor[0], passColor[1], passColor[2]);
        doc.rect(margin, yPosition, contentWidth, 14, 'F');
        doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
        doc.rect(margin, yPosition, contentWidth, 14, 'S');

        yPosition += 5;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text(check.pair, margin + 3, yPosition);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text(`Ratio: ${check.ratio.toFixed(2)}:1`, margin + 3, yPosition + 5);

        // Pass/Fail indicator
        const statusText = check.passes.AA ? 'PASS AA' : 'FAIL AA';
        const statusColor = check.passes.AA ? [22, 163, 74] : [220, 38, 38];
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
        doc.text(statusText, contentWidth - 15, yPosition + 2.5, { align: 'right' });

        yPosition += 12;
      });
    }
  }

  // Final page footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
    if (i > 1) {
      doc.text('Generated with BrandSprint AI', margin, pageHeight - 10);
    }
  }

  // Save the PDF
  const filename = `${designSystem.projectTitle.toLowerCase().replace(/\s+/g, '-')}-design-system.pdf`;
  doc.save(filename);
}
