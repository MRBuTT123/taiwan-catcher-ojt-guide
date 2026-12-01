"""
Build Bilingual (Vietnamese - English) OJT Report for Taiwan Catcher (KingKong Arcade)
Output: Taiwan_Catcher_OJT_Report_Bilingual.docx
"""

import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_DOCX = os.path.join(BASE_DIR, "Taiwan_Catcher_OJT_Report_Bilingual.docx")

UPLOAD_DIR = r"C:\Users\duyng\.gemini\antigravity\brain\a15564d6-022f-4213-960e-06dfaab106da\.user_uploaded"
IMG_CABINET = os.path.join(UPLOAD_DIR, "media_1796100181627_f2054da7.jpg")
IMG_CLAW_BLACK = os.path.join(UPLOAD_DIR, "media_1796100249606_a37805ca.jpg")
IMG_GANTRY = os.path.join(UPLOAD_DIR, "media_1796100264699_3a9b0b4f.jpg")
IMG_CLAW_WHITE_SNACK = os.path.join(UPLOAD_DIR, "media_1796100276301_01924865.jpg")

# ---------------------------------------------------------------------------
# Brand Palette (KingKong Arcade Inspired)
# ---------------------------------------------------------------------------
HEX_DARK = "1E242B"        # Deep charcoal header / headings
HEX_GOLD = "E5A000"        # KingKong Arcade gold accent
HEX_GOLD_DARK = "B87D00"   # Deep amber for labels
HEX_GOLD_BG = "FFF9E6"     # Soft warm yellow callout tint
HEX_ROW_ALT = "F6F8FA"     # Subtle alternating row gray
HEX_BORDER = "D8DEE6"      # Crisp table border gray
HEX_PLACEHOLDER_BG = "F9FAFB"
HEX_PLACEHOLDER_BD = "9AA5B1"
HEX_WARN_BG = "FDF2F2"     # Soft red warning tint
HEX_WARN_BD = "C53030"     # Alert red accent
HEX_TIP_BG = "EEF6FF"      # Soft blue info tint
HEX_TIP_BD = "2B6CB0"      # Info blue accent

RGB_DARK = RGBColor(0x1E, 0x24, 0x2B)
RGB_BODY = RGBColor(0x2D, 0x37, 0x48)
RGB_MUTED = RGBColor(0x5A, 0x67, 0x77)
RGB_GOLD_DARK = RGBColor(0xB8, 0x7D, 0x00)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
RGB_WARN = RGBColor(0xB9, 0x1C, 0x1C)
RGB_TIP = RGBColor(0x1E, 0x4E, 0x8C)

FONT_NAME = "Segoe UI"


# ---------------------------------------------------------------------------
# XML Helpers
# ---------------------------------------------------------------------------
def set_cell_shading(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    for old in tcPr.findall(qn("w:shd")):
        tcPr.remove(old)
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)


def set_cell_margins(cell, top=100, bottom=100, left=140, right=140):
    """Margins in dxa (1 pt = 20 dxa)."""
    tcPr = cell._tc.get_or_add_tcPr()
    for old in tcPr.findall(qn("w:tcMar")):
        tcPr.remove(old)
    tcMar = OxmlElement("w:tcMar")
    for side, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_cell_borders(cell, top=None, bottom=None, left=None, right=None):
    """Each side: dict(val='single'|'dashed'|'none', sz='4', color='D8DEE6')"""
    tcPr = cell._tc.get_or_add_tcPr()
    for old in tcPr.findall(qn("w:tcBorders")):
        tcPr.remove(old)
    tcBorders = OxmlElement("w:tcBorders")
    for side, spec in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        if spec is None:
            continue
        el = OxmlElement(f"w:{side}")
        el.set(qn("w:val"), spec.get("val", "single"))
        if spec.get("val", "single") != "none":
            el.set(qn("w:sz"), str(spec.get("sz", "4")))
            el.set(qn("w:space"), "0")
            el.set(qn("w:color"), spec.get("color", HEX_BORDER))
        tcBorders.append(el)
    tcPr.append(tcBorders)


def set_table_borders_none(table):
    tblPr = table._tbl.tblPr
    for old in tblPr.findall(qn("w:tblBorders")):
        tblPr.remove(old)
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="none"/><w:left w:val="none"/>'
        '<w:bottom w:val="none"/><w:right w:val="none"/>'
        '<w:insideH w:val="none"/><w:insideV w:val="none"/>'
        "</w:tblBorders>"
    )
    tblPr.append(borders)


def set_table_fixed_layout(table, total_width_inches, col_widths_inches):
    tblPr = table._tbl.tblPr
    for old in tblPr.findall(qn("w:tblW")):
        tblPr.remove(old)
    tblW = OxmlElement("w:tblW")
    tblW.set(qn("w:w"), str(int(total_width_inches * 1440)))
    tblW.set(qn("w:type"), "dxa")
    tblPr.append(tblW)

    for old in tblPr.findall(qn("w:tblLayout")):
        tblPr.remove(old)
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)

    # Set tblGrid explicitly
    for old in table._tbl.findall(qn("w:tblGrid")):
        table._tbl.remove(old)
    tblGrid = OxmlElement("w:tblGrid")
    for w in col_widths_inches:
        gc = OxmlElement("w:gridCol")
        gc.set(qn("w:w"), str(int(w * 1440)))
        tblGrid.append(gc)
    tblPr.addnext(tblGrid)

    for row in table.rows:
        for idx, w in enumerate(col_widths_inches):
            cell = row.cells[idx]
            tcPr = cell._tc.get_or_add_tcPr()
            for old in tcPr.findall(qn("w:tcW")):
                tcPr.remove(old)
            tcW = OxmlElement("w:tcW")
            tcW.set(qn("w:w"), str(int(w * 1440)))
            tcW.set(qn("w:type"), "dxa")
            tcPr.append(tcW)


def set_row_cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:cantSplit")) is None:
        trPr.append(OxmlElement("w:cantSplit"))


def set_row_header(row):
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:tblHeader")) is None:
        trPr.append(OxmlElement("w:tblHeader"))


def add_page_number_field(paragraph):
    run = paragraph.add_run("Trang / Page ")
    run.font.name = FONT_NAME
    run.font.size = Pt(8.5)
    run.font.color.rgb = RGB_MUTED

    for field_name, sep in [("PAGE", " / "), ("NUMPAGES", "")]:
        r_begin = paragraph.add_run()
        r_begin.font.name = FONT_NAME
        r_begin.font.size = Pt(8.5)
        r_begin.font.color.rgb = RGB_MUTED
        fld1 = OxmlElement("w:fldChar")
        fld1.set(qn("w:fldCharType"), "begin")
        r_begin._r.append(fld1)

        r_instr = paragraph.add_run()
        r_instr.font.name = FONT_NAME
        r_instr.font.size = Pt(8.5)
        r_instr.font.color.rgb = RGB_MUTED
        instr = OxmlElement("w:instrText")
        instr.set(qn("xml:space"), "preserve")
        instr.text = f" {field_name} "
        r_instr._r.append(instr)

        r_end = paragraph.add_run()
        r_end.font.name = FONT_NAME
        r_end.font.size = Pt(8.5)
        r_end.font.color.rgb = RGB_MUTED
        fld2 = OxmlElement("w:fldChar")
        fld2.set(qn("w:fldCharType"), "end")
        r_end._r.append(fld2)

        if sep:
            r_sep = paragraph.add_run(sep)
            r_sep.font.name = FONT_NAME
            r_sep.font.size = Pt(8.5)
            r_sep.font.color.rgb = RGB_MUTED


# ---------------------------------------------------------------------------
# Styled Document Building Blocks
# ---------------------------------------------------------------------------
CONTENT_WIDTH = 7.1  # Letter 8.5 - 2*0.7 margins = 7.1 inches


def add_spacer(doc, pts=6):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(pts)
    p.paragraph_format.line_spacing = 1.0
    return p


def add_tiny_spacer(doc, pts=3):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(pts)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run()
    r.font.size = Pt(2)
    return p


