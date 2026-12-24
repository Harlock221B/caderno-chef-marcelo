import { jsPDF } from 'jspdf';
import type { RecipeData } from '@/types/recipe';

const COLORS = {
  cream: [255, 253, 249] as [number, number, number],
  creamWarm: [250, 243, 232] as [number, number, number],
  creamBorder: [239, 229, 216] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  strawberry: [217, 56, 72] as [number, number, number],
  strawberryDark: [184, 43, 58] as [number, number, number],
  strawberryLight: [253, 242, 243] as [number, number, number],
  strawberryBorder: [245, 194, 199] as [number, number, number],
  ink: [35, 25, 23] as [number, number, number],
  inkMuted: [92, 77, 74] as [number, number, number],
  inkSubtle: [140, 122, 118] as [number, number, number],
};

function cleanPdfText(input: string): string {
  return input
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '-')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x00-\xFF]/g, '');
}

async function loadImageAsPngDataUrl(src: string, size = 256): Promise<string | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        // Fill warm cream background so transparency never renders black in PDF
        ctx.fillStyle = '#FFFDF9';
        ctx.fillRect(0, 0, size, size);

        // Draw circular clip for clean avatar framing
        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Frame portrait mascots from top down so hair, face, and apron stay intact
        if (img.naturalHeight >= img.naturalWidth) {
          const padding = size * 0.05;
          const scale = (size - padding * 2) / img.naturalWidth;
          const drawW = img.naturalWidth * scale;
          const drawH = img.naturalHeight * scale;
          const dx = (size - drawW) / 2;
          const dy = size * 0.02;
          ctx.drawImage(img, dx, dy, drawW, drawH);
        } else {
          const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight);
          const drawW = img.naturalWidth * scale;
          const drawH = img.naturalHeight * scale;
          const dx = (size - drawW) / 2;
          const dy = (size - drawH) / 2;
          ctx.drawImage(img, dx, dy, drawW, drawH);
        }
        ctx.restore();

        // Subtle strawberry border ring
        ctx.strokeStyle = '#F5C2C7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.stroke();

        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function paintPageBackground(doc: jsPDF, pageWidth: number, pageHeight: number) {
  doc.setFillColor(...COLORS.cream);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Top strawberry accent stripe
  doc.setFillColor(...COLORS.strawberry);
  doc.rect(0, 0, pageWidth, 2.5, 'F');
}

function slugifyFileName(title: string): string {
  const normalized = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'cheesecake-cremoso-chef-marcelo';
}

