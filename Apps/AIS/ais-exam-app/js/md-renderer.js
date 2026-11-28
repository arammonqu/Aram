/* ==========================================================================
   Lightweight Safe Markdown Renderer + Search Highlight + Slide Ref Extractor
   Zero external dependencies, XSS-safe (escapes raw HTML before formatting).
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function slugify(text) {
    const cleaned = String(text)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '');
    return cleaned || 'sec-' + Math.abs(String(text).split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0));
  }

  function highlightInline(html, query) {
    if (!query || !query.trim()) return html;
    const term = query.trim();
    if (term.length < 2) return html;
    const regex = new RegExp('(' + escapeRegExp(term) + ')', 'gi');
    // Only highlight outside HTML tags
    return html.replace(/(<[^>]+>)|([^<]+)/g, (match, tag, text) => {
      if (tag) return tag;
      return text.replace(regex, '<mark class="search-hit">$1</mark>');
    });
  }

  function formatInline(rawText, query) {
    let out = escapeHtml(rawText);
    // Inline code first (protect its content)
    const codeTokens = [];
    out = out.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push('<code>' + code + '</code>');
      return '\u0000CODE' + idx + '\u0000';
    });
    // Bold + Italic
    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Restore code tokens
    out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
    return highlightInline(out, query);
  }

  function isTableSeparator(line) {
    return /^\s*\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(line);
  }

  function splitTableRow(line) {
    let trimmed = line.trim();
    if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
    if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
    return trimmed.split('|').map((cell) => cell.trim());
  }

  function render(markdown, options) {
    const opts = options || {};
    const query = opts.highlightQuery || '';
    const idPrefix = opts.idPrefix || '';
    const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    const toc = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        html.push('<hr />');
        i++;
        continue;
      }

      // Headings
      const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
      if (hMatch) {
        const level = hMatch[1].length;
        const rawHeading = hMatch[2].trim();
        const id = idPrefix + slugify(rawHeading);
        toc.push({ level, text: rawHeading, id });
        html.push(`<h${level} id="${id}">${formatInline(rawHeading, query)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        html.push(`<blockquote>${formatInline(quoteLines.join(' '), query)}</blockquote>`);
        continue;
      }

      // Markdown Table
      if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(line);
        i += 2; // skip header + separator
        const rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        let tbl = '<div class="md-table-wrap"><table><thead><tr>';
        headers.forEach((h) => {
          tbl += `<th>${formatInline(h, query)}</th>`;
        });
        tbl += '</tr></thead><tbody>';
        rows.forEach((r) => {
          tbl += '<tr>';
          headers.forEach((_, colIdx) => {
            tbl += `<td>${formatInline(r[colIdx] || '', query)}</td>`;
          });
          tbl += '</tr>';
        });
        tbl += '</tbody></table></div>';
        html.push(tbl);
        continue;
      }

      // Unordered List (supports 1 level of nesting)
      if (/^\s*[-*]\s+/.test(line)) {
        let listHtml = '<ul>';
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          const itemLine = lines[i];
          const indent = itemLine.match(/^(\s*)/)[1].length;
          const content = itemLine.replace(/^\s*[-*]\s+/, '');
          if (indent >= 2) {
            listHtml += `<li style="margin-inline-start:1.25rem;list-style-type:circle;">${formatInline(content, query)}</li>`;
          } else {
            listHtml += `<li>${formatInline(content, query)}</li>`;
          }
          i++;
        }
        listHtml += '</ul>';
        html.push(listHtml);
        continue;
      }

      // Ordered List
      if (/^\s*\d+\.\s+/.test(line)) {
        let listHtml = '<ol>';
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const content = lines[i].replace(/^\s*\d+\.\s+/, '');
          listHtml += `<li>${formatInline(content, query)}</li>`;
          i++;
        }
        listHtml += '</ol>';
        html.push(listHtml);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4})\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith('>') &&
        !/^---+$/.test(lines[i].trim()) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      html.push(`<p>${formatInline(paraLines.join(' '), query)}</p>`);
    }

    return {
      html: html.join('\n'),
      toc
    };
  }

  /**
   * Parse slide references like "12-34", "13-85, 13-86", "12-10"
   * and extract the best matching Markdown section for quick-jump modal viewing.
   */
  function parseSlideNumber(slideRef) {
    const m = /(12|13)-(\d{1,2})/.exec(String(slideRef || ''));
    if (!m) return null;
    return { chapter: Number(m[1]), num: Number(m[2]), label: `${m[1]}-${m[2]}` };
  }

  function headingMatchesSlide(headingText, chapter, num) {
    // Check explicit range in English or Arabic: "Slides 12-30 to 12-38" or "الشرائح 12-30 إلى 12-38"
    const rangeRegex = new RegExp(`(?:Slides?\\s*|الشرائح\\s*|شريحة\\s*)?${chapter}-(\\d{1,2})\\s*(?:to|إلى|–|-)\\s*(?:${chapter}-)?(\\d{1,2})`, 'gi');
    let m;
    while ((m = rangeRegex.exec(headingText)) !== null) {
      const start = Number(m[1]);
      const end = Number(m[2]);
      if (num >= start && num <= end) return true;
    }
    // Check exact slide mention: "12-34"
    const exactRegex = new RegExp(`(?:^|[^\\d])${chapter}-${num}(?:$|[^\\d])`);
    return exactRegex.test(headingText);
  }

  function splitSections(markdown) {
    const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
    const sections = [];
    let current = null;
    lines.forEach((line) => {
      const hm = /^(#{2,3})\s+(.+)$/.exec(line.trim());
      if (hm) {
        if (current) sections.push(current);
        current = {
          level: hm[1].length,
          title: hm[2].trim(),
          id: slugify(hm[2].trim()),
          lines: [line]
        };
      } else if (current) {
        current.lines.push(line);
      }
    });
    if (current) sections.push(current);
    return sections;
  }

  function extractSlideSection(contentDocs, slideRef) {
    const parsed = parseSlideNumber(slideRef);
    if (!parsed) {
      return {
        docKey: 'comparison',
        headingId: '',
        title: `Reference: ${slideRef}`,
        markdown: contentDocs.comparison || ''
      };
    }
    const docKey = parsed.chapter === 12 ? 'ch12' : 'ch13';
    const md = contentDocs[docKey] || '';
    const sections = splitSections(md);

    // Prefer most specific (level 3) section whose heading matches slide number
    let best =
      sections.find((s) => s.level === 3 && headingMatchesSlide(s.title, parsed.chapter, parsed.num)) ||
      sections.find((s) => s.level === 2 && headingMatchesSlide(s.title, parsed.chapter, parsed.num)) ||
      sections.find((s) => new RegExp(`\\b${parsed.chapter}-${parsed.num}\\b`).test(s.lines.join('\n')));

    if (!best) {
      return {
        docKey,
        headingId: '',
        title: `Chapter ${parsed.chapter} — Slide ${slideRef}`,
        markdown: md.split('\n').slice(0, 60).join('\n')
      };
    }

    // If matched a level-2 section, gather its immediate level-3 children too until next level-2
    const idx = sections.indexOf(best);
    let combinedLines = [...best.lines];
    if (best.level === 2) {
      for (let j = idx + 1; j < sections.length; j++) {
        if (sections[j].level <= 2) break;
        combinedLines.push('', ...sections[j].lines);
      }
    }

    return {
      docKey,
      headingId: best.id,
      title: `Slide ${slideRef} — ${best.title}`,
      markdown: combinedLines.join('\n')
    };
  }

  window.AIS.mdRenderer = {
    escapeHtml,
    slugify,
    render,
    extractSlideSection,
    splitSections
  };
})();