def add_section_header(doc, num_str, title_vi, title_en):
    """Distinct dark-badge + gold-underline bilingual section header."""
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [0.55, CONTENT_WIDTH - 0.55])

    c0, c1 = tbl.rows[0].cells
    set_row_cant_split(tbl.rows[0])

    # Left dark badge with gold number
    set_cell_shading(c0, HEX_DARK)
    set_cell_margins(c0, top=90, bottom=90, left=60, right=60)
    c0.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    p0 = c0.paragraphs[0]
    p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p0.paragraph_format.space_before = Pt(0)
    p0.paragraph_format.space_after = Pt(0)
    p0.paragraph_format.keep_with_next = True
    r0 = p0.add_run(num_str)
    r0.bold = True
    r0.font.name = FONT_NAME
    r0.font.size = Pt(13)
    r0.font.color.rgb = RGBColor(0xFF, 0xC9, 0x33)

    # Right title cell with gold bottom border
    set_cell_shading(c1, "FBFBFD")
    set_cell_margins(c1, top=70, bottom=70, left=140, right=100)
    set_cell_borders(c1, bottom={"val": "single", "sz": "16", "color": HEX_GOLD})
    c1.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    p1 = c1.paragraphs[0]
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(1)
    p1.paragraph_format.keep_with_next = True
    r_vi = p1.add_run(title_vi)
    r_vi.bold = True
    r_vi.font.name = FONT_NAME
    r_vi.font.size = Pt(12.5)
    r_vi.font.color.rgb = RGB_DARK

    p2 = c1.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.keep_with_next = True
    r_en = p2.add_run(title_en)
    r_en.italic = True
    r_en.font.name = FONT_NAME
    r_en.font.size = Pt(9.5)
    r_en.font.color.rgb = RGB_MUTED

    add_spacer(doc, 6)


def add_subheading(doc, title_vi, title_en):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    r1 = p.add_run(title_vi)
    r1.bold = True
    r1.font.name = FONT_NAME
    r1.font.size = Pt(10.5)
    r1.font.color.rgb = RGB_DARK
    if title_en:
        r2 = p.add_run(f"  |  {title_en}")
        r2.bold = True
        r2.font.name = FONT_NAME
        r2.font.size = Pt(9.5)
        r2.font.color.rgb = RGB_GOLD_DARK
    return p


def add_bilingual_para(doc, vi_text, en_text, lead_vi=None, lead_en=None, space_after=5):
    """Stacked Vietnamese (crisp dark) + English (clean muted italic) paragraph."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15

    if lead_vi:
        rl = p.add_run(lead_vi)
        rl.bold = True
        rl.font.name = FONT_NAME
        rl.font.size = Pt(9.8)
        rl.font.color.rgb = RGB_DARK
    rv = p.add_run(vi_text)
    rv.font.name = FONT_NAME
    rv.font.size = Pt(9.8)
    rv.font.color.rgb = RGB_BODY

    if en_text:
        p.add_run("\n")
        if lead_en:
            rle = p.add_run(lead_en)
            rle.bold = True
            rle.italic = True
            rle.font.name = FONT_NAME
            rle.font.size = Pt(9.0)
            rle.font.color.rgb = RGB_MUTED
        re_ = p.add_run(en_text)
        re_.italic = True
        re_.font.name = FONT_NAME
        re_.font.size = Pt(9.0)
        re_.font.color.rgb = RGB_MUTED
    return p


def add_bilingual_bullet(doc, lead_vi, vi_text, lead_en, en_text, space_after=4):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.22)
    p.paragraph_format.first_line_indent = Inches(-0.14)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15

    rb = p.add_run("▸ ")
    rb.bold = True
    rb.font.name = FONT_NAME
    rb.font.size = Pt(9.5)
    rb.font.color.rgb = RGB_GOLD_DARK

    if lead_vi:
        rl = p.add_run(lead_vi)
        rl.bold = True
        rl.font.name = FONT_NAME
        rl.font.size = Pt(9.6)
        rl.font.color.rgb = RGB_DARK
    rv = p.add_run(vi_text)
    rv.font.name = FONT_NAME
    rv.font.size = Pt(9.6)
    rv.font.color.rgb = RGB_BODY

    if en_text:
        p.add_run("\n")
        if lead_en:
            rle = p.add_run(lead_en)
            rle.bold = True
            rle.italic = True
            rle.font.name = FONT_NAME
            rle.font.size = Pt(8.8)
            rle.font.color.rgb = RGB_MUTED
        re_ = p.add_run(en_text)
        re_.italic = True
        re_.font.name = FONT_NAME
        re_.font.size = Pt(8.8)
        re_.font.color.rgb = RGB_MUTED
    return p


def add_callout_box(doc, title_vi, title_en, body_vi, body_en, style="gold", compact=False):
    """Shaded callout card with thick left accent bar."""
    if style == "warn":
        bg, bd, title_rgb = HEX_WARN_BG, HEX_WARN_BD, RGB_WARN
    elif style == "tip":
        bg, bd, title_rgb = HEX_TIP_BG, HEX_TIP_BD, RGB_TIP
    else:
        bg, bd, title_rgb = HEX_GOLD_BG, HEX_GOLD, RGB_GOLD_DARK

    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [CONTENT_WIDTH])
    set_row_cant_split(tbl.rows[0])

    cell = tbl.rows[0].cells[0]
    set_cell_shading(cell, bg)
    vpad = 65 if compact else 110
    set_cell_margins(cell, top=vpad, bottom=vpad, left=160 if compact else 180, right=140 if compact else 160)
    set_cell_borders(
        cell,
        left={"val": "single", "sz": "24", "color": bd},
        top={"val": "single", "sz": "4", "color": HEX_BORDER},
        bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
        right={"val": "single", "sz": "4", "color": HEX_BORDER},
    )

    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2 if compact else 3)
    p.paragraph_format.line_spacing = 1.08 if compact else 1.15
    rt = p.add_run(title_vi)
    rt.bold = True
    rt.font.name = FONT_NAME
    rt.font.size = Pt(9.0 if compact else 9.8)
    rt.font.color.rgb = title_rgb
    if title_en:
        rte = p.add_run(f"  /  {title_en}")
        rte.bold = True
        rte.font.name = FONT_NAME
        rte.font.size = Pt(8.4 if compact else 9.2)
        rte.font.color.rgb = title_rgb

    pb = cell.add_paragraph()
    pb.paragraph_format.space_before = Pt(0)
    pb.paragraph_format.space_after = Pt(0)
    pb.paragraph_format.line_spacing = 1.08 if compact else 1.15
    rv = pb.add_run(body_vi)
    rv.font.name = FONT_NAME
    rv.font.size = Pt(8.4 if compact else 9.4)
    rv.font.color.rgb = RGB_BODY
    if body_en:
        pb.add_run("\n")
        re_ = pb.add_run(body_en)
        re_.italic = True
        re_.font.name = FONT_NAME
        re_.font.size = Pt(7.9 if compact else 8.8)
        re_.font.color.rgb = RGB_MUTED

    if not compact:
        add_spacer(doc, 6)


def add_photo_placeholder(doc, label_vi, label_en, height_pts=42, space_after=5):
    """Clean dashed-border drop zone for adding actual photos later."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [CONTENT_WIDTH])
    set_row_cant_split(tbl.rows[0])

    # Set minimum row height
    trPr = tbl.rows[0]._tr.get_or_add_trPr()
    trHeight = OxmlElement("w:trHeight")
    trHeight.set(qn("w:val"), str(int(height_pts * 20)))
    trHeight.set(qn("w:hRule"), "atLeast")
    trPr.append(trHeight)

    cell = tbl.rows[0].cells[0]
    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    set_cell_shading(cell, HEX_PLACEHOLDER_BG)
    set_cell_margins(cell, top=70, bottom=70, left=140, right=140)
    dashed = {"val": "dashed", "sz": "8", "color": HEX_PLACEHOLDER_BD}
    set_cell_borders(cell, top=dashed, bottom=dashed, left=dashed, right=dashed)

    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.12

    r1 = p.add_run(f"[ CHÈN ẢNH THỰC TẾ: {label_vi} ]")
    r1.bold = True
    r1.font.name = FONT_NAME
    r1.font.size = Pt(8.8)
    r1.font.color.rgb = RGB_MUTED

    p.add_run("\n")
    r2 = p.add_run(f"[ INSERT ACTUAL PHOTO: {label_en} ]")
    r2.italic = True
    r2.font.name = FONT_NAME
    r2.font.size = Pt(8.1)
    r2.font.color.rgb = RGBColor(0x7B, 0x87, 0x94)

    add_spacer(doc, space_after)


