"""Build private study copies of the ten supplied Hanoi papers. Requires PyMuPDF."""
from pathlib import Path
import re
import unicodedata

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'sources' / 'hanoi'
# File suffix, output ID, source description, multiple-choice items, written items, first sign.
# The school year printed inside the PDF is not always the year in the filename.
PAPERS = [
    ('1780308804', '2026-019', '2026–2027 · Mã 019', 40, 0, 35),
    ('1749456692', '2025-011', '2025–2026 · Mã 011', 40, 0, 29),
    ('1735109905', '2025-minh-hoa', 'Minh họa 2025 · GDPT 2018', 40, 0, 29),
    ('1745458858', '2025-tham-khao-1', 'Tham khảo 2025 · Đề 1', 40, 0, 29),
    ('1737360978', '2025-tham-khao-2', 'Tham khảo 2025 · Đề 2', 40, 0, 29),
    ('1740360916', '2025-tham-khao-3', 'Tham khảo 2025 · Đề 3', 40, 0, 29),
    ('1716949800', '2023-001', '2023–2024 · Mã 001', 40, 0, None),
    ('1656041486', '2021-119', '2021–2022 · Mã 119 · Tệp ghi 2022', 30, 0, None),
    ('1656043451', '2020-008', '2020–2021 · Mã 008 · Ngày trong bản in cần kiểm tra', 40, 0, None),
    ('1656045338', '2019-001', '2019–2020 · Mã 001 · Tệp ghi 2020', 32, 8, None),
]


NOTES = {
    '2026-019': 'Câu 2 ghi “emotiona”; câu 33 đã có “If” trước chỗ trống nhưng bảng chọn B (If).',
    '2025-tham-khao-1': 'Câu 29: bảng chọn D nhưng “mind the gap” là lời nhắc cẩn thận khi lên xuống tàu (C).',
    '2025-tham-khao-2': 'Câu 23: phần giải bỏ trống sau “Chọn”; bảng ghi B, phù hợp với “choose not to drink”.',
    '2025-tham-khao-3': 'Câu 15: bảng ghi D nhưng lời giải chọn C. Không chấm máy theo bảng.',
}


def add_line(parts, line):
    # Join soft wraps without swallowing choices, page headings, or new sections.
    if (parts and not parts[-1].startswith(('#', '!', '>')) and
            not parts[-1].endswith(('.', '?', '!', ':', '”', ')', '```')) and
            not re.match(r'^(?:[A-Da-d][.)]|[-•+]|\d+[.:]|Question |Mark |Read |Four |Section |Phương pháp|Giải thích|Chọn )', line)
            and (line[0].islower() or parts[-1].endswith(','))):
        parts[-1] += ' ' + line
    else:
        parts.append(line)


def lines(page, mark):
    """Recover the underlined letters in pronunciation items from PDF drawing paths."""
    rules = [d['rect'] for d in page.get_drawings()
             if mark and 1.5 < d['rect'].width < 200 and 0 < d['rect'].height < 1.5]
    for block in page.get_text('rawdict', flags=pymupdf.TEXTFLAGS_TEXT)['blocks']:
        for line in block['lines']:
            text = ''
            underlined = False
            for span in line['spans']:
                y = span['origin'][1]
                near = [r for r in rules if 0 <= r.y0 - y <= 3]
                for char in span['chars']:
                    x = (char['bbox'][0] + char['bbox'][2]) / 2
                    active = any(r.x0 <= x <= r.x1 for r in near)
                    if active != underlined:
                        text += '<u>' if active else '</u>'
                        underlined = active
                    text += char['c']
            if underlined:
                text += '</u>'
            text = ' '.join(unicodedata.normalize('NFC', text).split())
            if text:
                yield text