export async function generateRecipePdf(recipe: RecipeData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 22;

  const mascotDataUrl = await loadImageAsPngDataUrl('/images/chef-marcelo.png', 256);

  paintPageBackground(doc, pageWidth, pageHeight);
  let y = 14;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      paintPageBackground(doc, pageWidth, pageHeight);
      y = 14;
    }
  };

  // --- HEADER BLOCK ---
  const pillText = cleanPdfText('CADERNO DE RECEITAS - CHEF MARCELO');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  const pillWidth = doc.getTextWidth(pillText) + 10;
  doc.setFillColor(...COLORS.strawberryLight);
  doc.setDrawColor(...COLORS.strawberryBorder);
  doc.roundedRect(marginX, y, pillWidth, 6, 3, 3, 'FD');
  doc.setTextColor(...COLORS.strawberryDark);
  doc.text(pillText, marginX + 5, y + 4.1);

  if (mascotDataUrl) {
    doc.addImage(mascotDataUrl, 'PNG', pageWidth - marginX - 24, y - 1, 24, 24);
  }

  y += 10;

  const titleMaxWidth = mascotDataUrl ? contentWidth - 29 : contentWidth;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.ink);
  const titleLines = doc.splitTextToSize(cleanPdfText(recipe.title), titleMaxWidth);
  doc.text(titleLines, marginX, y + 2);
  y += titleLines.length * 8.2 + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.inkMuted);
  const descLines = doc.splitTextToSize(cleanPdfText(recipe.description), titleMaxWidth);
  doc.text(descLines, marginX, y);
  y += descLines.length * 4.4 + 4;

  if (mascotDataUrl && y < 40) {
    y = 40;
  }

  // Welcome note from Chef Marcelo
  const bubbleText = cleanPdfText(`"${recipe.welcomeBubble}" - Chef Marcelo`);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  const bubbleLines = doc.splitTextToSize(bubbleText, contentWidth - 10);
  const bubbleHeight = bubbleLines.length * 4 + 5;
  doc.setFillColor(...COLORS.creamWarm);
  doc.setDrawColor(...COLORS.creamBorder);
  doc.roundedRect(marginX, y, contentWidth, bubbleHeight, 2.5, 2.5, 'FD');
  doc.setTextColor(...COLORS.strawberryDark);
  doc.text(bubbleLines, marginX + 5, y + 5);
  y += bubbleHeight + 4.5;

  // 3-column summary metadata bar
  const metaGap = 3;
  const metaColWidth = (contentWidth - metaGap * 2) / 3;
  const metaItems = [
    { label: 'TEMPO TOTAL', value: cleanPdfText(recipe.totalTime) },
    { label: 'RENDIMENTO', value: cleanPdfText(recipe.yieldText) },
    { label: 'DIFICULDADE', value: cleanPdfText(recipe.difficulty) },
  ];

  const metaHeights = metaItems.map((m) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    const valLines = doc.splitTextToSize(m.value, metaColWidth - 7);
    return 9 + valLines.length * 3.8;
  });
  const metaBoxHeight = Math.max(15, ...metaHeights);

  metaItems.forEach((m, index) => {
    const mx = marginX + index * (metaColWidth + metaGap);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.creamBorder);
    doc.roundedRect(mx, y, metaColWidth, metaBoxHeight, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.strawberry);
    doc.text(m.label, mx + 3.5, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.ink);
    const valLines = doc.splitTextToSize(m.value, metaColWidth - 7);
    doc.text(valLines, mx + 3.5, y + 9.5);
  });

  y += metaBoxHeight + 8;

  // Helper for section headers
  const drawSectionHeading = (title: string) => {
    ensureSpace(12);
    doc.setFont('times', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanPdfText(title), marginX, y);
    y += 2;
    doc.setDrawColor(...COLORS.strawberry);
    doc.setLineWidth(0.7);
    doc.line(marginX, y, marginX + 24, y);
    doc.setDrawColor(...COLORS.creamBorder);
    doc.setLineWidth(0.3);
    doc.line(marginX + 25, y, marginX + contentWidth, y);
    y += 6;
  };

  // --- INGREDIENTES ---
  drawSectionHeading('Ingredientes');

  for (const group of recipe.ingredientGroups) {
    ensureSpace(14);
    doc.setFillColor(...COLORS.strawberryLight);
    doc.setDrawColor(...COLORS.strawberryBorder);
    doc.roundedRect(marginX, y, contentWidth, 7, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.strawberryDark);
    doc.text(cleanPdfText(group.title), marginX + 3.5, y + 4.8);
    y += 9;

    if (group.helperNote && group.helperNote.trim().length > 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.8);
      const noteLines = doc.splitTextToSize(cleanPdfText(group.helperNote), contentWidth - 6);
      ensureSpace(noteLines.length * 3.6 + 2);
      doc.setTextColor(...COLORS.inkMuted);
      doc.text(noteLines, marginX + 3, y + 1);
      y += noteLines.length * 3.6 + 2.5;
    }

    for (const ing of group.items) {
      const qtyText = cleanPdfText(ing.quantity.trim());
      const itemText = cleanPdfText(ing.item.trim());
      const combined = qtyText ? `${qtyText} ${itemText}` : itemText;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      const lineWidth = contentWidth - 10;
      const lines = doc.splitTextToSize(combined, lineWidth);
      const rowHeight = Math.max(5.5, lines.length * 3.9 + 1.4);
      ensureSpace(rowHeight);

      // Draw empty checkbox
      doc.setDrawColor(...COLORS.strawberry);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX + 2, y - 2.6, 3.2, 3.2, 0.5, 0.5, 'S');

      // Render bold quantity inline on first line when it fits neatly
      if (qtyText && lines.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...COLORS.ink);
        const qtyPrefix = `${qtyText} `;
        const qtyW = doc.getTextWidth(qtyPrefix);
        if (qtyW < lineWidth * 0.55) {
          doc.text(qtyPrefix, marginX + 7.5, y);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...COLORS.inkMuted);
          const restFirstLine = doc.splitTextToSize(itemText, lineWidth - qtyW);
          if (restFirstLine.length === 1) {
            doc.text(restFirstLine[0], marginX + 7.5 + qtyW, y);
          } else {
            // Fall back to clean wrapped combined text
            doc.setFont('helvetica', 'normal');
            doc.text(lines, marginX + 7.5, y);
          }
        } else {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...COLORS.ink);
          doc.text(lines, marginX + 7.5, y);
        }
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...COLORS.ink);
        doc.text(lines, marginX + 7.5, y);
      }

      y += rowHeight;
    }

    y += 3.5;
  }

  y += 2;

  // --- MODO DE PREPARO ---
  drawSectionHeading('Modo de Preparo');

  recipe.steps.forEach((step, idx) => {
    const stepNum = String(idx + 1).padStart(2, '0');
    const cleanTitle = cleanPdfText(step.title);
    const cleanMeta = cleanPdfText(`${step.stageTag}  |  ${step.duration}`);
    const cleanDesc = cleanPdfText(step.description);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    const descLines = doc.splitTextToSize(cleanDesc, contentWidth - 18);
    const cardHeight = 16 + descLines.length * 4 + 2;

    ensureSpace(cardHeight + 4);

    // Step card box
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.creamBorder);
    doc.setLineWidth(0.35);
    doc.roundedRect(marginX, y, contentWidth, cardHeight, 2.5, 2.5, 'FD');

    // Step number circle
    doc.setFillColor(...COLORS.strawberry);
    doc.circle(marginX + 7.5, y + 7.5, 4.3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.white);
    doc.text(stepNum, marginX + 7.5, y + 8.6, { align: 'center' });

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanTitle, marginX + 14.5, y + 6.5);

    // Highlighted stage & time badge
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    const badgeW = Math.min(contentWidth - 18, doc.getTextWidth(cleanMeta) + 6);
    doc.setFillColor(...COLORS.strawberryLight);
    doc.setDrawColor(...COLORS.strawberryBorder);
    doc.roundedRect(marginX + 14.5, y + 8.4, badgeW, 5, 1.5, 1.5, 'FD');
    doc.setTextColor(...COLORS.strawberryDark);
    doc.text(cleanMeta, marginX + 17.5, y + 11.9);

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...COLORS.inkMuted);
    doc.text(descLines, marginX + 14.5, y + 17.6);

    y += cardHeight + 3.5;
  });

  y += 3;

  // --- DICAS DO TIO MARCELO ---
  if (recipe.tips.length > 0) {
    // Estimate full tips box height for clean grouping if it fits
    const tipBlocks = recipe.tips.map((t) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const tTitle = cleanPdfText(t.title);
      const tLines = doc.splitTextToSize(cleanPdfText(t.content), contentWidth - 14);
      return { tTitle, tLines, h: 4.2 + tLines.length * 3.7 + 2.5 };
    });
    const totalTipsHeight = 16 + tipBlocks.reduce((acc, b) => acc + b.h, 0) + 2;

    if (totalTipsHeight < bottomLimit - 20) {
      ensureSpace(totalTipsHeight + 2);
    } else {
      ensureSpace(22);
    }

    const boxStartY = y;
    const drawTipsCardBg = (height: number) => {
      doc.setFillColor(...COLORS.creamWarm);
      doc.setDrawColor(...COLORS.strawberryBorder);
      doc.setLineWidth(0.5);
      doc.roundedRect(marginX, boxStartY, contentWidth, height, 3, 3, 'FD');
    };

    if (y + totalTipsHeight <= bottomLimit) {
      drawTipsCardBg(totalTipsHeight);

      if (mascotDataUrl) {
        doc.addImage(mascotDataUrl, 'PNG', marginX + 4, y + 3.5, 11, 11);
      }

      const headerOffsetX = mascotDataUrl ? marginX + 18 : marginX + 5;
      doc.setFont('times', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(...COLORS.strawberryDark);
      doc.text(cleanPdfText(recipe.tipsSectionTitle), headerOffsetX, y + 8.5);

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.inkMuted);
      const subLines = doc.splitTextToSize(
        cleanPdfText(recipe.tipsSubtitle),
        contentWidth - (headerOffsetX - marginX) - 5
      );
      doc.text(subLines, headerOffsetX, y + 12.6);

      y += 17;

      for (const b of tipBlocks) {
        doc.setFillColor(...COLORS.strawberry);
        doc.circle(marginX + 6.5, y - 0.8, 1.1, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.7);
        doc.setTextColor(...COLORS.ink);
        doc.text(b.tTitle, marginX + 10, y);
        y += 3.8;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...COLORS.inkMuted);
        doc.text(b.tLines, marginX + 10, y);
        y += b.tLines.length * 3.7 + 2.7;
      }
      y += 5;
    } else {
      // Split gracefully across pages
      drawSectionHeading(recipe.tipsSectionTitle);
      for (const b of tipBlocks) {
        ensureSpace(b.h + 4);
        doc.setFillColor(...COLORS.creamWarm);
        doc.setDrawColor(...COLORS.strawberryBorder);
        doc.roundedRect(marginX, y, contentWidth, b.h + 2, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(...COLORS.strawberryDark);
        doc.text(b.tTitle, marginX + 4, y + 4.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...COLORS.inkMuted);
        doc.text(b.tLines, marginX + 4, y + 8.5);
        y += b.h + 4;
      }
    }
  }

  // --- SIGNATURE SEAL (MASCOT REQUIREMENT #3) ---
  ensureSpace(24);
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.strawberryBorder);
  doc.setLineWidth(0.5);
  doc.roundedRect(marginX, y, contentWidth, 20, 3, 3, 'FD');

  if (mascotDataUrl) {
    doc.addImage(mascotDataUrl, 'PNG', marginX + 4, y + 2.5, 15, 15);
  }

  const sealTextX = mascotDataUrl ? marginX + 23 : marginX + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.strawberry);
  doc.text('SELO OFICIAL DO CHEF MARCELO', sealTextX, y + 7.2);

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.ink);
  doc.text(
    cleanPdfText('Receita preparada com carinho no Caderno do Chef Marcelo - Bom apetite!'),
    sealTextX,
    y + 12.6
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(...COLORS.inkSubtle);
  const dateLabel = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
  doc.text(cleanPdfText(`Gerado em ${dateLabel}`), sealTextX, y + 16.8);

  // --- RUNNING FOOTER ON EVERY PAGE ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    const footerY = pageHeight - 11;

    doc.setDrawColor(...COLORS.creamBorder);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3.5, pageWidth - marginX, footerY - 3.5);

    if (mascotDataUrl) {
      doc.addImage(mascotDataUrl, 'PNG', marginX, footerY - 2, 6.5, 6.5);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.inkSubtle);
    doc.text(
      cleanPdfText(`${recipe.title} - Caderno de Receitas do Chef Marcelo`),
      mascotDataUrl ? marginX + 8.5 : marginX,
      footerY + 2.3
    );

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...COLORS.strawberryDark);
    doc.text(`Pagina ${p} de ${totalPages}`, pageWidth - marginX, footerY + 2.3, {
      align: 'right',
    });
  }

  const fileName = `${slugifyFileName(recipe.title)}.pdf`;
  doc.save(fileName);
}