def add_two_photo_grid(doc, img1_path, cap1_vi, cap1_en, img2_path, cap2_vi, cap2_en, img_width=1.82):
    """Side-by-side framed photo showcase with bilingual captions."""
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    col_w = (CONTENT_WIDTH - 0.16) / 2.0
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [col_w + 0.08, col_w + 0.08])
    set_row_cant_split(tbl.rows[0])

    border_spec = {"val": "single", "sz": "4", "color": HEX_BORDER}
    items = [(img1_path, cap1_vi, cap1_en), (img2_path, cap2_vi, cap2_en)]
    for idx, (path, c_vi, c_en) in enumerate(items):
        cell = tbl.rows[0].cells[idx]
        set_cell_shading(cell, "FFFFFF")
        set_cell_margins(cell, top=75, bottom=70, left=85, right=85)
        set_cell_borders(cell, top=border_spec, bottom=border_spec, left=border_spec, right=border_spec)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP

        p_img = cell.paragraphs[0]
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(0)
        p_img.paragraph_format.space_after = Pt(4)
        p_img.paragraph_format.keep_with_next = True
        if os.path.exists(path):
            p_img.add_run().add_picture(path, width=Inches(img_width))

        p_cap = cell.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_before = Pt(0)
        p_cap.paragraph_format.space_after = Pt(0)
        p_cap.paragraph_format.line_spacing = 1.08
        rv = p_cap.add_run(c_vi)
        rv.bold = True
        rv.font.name = FONT_NAME
        rv.font.size = Pt(8.3)
        rv.font.color.rgb = RGB_DARK
        p_cap.add_run("\n")
        re_ = p_cap.add_run(c_en)
        re_.italic = True
        re_.font.name = FONT_NAME
        re_.font.size = Pt(7.8)
        re_.font.color.rgb = RGB_MUTED

    add_spacer(doc, 5)