def convert(path, slug, title, mc, written, first_sign):
    with pymupdf.open(path) as doc:
        pages = [p.get_text() for p in doc]
        key = next(i for i, s in enumerate(pages) if 'HƯỚNG DẪN GIẢI' in s)
        # Some keys are printed column-first. Never infer the number from position.
        pairs = re.findall(r'(?<!\d)(\d{1,2})\.\s*([A-D])\b', pages[key])[:mc]
        answers = {int(q): a for q, a in pairs}
        if sorted(answers) != list(range(1, mc + 1)):
            raise ValueError(f'{slug}: invalid answer table')
        pdf = '../../' + path.name
        parts = [f'# Hà Nội · {title}', f'[Mục lục](../README.md) · [PDF gốc]({pdf}) · '
                 f'{mc} câu trắc nghiệm' + (f' + {written} câu viết' if written else ''),
                 '> Bản trích xuất cục bộ. Đáp án theo Loigiaihay.com, không phải đáp án đã thẩm định. '
                 'Kiểm tra phần gạch chân, hình và lỗi đánh máy trong PDF trước khi dạy.']
        if slug in NOTES:
            parts.append('> Lưu ý khi chữa bài: ' + NOTES[slug])
        questions = []
        signs = {}
        for index, page in enumerate(doc):
            if index == key:
                parts += ['## Đáp án và hướng dẫn trong bản gốc',
                          '<details>\n<summary>Xem đáp án trắc nghiệm theo số câu</summary>\n',
                          '\n\n'.join(' · '.join(f'{i}. {answers[i]}' for i in range(start, min(start+10, mc+1)))
                                      for start in range(1, mc+1, 10)), '</details>']
            parts.append(f'## Trang {index+1} · [PDF]({pdf}#page={index+1})')
            if first_sign and index < key:
                for image in sorted(page.get_image_info(), key=lambda img: img['bbox'][1]):
                    rect = pymupdf.Rect(image['bbox'])
                    if 80 < rect.width < 300 and rect.height > 35:
                        q = first_sign + len(signs)
                        name = f'{slug}-q{q}.png'
                        signs[q] = name
                        page.get_pixmap(clip=rect, matrix=pymupdf.Matrix(2, 2)).save(OUT / name)
            if index == key:
                # Keep the explanation or written answers after the table, not a second copy of the key.
                end = list(re.finditer(r'(?<!\d)\d{1,2}\.\s*[A-D]\b', pages[index]))[mc-1].end()
                tail = pages[index][end:].strip()
                if tail:
                    parts.append(tail)
                else:
                    parts.append('Bảng đáp án ở trên. PDF không kèm lời giải chi tiết.')
                continue
            for line in lines(page, index < key):
                if index < key:
                    # A few labels omit “Question”; the four final blanks can share a line.
                    line = re.sub(r'^(29|30|34)\. (?=What)', r'Question \1. ', line)
                    line = re.sub(r'_{2,}', lambda m: '`' + m[0] + '`', line)
                    for chunk in re.split(r'(?=Question\s+\d+[.:])', line):
                        chunk = chunk.strip()
                        if not chunk:
                            continue
                        match = re.match(r'Question\s+(\d+)[.:]\s*', chunk)
                        if match:
                            q = int(match[1])
                            questions.append(q)
                            parts.append(f'### Question {q}')
                            if q in signs:
                                parts.append(f'![Hình câu {q}]({signs[q]})')
                            chunk = chunk[match.end():]
                        if chunk:
                            for piece in re.split(r'\s+(?=[B-D]\.\s)', chunk):
                                add_line(parts, piece)
                else:
                    add_line(parts, line)
        if questions != list(range(1, mc + written + 1)):
            raise ValueError(f'{slug}: check question sequence: {questions}')
        if len(signs) != (2 if first_sign else 0):
            raise ValueError(f'{slug}: check sign images')
        text = '\n\n'.join(parts) + '\n'
        if '\ufffd' in text or (text.count('<u>') < 8):
            raise ValueError(f'{slug}: verify encoding or pronunciation marks')
        (OUT / (slug + '.md')).write_text(text, encoding='utf-8')
        print(f'{slug}: {len(doc)} pages, {len(questions)} questions, {len(answers)} keys, {len(signs)} signs')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for suffix, *paper in PAPERS:
        paths = list(ROOT.glob(f'de-*-{suffix}.pdf'))
        if len(paths) != 1:
            raise SystemExit(f'Expected one de-*-{suffix}.pdf in {ROOT}')
        convert(paths[0], *paper)