# ---------------------------------------------------------------------------
# Main Document Builder
# ---------------------------------------------------------------------------
def build_document():
    doc = Document()

    # Page setup: Letter, clean 0.7 in L/R, 0.6 in T/B
    for section in doc.sections:
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)
        section.left_margin = Inches(0.7)
        section.right_margin = Inches(0.7)
        section.top_margin = Inches(0.6)
        section.bottom_margin = Inches(0.6)
        section.different_first_page_header_footer = False

        # Subtle Footer
        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        r_left = fp.add_run("Taiwan Catcher OJT Report (VI / EN)   •   ")
        r_left.font.name = FONT_NAME
        r_left.font.size = Pt(8.5)
        r_left.font.color.rgb = RGB_MUTED
        add_page_number_field(fp)

    # Normal style defaults
    normal = doc.styles["Normal"]
    normal.font.name = FONT_NAME
    normal.font.size = Pt(9.8)
    normal.font.color.rgb = RGB_BODY

    # =========================================================================
    # CLEAN HEADER BANNER (No administrative boilerplate)
    # =========================================================================
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(banner)
    set_table_fixed_layout(banner, CONTENT_WIDTH, [CONTENT_WIDTH])
    set_row_cant_split(banner.rows[0])

    bcell = banner.rows[0].cells[0]
    set_cell_shading(bcell, HEX_DARK)
    set_cell_margins(bcell, top=180, bottom=180, left=220, right=220)
    set_cell_borders(bcell, bottom={"val": "single", "sz": "36", "color": HEX_GOLD})

    bp0 = bcell.paragraphs[0]
    bp0.paragraph_format.space_before = Pt(0)
    bp0.paragraph_format.space_after = Pt(4)
    r_kicker = bp0.add_run("ON-THE-JOB TRAINING (OJT) REPORT  •  KINGKONG ARCADE")
    r_kicker.bold = True
    r_kicker.font.name = FONT_NAME
    r_kicker.font.size = Pt(8.8)
    r_kicker.font.color.rgb = RGBColor(0xFF, 0xC9, 0x33)

    bp1 = bcell.add_paragraph()
    bp1.paragraph_format.space_before = Pt(0)
    bp1.paragraph_format.space_after = Pt(3)
    r_title_vi = bp1.add_run("BÁO CÁO ĐÀO TẠO THỰC TẾ VẬN HÀNH MÁY TAIWAN CATCHER")
    r_title_vi.bold = True
    r_title_vi.font.name = FONT_NAME
    r_title_vi.font.size = Pt(14.5)
    r_title_vi.font.color.rgb = RGB_WHITE

    bp2 = bcell.add_paragraph()
    bp2.paragraph_format.space_before = Pt(0)
    bp2.paragraph_format.space_after = Pt(0)
    r_title_en = bp2.add_run(
        "Taiwan Catcher Technical Play, Board Settings (A / B / D), Plush Display SOP & Calibration Guide"
    )
    r_title_en.italic = True
    r_title_en.font.name = FONT_NAME
    r_title_en.font.size = Pt(9.8)
    r_title_en.font.color.rgb = RGBColor(0xD1, 0xD5, 0xDB)

    add_spacer(doc, 8)

    # =========================================================================
    # SECTION 1: KEY OBJECTIVES & PHILOSOPHY
    # =========================================================================
    add_section_header(
        doc,
        "01",
        "MỤC TIÊU CỐT LÕI & TƯ DUY VẬN HÀNH",
        "Key Objectives & Taiwan Catcher Philosophy",
    )

    add_bilingual_para(
        doc,
        "Trong đợt đào tạo thực tế (OJT), trọng tâm là hiểu bản chất vận hành máy gắp thú kiểu Đài Loan (Taiwan Catcher): xây dựng trải nghiệm chơi dựa trên kỹ năng thực sự thay vì để khách hàng chỉ chờ lượt trúng đảm bảo (guaranteed grab). Sau khi thực hành thành thục kỹ thuật lắc càng, cảm giác chơi rất thú vị — phá bỏ hoàn toàn rào cản suy nghĩ rằng máy gắp thú chỉ dựa vào may rủi (pure luck, no skill involved).",
        "During on-the-job training (OJT), the primary focus was mastering the Taiwan Catcher philosophy: delivering a genuinely skill-based experience rather than leaving customers waiting purely for a guaranteed grab. Practicing the claw swing technique hands-on proved how engaging the game truly is — breaking the common misconception that claw machines rely strictly on luck with no skill involved.",
        space_after=7,
    )

    # 3-Pillar Key Objective Cards
    pillars_tbl = doc.add_table(rows=1, cols=3)
    pillars_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(pillars_tbl)
    pw = CONTENT_WIDTH / 3.0
    set_table_fixed_layout(pillars_tbl, CONTENT_WIDTH, [pw, pw, pw])
    set_row_cant_split(pillars_tbl.rows[0])

    pillars = [
        (
            "1. TRƯNG BÀY HẤP DẪN",
            "Attractive Display",
            "Hàng hóa trông đầy đặn, gọn gàng, chỉn chu và bắt mắt ngay từ ánh nhìn đầu tiên.",
            "Prizes should look full, organized, and visually appealing.",
        ),
        (
            "2. ĐỘ KHÓ CÂN BẰNG",
            "Balanced Difficulty",
            "Đủ tính thử thách để giữ lợi nhuận nhưng vẫn cho phép khách thắng bằng kỹ năng.",
            "Challenging yet fair — players can win through skill.",
        ),
        (
            "3. TRẢI NGHIỆM MƯỢT MÀ",
            "Smooth Gameplay",
            "Lực càng, tốc độ di chuyển và nhịp thời gian phối hợp đồng bộ để tạo cảm giác chơi vui.",
            "Claw strength, speed, and timing work together smoothly.",
        ),
    ]
    for idx, (t_vi, t_en, d_vi, d_en) in enumerate(pillars):
        c = pillars_tbl.rows[0].cells[idx]
        set_cell_shading(c, HEX_GOLD_BG)
        set_cell_margins(c, top=100, bottom=100, left=110, right=110)
        set_cell_borders(
            c,
            top={"val": "single", "sz": "18", "color": HEX_GOLD},
            bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
            left={"val": "single", "sz": "4", "color": HEX_BORDER},
            right={"val": "single", "sz": "4", "color": HEX_BORDER},
        )
        p = c.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2)
        rt = p.add_run(t_vi)
        rt.bold = True
        rt.font.name = FONT_NAME
        rt.font.size = Pt(9.2)
        rt.font.color.rgb = RGB_DARK

        p_en = c.add_paragraph()
        p_en.paragraph_format.space_before = Pt(0)
        p_en.paragraph_format.space_after = Pt(4)
        re_t = p_en.add_run(t_en)
        re_t.bold = True
        re_t.italic = True
        re_t.font.name = FONT_NAME
        re_t.font.size = Pt(8.6)
        re_t.font.color.rgb = RGB_GOLD_DARK

        p_b = c.add_paragraph()
        p_b.paragraph_format.space_before = Pt(0)
        p_b.paragraph_format.space_after = Pt(0)
        p_b.paragraph_format.line_spacing = 1.12
        rbv = p_b.add_run(d_vi)
        rbv.font.name = FONT_NAME
        rbv.font.size = Pt(8.7)
        rbv.font.color.rgb = RGB_BODY
        p_b.add_run("\n")
        rbe = p_b.add_run(d_en)
        rbe.italic = True
        rbe.font.name = FONT_NAME
        rbe.font.size = Pt(8.2)
        rbe.font.color.rgb = RGB_MUTED

    add_spacer(doc, 8)

    # Real machine showcase (Photo 1 + Photo 3) - sized to fit cleanly on Page 1
    add_two_photo_grid(
        doc,
        IMG_CABINET,
        "Hình 1: Tổng thể máy Taiwan Catcher (KingKong Arcade)",
        "Fig 1: KingKong Arcade cabinet, front-left chute & L-shaped acrylic barrier",
        IMG_GANTRY,
        "Hình 2: Cụm thanh ray gantry & hộp motor di chuyển càng",
        "Fig 2: Overhead X/Y gantry rails & claw carriage motor unit",
        img_width=1.82,
    )

    # =========================================================================
    # SECTION 2: PLAYING TECHNIQUE & 2-STAGE MECHANICS
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "02",
        "KỸ THUẬT CHƠI CHUẨN & NGUYÊN LÝ 2 GIAI ĐOẠN",
        "Playing Technique & 2-Stage Swing Mechanics",
    )

    add_bilingual_para(
        doc,
        "Để chơi đúng chuẩn Taiwan Catcher và thực hiện kỹ thuật lắc cần (swing) hiệu quả, cần nắm vững 2 giai đoạn cốt lõi (2 stages): Lui về (Swing-back) và Kẹp (Grab). Đồng thời, tốc độ càng trên máy phải được thiết lập khớp với nhịp chơi này để người chơi dễ cảm nhận độ văng và chủ động điều khiển.",
        "Proper Taiwan Catcher play centers on mastering how to swing the claw across 2 core stages: Swing-back (retract) and Grab (advance). Machine claw speed must be tuned specifically to match this 2-stage rhythm so players enjoy active skill-based control instead of waiting passively for guaranteed payouts.",
        space_after=6,
    )

    # 2-Stage Summary Table
    stage_tbl = doc.add_table(rows=3, cols=3)
    stage_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(stage_tbl)
    set_table_fixed_layout(stage_tbl, CONTENT_WIDTH, [1.25, 2.95, 2.90])

    s_headers = ["Giai đoạn / Stage", "Thao tác & Chuyển động (VI)", "Action & Mechanics (EN)"]
    hdr_row = stage_tbl.rows[0]
    set_row_header(hdr_row)
    set_row_cant_split(hdr_row)
    for idx, text in enumerate(s_headers):
        cell = hdr_row.cells[idx]
        set_cell_shading(cell, HEX_DARK)
        set_cell_margins(cell, top=85, bottom=85, left=100, right=100)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(text)
        r.bold = True
        r.font.name = FONT_NAME
        r.font.size = Pt(9.0)
        r.font.color.rgb = RGB_WHITE

    stage_rows = [
        (
            "Stage 1\nLui về / Swing",
            "Lắc càng tạo đà trước khi thả. Khi càng bắt đầu hạ xuống, càng phải đu/văng về phía miệng lỗ rơi.",
            "Swing the claw before dropping so that as it descends, the claw swings backward toward the drop chute.",
        ),
        (
            "Stage 2\nGrab / Tiến tới",
            "Canh đúng nhịp khi càng tiến về phía trước để bấm kẹp (grab) trúng thú, sau đó càng nâng lên và tạo đà kéo/hất thú về phía lỗ.",
            "Time the grab as the claw swings forward into the prize, allowing the upward lift and return motion to carry or toss the prize toward the chute.",
        ),
    ]
    for r_idx, (c0_t, c1_t, c2_t) in enumerate(stage_rows, start=1):
        row = stage_tbl.rows[r_idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if r_idx % 2 == 1 else HEX_ROW_ALT
        bd = {"val": "single", "sz": "4", "color": HEX_BORDER}
        for c_idx, val in enumerate([c0_t, c1_t, c2_t]):
            cell = row.cells[c_idx]
            set_cell_shading(cell, HEX_GOLD_BG if c_idx == 0 else bg)
            set_cell_margins(cell, top=85, bottom=85, left=100, right=100)
            set_cell_borders(cell, top=bd, bottom=bd, left=bd, right=bd)
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
            r = p.add_run(val)
            r.font.name = FONT_NAME
            if c_idx == 0:
                r.bold = True
                r.font.size = Pt(9.2)
                r.font.color.rgb = RGB_DARK
            elif c_idx == 1:
                r.font.size = Pt(9.2)
                r.font.color.rgb = RGB_BODY
            else:
                r.italic = True
                r.font.size = Pt(8.8)
                r.font.color.rgb = RGB_MUTED

    add_spacer(doc, 6)

    add_callout_box(
        doc,
        "Ghi chú trực quan 3D",
        "3D Visual Reference Note",
        "Quỹ đạo lắc càng 2 giai đoạn (hạ càng văng về lỗ → tiến tới kẹp → nhấc lên & hất về lỗ) sẽ được minh họa động trực quan trên bản Web 3D (Giai đoạn 2) để nhân sự mới dễ quan sát góc xoay 360°.",
        "The 2-stage claw trajectory (swing-down toward chute → advance & grab → lift & toss) will be animated interactively in the upcoming 3D Web Guide (Phase 2) for easy 360° training.",
        style="tip",
    )

    add_photo_placeholder(
        doc,
        "Ảnh minh họa kỹ thuật lắc càng 2 giai đoạn (tùy chọn bổ sung)",
        "2-Stage Claw Swing Technique Photo (Optional)",
        height_pts=38,
        space_after=8,
    )

    # =========================================================================
    # SECTION 3: MACHINE SETTINGS REFERENCE (English Specs + VI Notes)
    # =========================================================================
    add_section_header(
        doc,
        "03",
        "HƯỚNG DẪN CÀI ĐẶT THÔNG SỐ MÁY (A / B / D & SELF-DIAGNOSIS)",
        "Machine Settings Reference (English Controller Parameters & Bilingual Notes)",
    )

    # --- 3A. General Settings ---
    add_subheading(doc, "A. General Settings", "Cài đặt Chung")
    add_bilingual_bullet(
        doc,
        "Thông số cơ bản: ",
        "Thiết lập số xu/lượt chơi (Token/Play), thời gian mỗi lượt (Play Time), chọn nhạc nền (Music) và âm lượng (Music Volume).",
        "Basic Parameters: ",
        "Configure Token/Play, Play Time, Music selection, and Music Volume.",
    )
    add_bilingual_bullet(
        doc,
        "Chế độ Wholesaler (Khuyến mãi nhiều lượt): ",
        "Có thể cài đặt khi khách bỏ X xu sẽ nhận được X+1 lượt chơi nhằm khuyến khích khách chơi liên tiếp nhiều lần trên cùng một máy.",
        "Wholesaler / Bulk Play Mode: ",
        "Reward players with X+1 plays when inserting X tokens, encouraging repeated attempts on the same machine.",
    )
    add_bilingual_bullet(
        doc,
        "Ghi chú trao đổi với anh Naoya (Máy Snack): ",
        "Hầu hết các máy snack có thể thiết lập mức 5 (VD: cài đặt 5 xu / gói khuyến mãi theo trao đổi — xác nhận lại đơn vị áp dụng cụ thể khi triển khai tại cửa hàng).",
        "Discussion Note with Naoya (Snack Machines): ",
        "Most snack machines can be set to 5 (confirm exact unit — e.g., 5 tokens/bundle — per store pricing target).",
        space_after=4,
    )

    # --- 3B. Advanced Settings (B1 - BM) ---
    p_adv_hdr = add_subheading(doc, "B. Advanced Settings (B1 – BM)", "Cài đặt Nâng cao Điện áp, Thời gian & Độ sâu Càng")
    p_adv_hdr.paragraph_format.page_break_before = True
    p_adv_hdr.paragraph_format.space_before = Pt(0)

    add_callout_box(
        doc,
        "Lưu ý quan trọng tại B1 (Volt Mode)",
        "Critical Note on B1 (Volt Mode)",
        "Chế độ mặc định 'Figure' sẽ ném/hất đồ vật về phía ngược lại so với lỗ rơi (vào trong máy) khi càng lên đến đỉnh; chế độ 'Doll' và 'BigDoll' sẽ giữ và kéo đồ về tận miệng lỗ. Nếu muốn càng KHÔNG ném ngược khi lên đỉnh, bắt buộc chỉnh thêm phần Low Volt Method: Top → Low V.",
        "Default 'Figure' mode tosses the prize backward (away from the drop chute, inward into the cabinet) when the claw reaches the top; 'Doll' and 'BigDoll' continue holding and carry it back to the chute. To prevent top-tossing, also adjust Low Volt Method: Top → Low V.",
        style="gold",
    )

    # Full 21-Row Advanced Settings Table
    adv_data = [
        (
            "B1",
            "Volt Mode",
            'Default: "Figure"\n(Doll / BigDoll / Figure)',
            '"Figure" tosses the prize when the claw reaches the top; "Doll" & "BigDoll" hold and pull the prize back to the chute. To stop top-tossing, also set Low Volt Method: Top → Low V.',
            'Chế độ "Figure" ném hàng khi càng lên đỉnh; "Doll"/"BigDoll" giữ kéo về lỗ. Muốn không ném khi lên đỉnh cần chỉnh thêm Low Volt Method (Top → Low V).',
        ),
        (
            "B2",
            "Strong-V",
            "30.0 (Plush)",
            "Initial gripping voltage when closing on the prize. Default is 30.0 for plush toys.",
            "Điện áp kẹp mạnh ban đầu khi càng đóng giữ thú. Mặc định 30.0 cho gấu bông.",
        ),
        (
            "B3",
            "Mid-V1",
            "50.0 (Plush)\n40.0 (Snacks)",
            "Intermediate holding voltage during lift/return. Default 50.0 for plush toys; 40.0 for snacks.",
            "Điện áp giữ trung gian khi nhấc/kéo hàng. Mặc định 50.0 cho gấu bông; 40.0 cho snack.",
        ),
        (
            "B4",
            "Mid-V2",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "B5",
            "Weak-V",
            "Default: 0",
            "Weak/release voltage stage. Default is 0.",
            "Điện áp thả yếu. Mặc định bằng 0.",
        ),
        (
            "B6",
            "Strong-V Time",
            "Default: 0.30s",
            "Duration for which Strong-V is applied during grab.",
            "Thời gian duy trì lực kẹp mạnh (Strong-V). Mặc định 0.30 giây.",
        ),
        (
            "B7",
            "Mid-V1 Time",
            "Default: 1.80s",
            "Duration of Mid-V1. If the distance between claw and prize is large, increase this value; otherwise the claw may stop prematurely while returning. Adjust by actual distance.",
            "Thời gian duy trì Mid-V1. Nếu khoảng cách từ càng đến hàng lớn cần tăng giá trị này để tránh càng dừng sớm khi đang kéo về. Chỉnh theo khoảng cách thực tế.",
        ),
        (
            "B8",
            "Mid-V2 Time",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "B9",
            "Weak-V Time",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "BA",
            "Weak-V Method",
            "No config req.",
            "No configuration required (default). Related to low-volt release behavior (see B1 note if disabling top toss).",
            "Mặc định không cần chỉnh (liên quan hành vi chuyển áp thấp — tham khảo lưu ý B1 khi muốn tắt chế độ ném).",
        ),
        (
            "BB",
            "Pull Time",
            "Default: 0.02s",
            "Adjusts waiting time before the claw releases the prize. A higher value results in a longer wait after the claw returns.",
            "Chỉnh thời gian chờ trước khi càng nhả thú (giá trị càng lớn thì chờ càng lâu sau khi càng kéo về).",
        ),
        (
            "BC",
            "Pull Power",
            "Default: 2",
            "Higher value increases the force with which the claw pulls/tosses the prize backward.",
            "Giá trị càng cao thì lực càng giật/ném thú ngược về phía sau càng mạnh.",
        ),
        (
            "BD",
            "Drop Delay",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "BE",
            "StrongVDelay",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "BF",
            "Rise Delay",
            "No config req.",
            "No configuration required.",
            "Không cần cài đặt.",
        ),
        (
            "BG",
            "SuperStrongV",
            "Default: 48.0",
            "Maximum boost gripping voltage (e.g., high-power grab mode). Default is 48.0.",
            "Điện áp kẹp siêu mạnh. Mặc định 48.0.",
        ),
        (
            "BH",
            "PullTimeDelay",
            "Conditional",
            'If BB (Pull Time) & BK (Down Time) are relatively slow, and BC (Pull Power) & BD (Drop Delay) are "Off", adjust BH to create a swinging effect as the claw returns. Decreasing PullTimeDelay yields a longer delay before opening after returning.',
            'Khi BB và BK tương đối chậm, còn BC & BD đặt "Off", chỉnh BH để tạo hiệu ứng văng (swing) khi càng kéo về. Giảm giá trị BH sẽ làm tăng độ trễ trước khi càng mở ở điểm gốc.',
        ),
        (
            "BJ",
            "Delay Loose",
            'Default: "Off"',
            'If prizes are large and slip out while returning, increase this value. Keep at "Off" unless prizes are particularly large.',
            'Nếu hàng kích thước lớn dễ bị tuột khi đang kéo về thì tăng thông số này. Nếu hàng không quá lớn nên giữ mặc định "Off".',
        ),
        (
            "BK",
            "Down Time",
            "Adjust by setup",
            "Adjusts the time it takes for the claw to descend to a specific position (also impacts swing amplitude).",
            "Chỉnh thời gian càng hạ xuống vị trí chỉ định (ảnh hưởng trực tiếp đến biên độ lắc càng).",
        ),
        (
            "BL",
            "Up Stop Delay",
            'Default: "Off"',
            'Default is "Off" (typically no adjustment needed). Controls delay before the claw stops once returned to upper position.',
            'Mặc định "Off", thường không cần chỉnh. Điều khiển độ trễ dừng khi càng đã lên đến vị trí trên cùng.',
        ),
        (
            "BM",
            "Drop Depth",
            "Adjust by setup",
            "Adjusts how far down the claw descends. Rule: If the claw fails to reach the intended lowest position, increase BK (Down Time) first, then adjust BM (Drop Depth).",
            "Chỉnh độ sâu thả càng. Quy tắc: Nếu càng chưa chạm tới độ sâu mong muốn, tăng BK (Down Time) trước rồi mới chỉnh BM (Drop Depth).",
        ),
    ]

    adv_tbl = doc.add_table(rows=len(adv_data) + 1, cols=4)
    adv_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(adv_tbl)
    set_table_fixed_layout(adv_tbl, CONTENT_WIDTH, [0.55, 1.25, 1.25, 4.05])

    hdr = adv_tbl.rows[0]
    set_row_header(hdr)
    set_row_cant_split(hdr)
    for idx, label in enumerate(["Code", "Parameter (EN)", "Default / Mode", "Technical Function (EN) & Hướng dẫn (VI)"]):
        cell = hdr.cells[idx]
        set_cell_shading(cell, HEX_DARK)
        set_cell_margins(cell, top=80, bottom=80, left=80, right=80)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(label)
        r.bold = True
        r.font.name = FONT_NAME
        r.font.size = Pt(8.8)
        r.font.color.rgb = RGB_WHITE

    bd = {"val": "single", "sz": "4", "color": HEX_BORDER}
    key_codes = {"B1", "B2", "B3", "B6", "B7", "BB", "BC", "BH", "BJ", "BK", "BM"}

    for idx, (code, param, default, en_desc, vi_desc) in enumerate(adv_data, start=1):
        row = adv_tbl.rows[idx]
        set_row_cant_split(row)
        is_key = code in key_codes
        bg = "FFFFFF" if idx % 2 == 1 else HEX_ROW_ALT

        # Code cell
        c0 = row.cells[0]
        set_cell_shading(c0, HEX_GOLD_BG if is_key else bg)
        set_cell_margins(c0, top=46, bottom=46, left=55, right=55)
        set_cell_borders(c0, top=bd, bottom=bd, left=bd, right=bd)
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(code)
        r0.bold = True
        r0.font.name = FONT_NAME
        r0.font.size = Pt(8.6)
        r0.font.color.rgb = RGB_DARK if is_key else RGB_MUTED

        # Parameter cell
        c1 = row.cells[1]
        set_cell_shading(c1, bg)
        set_cell_margins(c1, top=46, bottom=46, left=75, right=65)
        set_cell_borders(c1, top=bd, bottom=bd, left=bd, right=bd)
        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(param)
        r1.bold = is_key
        r1.font.name = FONT_NAME
        r1.font.size = Pt(8.6)
        r1.font.color.rgb = RGB_DARK if is_key else RGB_MUTED

        # Default cell
        c2 = row.cells[2]
        set_cell_shading(c2, bg)
        set_cell_margins(c2, top=46, bottom=46, left=70, right=70)
        set_cell_borders(c2, top=bd, bottom=bd, left=bd, right=bd)
        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.08
        r2 = p2.add_run(default)
        r2.font.name = FONT_NAME
        r2.font.size = Pt(8.1)
        r2.font.color.rgb = RGB_GOLD_DARK if is_key else RGB_MUTED

        # Description cell (English primary + Vietnamese operational guide)
        c3 = row.cells[3]
        set_cell_shading(c3, bg)
        set_cell_margins(c3, top=46, bottom=46, left=80, right=80)
        set_cell_borders(c3, top=bd, bottom=bd, left=bd, right=bd)
        p3 = c3.paragraphs[0]
        p3.paragraph_format.space_before = Pt(0)
        p3.paragraph_format.space_after = Pt(0)
        p3.paragraph_format.line_spacing = 1.09
        r_en = p3.add_run(en_desc)
        r_en.font.name = FONT_NAME
        r_en.font.size = Pt(8.3)
        r_en.font.color.rgb = RGB_DARK if is_key else RGB_MUTED
        p3.add_run("\n")
        r_vi = p3.add_run(f"→ {vi_desc}")
        r_vi.italic = True
        r_vi.font.name = FONT_NAME
        r_vi.font.size = Pt(8.0)
        r_vi.font.color.rgb = RGB_MUTED

    add_spacer(doc, 8)

    # --- 3D. Motor Speed & Self-Diagnosis ---
    add_subheading(doc, "D. Motor Speed (6-Axis) & Self-Diagnosis", "Tốc độ Motor 6 chiều & Tự chẩn đoán lỗi")
    add_bilingual_bullet(
        doc,
        "D — Motor Speed (6 chiều): ",
        "Điều chỉnh độc lập tốc độ di chuyển của cụm càng theo cả 6 hướng: Trái / Phải (Left / Right), Tiến / Lùi (Forward / Backward), và Xuống / Lên (Down / Up). Đặc biệt quan trọng khi đồng bộ tốc độ hạ càng với lối chơi swing 2 giai đoạn.",
        "D — Motor Speed (6 Directions): ",
        "Independently configure gantry & claw speed across all 6 axes: Left/Right, Forward/Backward, and Down/Up — crucial for tuning 2-stage swing responsiveness.",
    )
    add_bilingual_bullet(
        doc,
        "Self-Diagnosis (Tự chẩn đoán & Xử lý sự cố): ",
        "Bo mạch tích hợp chế độ tự kiểm tra (Self-Diagnosis) giúp kiểm tra nhanh cảm biến, hành trình motor và cụm càng khi cần sửa chữa hoặc khắc phục sự cố (troubleshooting).",
        "Self-Diagnosis & Troubleshooting: ",
        "Built-in diagnostic menu for inspecting machine behavior, sensors, motors, and claw assemblies during maintenance or troubleshooting.",
        space_after=6,
    )

    add_photo_placeholder(
        doc,
        "Ảnh màn hình menu cài đặt bo mạch / giao diện Self-Diagnosis",
        "Controller Menu Screen / Self-Diagnosis Display Photo",
        height_pts=40,
        space_after=2,
    )

    # =========================================================================
    # SECTION 4: PLUSH DISPLAY LAYOUT SOP (7 STEPS)
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "04",
        "SOP TRƯNG BÀY THÚ BÔNG (THEO CHUẨN NHÀ CUNG CẤP)",
        "Plush Display Layout SOP (7 Supplier Standard Steps)",
    )

    add_bilingual_para(
        doc,
        "Quy trình 7 bước trưng bày chuẩn dưới đây giúp tối ưu cả thẩm mỹ tủ máy lẫn độ khó kiểm soát được cho dòng sản phẩm thú bông (Plush). Các khung ảnh đính kèm sẵn phía dưới để bạn chèn ảnh thực tế từng bước sau khi chụp.",
        "Follow this 7-step supplier SOP to balance visual abundance with controlled, fair difficulty for plush toys. Photo slots are pre-formatted below for inserting step-by-step actual display photos.",
        space_after=6,
    )

    # Show actual claw sleeve & snack/box photos right before Steps 1-2
    add_two_photo_grid(
        doc,
        IMG_CLAW_BLACK,
        "Hình 3: Càng JS bọc mút đen (chọn mút theo độ ma sát hàng)",
        "Fig 3: Gold JS claw with black rubber tip sleeves",
        IMG_CLAW_WHITE_SNACK,
        "Hình 4: Càng JS bọc mút trắng & hộp carton độn nền máy snack",
        "Fig 4: JS claw with white tip sleeves & cardboard filler box (snack setup)",
        img_width=1.78,
    )

    sop_steps = [
        (
            "Bước 1 / Step 1",
            "Chọn sản phẩm, mút bọc càng & size máy phù hợp",
            "Select Suitable Product, Claw Sleeves & Machine Size",
            "Chọn kích thước thú bông khớp với độ mở càng, chọn loại mút bọc đầu càng (đen/trắng tùy độ ma sát cần thiết) và chọn kích thước tủ máy tương ứng với sản phẩm.",
            "Match prize dimensions with claw geometry, select appropriate rubber claw sleeves for desired grip/friction, and pair with the proper cabinet size.",
            None,  # Already illustrated by Figs 3 & 4 above
        ),
        (
            "Bước 2 / Step 2",
            "Chọn box độn nền vào các phần trong máy",
            "Fill Cabinet Base with Support Boxes",
            "Đặt các hộp/khối độn (box) vào khoang dưới của máy để nâng chiều cao trưng bày. Kích thước và số lượng box tùy chỉnh theo kích cỡ sản phẩm và tủ máy.",
            "Place filler boxes inside the cabinet base to elevate the playfield. Box dimensions and quantity depend on the specific prize and machine size.",
            ("Ảnh đặt box/khối độn nền bên trong tủ Plush", "Filler Boxes Placed Inside Plush Cabinet"),
        ),
        (
            "Bước 3 / Step 3",
            "Trưng bày 1 lớp nền Face-Up (xếp rất chặt)",
            "Arrange 1st Base Layer Face-Up (Tightly Packed)",
            "Xếp một lớp thú bông nằm ngửa mặt lên trên (face-up) làm nền, ép thật chặt và khít nhau để tạo mặt phẳng ổn định.",
            "Lay down one base layer of plush toys facing up, packed tightly together to form a solid decorative foundation.",
            ("Ảnh lớp nền Face-Up xếp khít", "Tightly Packed Face-Up Base Layer"),
        ),
        (
            "Bước 4 / Step 4",
            "Trưng bày các lớp xung quanh hướng mặt về người chơi",
            "Arrange Surrounding Layers Facing Players",
            "Sắp xếp các lớp thú xung quanh sao cho mặt thú hướng thẳng ra phía kính trước (phía người chơi) để tăng tối đa sức hút thị giác.",
            "Position surrounding plush layers facing outward toward the player for maximum shelf appeal and eye contact.",
            ("Ảnh các lớp thú xung quanh xoay mặt ra trước", "Perimeter Plush Layers Facing Outward"),
        ),
        (
            "Bước 5 / Step 5",
            "Chừa khoảng trống gần lỗ & Bắt buộc giữ thú tại 3 điểm A, B, C",
            "Leave Toss Gap Near Chute While Keeping Plush at Points A, B & C",
            "Chừa một khoảng trống sát miệng lỗ để càng có không gian ném/hất thú rơi xuống, NHƯNG vẫn phải đặt thú tại 3 điểm A, B, C quanh khu vực miệng lỗ để máy trông hấp dẫn.\n• Quy tắc độ khó: Khoảng trống gần lỗ càng lớn → càng KHÓ; càng nhỏ → càng DỄ.",
            "Leave a clear toss zone near the drop chute so prizes can be thrown in, while keeping plush toys positioned at key points A, B, and C to maintain visual attractiveness.\n• Difficulty Rule: Larger chute gap = Harder; smaller gap = Easier.",
            ("Ảnh khu vực miệng lỗ — Đánh dấu rõ 3 điểm A, B, C", "Chute Area Top View — Mark Points A, B, C Clearly"),
        ),
        (
            "Bước 6 / Step 6",
            "Thiết lập vách chắn mica (Chiều cao tối ưu = 1/2 con thú)",
            "Set Up Acrylic Chute Barrier (Ideal Height = 1/2 Plush Height)",
            "Lắp vách chắn quanh miệng lỗ với chiều cao đẹp nhất bằng 1/2 chiều cao con thú. Vách cao hơn sẽ tăng độ khó, tuy nhiên nếu quá cao khách hàng sẽ giảm động lực chơi (less incentivized to play).",
            "Install the chute barrier at an optimal height of 1/2 the plush height. A taller barrier increases difficulty, but setting it too high discourages players from trying.",
            ("Ảnh đo chiều cao vách chắn mica bằng 1/2 thú bông", "Acrylic Barrier Height at 1/2 Plush Height"),
        ),
        (
            "Bước 7 / Step 7",
            "Tạo độ dốc trưng bày về phía góc máy",
            "Slope the Display Toward the Machine Corner",
            "Chỉnh hoàn thiện phần trưng bày sao cho khối thú tạo độ dốc về phía góc máy, giúp tổng thể tủ nhìn đầy đặn, có chiều sâu và thu hút người chơi.",
            "Shape the final plush arrangement so the display slopes toward the corner of the cabinet, making the machine look full and abundant.",
            ("Ảnh hoàn thiện toàn bộ mặt trưng bày dốc về góc máy", "Completed Sloped Plush Display Overview"),
        ),
    ]

    for step_idx, (badge, t_vi, t_en, b_vi, b_en, ph) in enumerate(sop_steps):
        has_ph = ph is not None
        tbl = doc.add_table(rows=2 if has_ph else 1, cols=2)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        set_table_borders_none(tbl)
        set_table_fixed_layout(tbl, CONTENT_WIDTH, [1.10, CONTENT_WIDTH - 1.10])
        set_row_cant_split(tbl.rows[0])

        c0, c1 = tbl.rows[0].cells
        set_cell_shading(c0, HEX_DARK)
        set_cell_margins(c0, top=60, bottom=60, left=60, right=60)
        c0.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        if has_ph:
            p0.paragraph_format.keep_with_next = True
        r0 = p0.add_run(badge.replace(" / ", "\n"))
        r0.bold = True
        r0.font.name = FONT_NAME
        r0.font.size = Pt(8.6)
        r0.font.color.rgb = RGBColor(0xFF, 0xC9, 0x33)

        set_cell_shading(c1, "FFFFFF")
        set_cell_margins(c1, top=60, bottom=60, left=110, right=100)
        set_cell_borders(
            c1,
            top={"val": "single", "sz": "4", "color": HEX_BORDER},
            bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
            right={"val": "single", "sz": "4", "color": HEX_BORDER},
        )
        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(2)
        p1.paragraph_format.line_spacing = 1.08
        if has_ph:
            p1.paragraph_format.keep_with_next = True
        rt_vi = p1.add_run(t_vi)
        rt_vi.bold = True
        rt_vi.font.name = FONT_NAME
        rt_vi.font.size = Pt(9.3)
        rt_vi.font.color.rgb = RGB_DARK
        p1.add_run("\n")
        rt_en = p1.add_run(t_en)
        rt_en.bold = True
        rt_en.italic = True
        rt_en.font.name = FONT_NAME
        rt_en.font.size = Pt(8.2)
        rt_en.font.color.rgb = RGB_GOLD_DARK

        p2 = c1.add_paragraph()
        p2.paragraph_format.space_before = Pt(1)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.10
        if has_ph:
            p2.paragraph_format.keep_with_next = True
        rb_vi = p2.add_run(b_vi)
        rb_vi.font.name = FONT_NAME
        rb_vi.font.size = Pt(8.8)
        rb_vi.font.color.rgb = RGB_BODY
        p2.add_run("\n")
        rb_en = p2.add_run(b_en)
        rb_en.italic = True
        rb_en.font.name = FONT_NAME
        rb_en.font.size = Pt(8.1)
        rb_en.font.color.rgb = RGB_MUTED

        if has_ph:
            # Row 2 merged across both columns — physically glued to the Step card!
            set_row_cant_split(tbl.rows[1])
            trPr = tbl.rows[1]._tr.get_or_add_trPr()
            trHeight = OxmlElement("w:trHeight")
            trHeight.set(qn("w:val"), str(int(34 * 20)))
            trHeight.set(qn("w:hRule"), "atLeast")
            trPr.append(trHeight)

            ph_cell = tbl.rows[1].cells[0].merge(tbl.rows[1].cells[1])
            ph_cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_shading(ph_cell, HEX_PLACEHOLDER_BG)
            set_cell_margins(ph_cell, top=48, bottom=48, left=100, right=100)
            dashed = {"val": "dashed", "sz": "6", "color": HEX_PLACEHOLDER_BD}
            set_cell_borders(ph_cell, top=dashed, bottom=dashed, left=dashed, right=dashed)

            p_ph = ph_cell.paragraphs[0]
            p_ph.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_ph.paragraph_format.space_before = Pt(0)
            p_ph.paragraph_format.space_after = Pt(0)
            p_ph.paragraph_format.line_spacing = 1.08
            r_ph1 = p_ph.add_run(f"[ CHÈN ẢNH THỰC TẾ: {ph[0]} ]")
            r_ph1.bold = True
            r_ph1.font.name = FONT_NAME
            r_ph1.font.size = Pt(8.2)
            r_ph1.font.color.rgb = RGB_MUTED
            p_ph.add_run("\n")
            r_ph2 = p_ph.add_run(f"[ INSERT PHOTO: {ph[1]} ]")
            r_ph2.italic = True
            r_ph2.font.name = FONT_NAME
            r_ph2.font.size = Pt(7.8)
            r_ph2.font.color.rgb = RGBColor(0x7B, 0x87, 0x94)

        if step_idx < len(sop_steps) - 1:
            add_spacer(doc, 3)

    # =========================================================================
    # SECTION 5: STEP-BY-STEP SETUP & CALIBRATION WORKFLOW
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "05",
        "QUY TRÌNH CÀI ĐẶT THÔNG SỐ & TEST PLAY THỰC TẾ",
        "Step-by-Step Machine Calibration & Test Play Workflow",
    )

    add_bilingual_para(
        doc,
        "Sau khi hoàn tất trưng bày sản phẩm theo SOP 7 bước, tiến hành cài đặt và tinh chỉnh thông số máy theo đúng trình tự 5 bước dưới đây để đảm bảo tỷ lệ thắng hợp lý và trải nghiệm mượt mà:",
        "Once physical display setup is complete, calibrate machine parameters in this exact 5-step sequence to ensure fair win rates and enjoyable gameplay:",
        space_after=4,
    )

    calib_steps = [
        (
            "01",
            "Cài đặt General Settings & Wholesaler theo mục tiêu lợi nhuận",
            "Configure General Settings & Wholesaler Pricing",
            "• Thiết lập số xu/lần chơi theo biên lợi nhuận mục tiêu.\n"
            "• Cân nhắc bật chế độ Wholesaler (dùng X xu được X+1 lượt chơi) để khuyến khích khách chơi nhiều lượt liên tiếp trên 1 máy.\n"
            "• Lưu ý trao đổi với anh Naoya: Hầu hết các máy snack có thể thiết lập mức 5.",
            "• Set tokens per play based on target profit margin.\n"
            "• Enable Wholesaler mode (X tokens → X+1 plays) to encourage repeated plays on the same machine.\n"
            "• Note from Naoya: Most snack machines can be set to 5.",
        ),
        (
            "02",
            "Cài đặt tốc độ lên/xuống của càng (Down Speed — 2 Stages)",
            "Tune Claw Up/Down Speed for 2-Stage Gameplay",
            "Điều chỉnh tốc độ hạ và nâng càng trong mục Motor Speed (D) sao cho khớp nhịp lắc 2 giai đoạn (lui về & grab), giúp khách căn nhịp chuẩn và tự tin khi chơi.",
            "Set claw descending/ascending speed (Section D: Motor Speed) to match the 2-stage swing & grab technique smoothly.",
        ),
        (
            "03",
            "Tinh chỉnh Advanced Settings theo đúng thứ tự chuẩn",
            "Calibrate Advanced Settings in Strict Tuning Order",
            "1) Strong-V, Mid-V1 & Time (B2, B3, B6, B7): Cài lực điện áp và thời gian sao cho càng LUÔN bám chắc và nhấc được đồ lên (nếu càng không bám/không kéo lên nổi, khách sẽ có cảm giác bị lừa/scam, rất khó thắng và mất vui).\n"
            "2) Down Time (BK): Cài vừa đủ độ swing — lắc quá mạnh sẽ mất kiểm soát; độ swing vừa phải mới tạo gameplay thú vị.\n"
            "3) Drop Depth (BM): Chỉnh độ sâu thả càng tùy theo từng mặt hàng để kiểm soát độ khó. KHÔNG cho càng chạm xuống tận đáy cùng vì lớp đáy chỉ là lớp trang trí.\n"
            "4) Pull Time (BB) & Pull Power (BC): Tinh chỉnh 2 thông số này để kiểm soát độ văng/ném ngược (swing/backward toss) của thú về phía ngược lại so với lỗ khi càng lên đỉnh.",
            "1) Strong-V, Mid-V1 & Time (B2, B3, B6, B7): Ensure the claw always grips and lifts the prize — otherwise gameplay feels unfair ('scammy'), overly difficult, and unenjoyable.\n"
            "2) Down Time (BK): Tune for controlled swing — excessive swinging loses control; moderate swing maximizes fun.\n"
            "3) Drop Depth (BM): Adjust depth per item to dial difficulty. Never allow the claw to drop all the way to the bottom decorative layer.\n"
            "4) Pull Time (BB) & Pull Power (BC): Fine-tune these two parameters to control the backward swing/toss away from the chute when the claw reaches the top.",
        ),
        (
            "04",
            "Chơi thử kiểm chứng (Test Play: Người mới vs Người chơi lâu năm)",
            "Live Test Play (Beginner vs. Experienced Player)",
            "Trực tiếp chơi thử dưới cả hai góc độ — người mới chơi (chưa biết kỹ thuật swing) và người chơi lâu năm (thành thục lắc càng) — để đo lường tỷ lệ thắng thực tế và cảm giác cầm cần.",
            "Test-play from both a beginner's and an experienced player's perspective to benchmark actual win rates and overall feel.",
        ),
        (
            "05",
            "Tinh chỉnh hoàn thiện (Final Adjustments)",
            "Make Final Adjustments for Balanced Gameplay",
            "Điều chỉnh nhỏ lại các thông số (lực kẹp, độ sâu càng, lực ném hoặc độ rộng khoảng trống gần lỗ) cho đến khi đạt trọn vẹn 3 mục tiêu: Trưng bày hấp dẫn – Độ khó cân bằng – Trải nghiệm mượt mà.",
            "Apply final micro-adjustments across voltage, drop depth, toss power, or chute gap until achieving balanced gameplay across all three Key Objectives: Attractive Display, Balanced Difficulty, and Smooth Gameplay.",
        ),
    ]

    for num, t_vi, t_en, b_vi, b_en in calib_steps:
        tbl = doc.add_table(rows=1, cols=2)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        set_table_borders_none(tbl)
        set_table_fixed_layout(tbl, CONTENT_WIDTH, [0.55, CONTENT_WIDTH - 0.55])
        set_row_cant_split(tbl.rows[0])

        c0, c1 = tbl.rows[0].cells
        set_cell_shading(c0, HEX_GOLD)
        set_cell_margins(c0, top=42, bottom=42, left=30, right=30)
        c0.vertical_alignment = WD_ALIGN_VERTICAL.TOP
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(num)
        r0.bold = True
        r0.font.name = FONT_NAME
        r0.font.size = Pt(10.5)
        r0.font.color.rgb = RGB_DARK

        set_cell_shading(c1, HEX_ROW_ALT if int(num) % 2 == 0 else "FFFFFF")
        set_cell_margins(c1, top=42, bottom=42, left=105, right=90)
        set_cell_borders(
            c1,
            top={"val": "single", "sz": "4", "color": HEX_BORDER},
            bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
            right={"val": "single", "sz": "4", "color": HEX_BORDER},
        )
        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(1.5)
        p1.paragraph_format.line_spacing = 1.05
        rt_vi = p1.add_run(t_vi)
        rt_vi.bold = True
        rt_vi.font.name = FONT_NAME
        rt_vi.font.size = Pt(8.9)
        rt_vi.font.color.rgb = RGB_DARK
        p1.add_run("  |  ")
        rt_en = p1.add_run(t_en)
        rt_en.bold = True
        rt_en.italic = True
        rt_en.font.name = FONT_NAME
        rt_en.font.size = Pt(8.0)
        rt_en.font.color.rgb = RGB_GOLD_DARK

        p2 = c1.add_paragraph()
        p2.paragraph_format.space_before = Pt(1)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.06
        rb_vi = p2.add_run(b_vi)
        rb_vi.font.name = FONT_NAME
        rb_vi.font.size = Pt(8.3)
        rb_vi.font.color.rgb = RGB_BODY
        p2.add_run("\n")
        rb_en = p2.add_run(b_en)
        rb_en.italic = True
        rb_en.font.name = FONT_NAME
        rb_en.font.size = Pt(7.7)
        rb_en.font.color.rgb = RGB_MUTED

        add_tiny_spacer(doc, 2)

    add_callout_box(
        doc,
        "2 Nguyên tắc Cấm kỵ khi Cài đặt Máy",
        "2 Golden 'Do-Not' Rules During Calibration",
        "1. KHÔNG chỉnh lực kẹp quá yếu khiến càng không bám và không nhấc được thú → Tạo cảm giác 'scam', khách mất hứng ngay lập tức.\n"
        "2. KHÔNG chỉnh Drop Depth (BM) quá sâu chạm xuống lớp đáy → Lớp đáy chỉ dùng để trang trí giữ dáng tủ, không phải lớp hàng để gắp.",
        "1. NEVER weaken Strong-V / Mid-V1 so much that the claw fails to grip and lift → Feels 'scammy' and destroys gameplay fun.\n"
        "2. NEVER set Drop Depth (BM) down to the very bottom → The bottom layer is decorative base fill only.",
        style="warn",
        compact=True,
    )
    # Keep Word's mandatory post-table trailing paragraph tiny so no trailing blank page spawns
    p_end = doc.add_paragraph()
    p_end.paragraph_format.space_before = Pt(0)
    p_end.paragraph_format.space_after = Pt(0)
    p_end.paragraph_format.line_spacing = 1.0
    p_end.add_run().font.size = Pt(1)

    doc.save(OUTPUT_DOCX)
    print("Successfully generated:", OUTPUT_DOCX)


if __name__ == "__main__":
    build_document()
