"""
Build Bilingual (Vietnamese - English) OJT Report for Taiwan Catcher (KingKong Arcade)
Output: Taiwan_Catcher_OJT_Report_Bilingual.docx

Self-contained: uses repo-local photos under web3d/assets/ and web3d/assets/demos/.
"""

import io
import os
from PIL import Image
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

# ---------------------------------------------------------------------------
# Paths (100% repo-local, self-contained)
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_DOCX = os.path.join(BASE_DIR, "Taiwan_Catcher_OJT_Report_Bilingual.docx")
FALLBACK_PREVIEW_DOCX = (
    r"C:\Users\duyng\.gemini\antigravity\brain\a15564d6-022f-4213-960e-06dfaab106da"
    r"\scratch\Taiwan_Catcher_OJT_Report_Bilingual_preview.docx"
)

ASSETS_DIR = os.path.join(BASE_DIR, "web3d", "assets")
DEMOS_DIR = os.path.join(ASSETS_DIR, "demos")

IMG_CABINET = os.path.join(ASSETS_DIR, "cabinet_real.jpg")
IMG_GANTRY = os.path.join(ASSETS_DIR, "gantry_real.jpg")
IMG_CLAW_BLACK = os.path.join(ASSETS_DIR, "claw_black_real.jpg")
IMG_CLAW_WHITE_SNACK = os.path.join(ASSETS_DIR, "claw_white_snack_real.jpg")

IMG_DEMO_PLUSH = os.path.join(DEMOS_DIR, "plush_kawaii.jpg")
IMG_DEMO_SNACK = os.path.join(DEMOS_DIR, "snack_calbee.jpg")
IMG_DEMO_DRINK = os.path.join(DEMOS_DIR, "drink_tea.jpg")
IMG_DEMO_BOX = os.path.join(DEMOS_DIR, "box_cookies.jpg")
IMG_DEMO_BIGBAG = os.path.join(DEMOS_DIR, "bigbag_shin_red.jpg")

# ---------------------------------------------------------------------------
# Brand Palette (KingKong Arcade)
# ---------------------------------------------------------------------------
HEX_DARK = "1E242B"        # Deep charcoal header / headings
HEX_GOLD = "E5A000"        # KingKong Arcade gold accent
HEX_GOLD_DARK = "B87D00"   # Deep amber for labels
HEX_GOLD_BG = "FFF9E6"     # Soft warm yellow highlight
HEX_ROW_ALT = "F6F8FA"     # Subtle alternating row gray
HEX_BORDER = "D8DEE6"      # Crisp table border gray
HEX_WARN_BG = "FDF2F2"     # Soft red warning tint
HEX_WARN_BD = "C53030"     # Alert red accent
HEX_OK_BG = "F0FDF4"       # Soft green DO tint
HEX_OK_BD = "15803D"       # Deep green DO accent
HEX_TIP_BG = "EEF6FF"      # Soft blue info tint
HEX_TIP_BD = "2B6CB0"      # Info blue accent

RGB_DARK = RGBColor(0x1E, 0x24, 0x2B)
RGB_BODY = RGBColor(0x2D, 0x37, 0x48)
RGB_MUTED = RGBColor(0x5A, 0x67, 0x77)
RGB_GOLD_DARK = RGBColor(0xB8, 0x7D, 0x00)
RGB_GOLD_BRIGHT = RGBColor(0xFF, 0xC9, 0x33)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
RGB_WARN = RGBColor(0xB9, 0x1C, 0x1C)
RGB_OK = RGBColor(0x16, 0x65, 0x34)
RGB_TIP = RGBColor(0x1E, 0x4E, 0x8C)

FONT_NAME = "Segoe UI"
CONTENT_WIDTH = 7.20  # Letter 8.5 - 2*0.65 margins = 7.20 inches


# ---------------------------------------------------------------------------
# Image Cropping Helper (in-memory BytesIO, never modifies source files)
# ---------------------------------------------------------------------------
def crop_image_stream(path, target_ratio, y_anchor=0.5, max_width_px=1000):
    """
    Crop an image to target_ratio (width / height) anchored vertically by y_anchor
    (0.0 = top, 0.5 = center, 1.0 = bottom) and return an in-memory JPEG BytesIO.
    """
    with Image.open(path) as im:
        im = im.convert("RGB")
        w, h = im.size
        cur_ratio = w / h
        if cur_ratio > target_ratio:
            # Too wide -> trim left/right symmetrically
            new_w = int(round(h * target_ratio))
            x0 = max(0, (w - new_w) // 2)
            box = (x0, 0, x0 + new_w, h)
        else:
            # Too tall -> trim top/bottom using y_anchor
            new_h = int(round(w / target_ratio))
            slack = max(0, h - new_h)
            y0 = int(round(slack * y_anchor))
            y0 = max(0, min(slack, y0))
            box = (0, y0, w, y0 + new_h)
        cropped = im.crop(box)
        if cropped.width > max_width_px:
            scale = max_width_px / cropped.width
            cropped = cropped.resize(
                (max_width_px, int(round(cropped.height * scale))),
                Image.Resampling.LANCZOS,
            )
        buf = io.BytesIO()
        cropped.save(buf, format="JPEG", quality=92, optimize=True)
        buf.seek(0)
        return buf


# ---------------------------------------------------------------------------
# XML Helpers
# ---------------------------------------------------------------------------
def set_cell_shading(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    for old in tcPr.findall(qn("w:shd")):
        tcPr.remove(old)
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)


def set_cell_margins(cell, top=80, bottom=80, left=120, right=120):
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
    tblW.set(qn("w:w"), str(int(round(total_width_inches * 1440))))
    tblW.set(qn("w:type"), "dxa")
    tblPr.append(tblW)

    for old in tblPr.findall(qn("w:tblLayout")):
        tblPr.remove(old)
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)

    for old in table._tbl.findall(qn("w:tblGrid")):
        table._tbl.remove(old)
    tblGrid = OxmlElement("w:tblGrid")
    for w in col_widths_inches:
        gc = OxmlElement("w:gridCol")
        gc.set(qn("w:w"), str(int(round(w * 1440))))
        tblGrid.append(gc)
    tblPr.addnext(tblGrid)

    for row in table.rows:
        for idx, w in enumerate(col_widths_inches):
            cell = row.cells[idx]
            tcPr = cell._tc.get_or_add_tcPr()
            for old in tcPr.findall(qn("w:tcW")):
                tcPr.remove(old)
            tcW = OxmlElement("w:tcW")
            tcW.set(qn("w:w"), str(int(round(w * 1440))))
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


def add_run(p, text, size=9.0, bold=False, italic=False, color=RGB_BODY):
    r = p.add_run(text)
    r.font.name = FONT_NAME
    r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    r.font.color.rgb = color
    return r


def add_page_number_field(paragraph):
    add_run(paragraph, "Trang / Page ", size=8.2, color=RGB_MUTED)
    for field_name, sep in [("PAGE", " / "), ("NUMPAGES", "")]:
        for fld_type, text in [("begin", None), (None, f" {field_name} "), ("end", None)]:
            r = paragraph.add_run()
            r.font.name = FONT_NAME
            r.font.size = Pt(8.2)
            r.font.color.rgb = RGB_MUTED
            if fld_type:
                el = OxmlElement("w:fldChar")
                el.set(qn("w:fldCharType"), fld_type)
                r._r.append(el)
            else:
                el = OxmlElement("w:instrText")
                el.set(qn("xml:space"), "preserve")
                el.text = text
                r._r.append(el)
        if sep:
            add_run(paragraph, sep, size=8.2, color=RGB_MUTED)


# ---------------------------------------------------------------------------
# Styled Building Blocks
# ---------------------------------------------------------------------------
def add_spacer(doc, pts=5):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(pts)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run()
    r.font.size = Pt(2)
    return p


def add_section_header(doc, num_str, title_vi, title_en, space_after=5):
    """Dark badge + gold-underlined bilingual section header."""
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [0.52, CONTENT_WIDTH - 0.52])
    set_row_cant_split(tbl.rows[0])

    c0, c1 = tbl.rows[0].cells
    set_cell_shading(c0, HEX_DARK)
    set_cell_margins(c0, top=70, bottom=70, left=50, right=50)
    c0.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    p0 = c0.paragraphs[0]
    p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p0.paragraph_format.space_before = Pt(0)
    p0.paragraph_format.space_after = Pt(0)
    p0.paragraph_format.keep_with_next = True
    add_run(p0, num_str, size=12.5, bold=True, color=RGB_GOLD_BRIGHT)

    set_cell_shading(c1, "FBFBFD")
    set_cell_margins(c1, top=55, bottom=55, left=130, right=90)
    set_cell_borders(c1, bottom={"val": "single", "sz": "16", "color": HEX_GOLD})
    c1.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    p1 = c1.paragraphs[0]
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(1)
    p1.paragraph_format.keep_with_next = True
    add_run(p1, title_vi, size=11.8, bold=True, color=RGB_DARK)

    p2 = c1.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.keep_with_next = True
    add_run(p2, title_en, size=8.8, italic=True, color=RGB_MUTED)

    if space_after:
        add_spacer(doc, space_after)


def add_subheading(doc, title_vi, title_en=None, space_before=6, space_after=3, page_break=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0 if page_break else space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.keep_with_next = True
    if page_break:
        p.paragraph_format.page_break_before = True
    add_run(p, title_vi, size=10.2, bold=True, color=RGB_DARK)
    if title_en:
        add_run(p, f"  |  {title_en}", size=9.2, bold=True, color=RGB_GOLD_DARK)
    return p


def add_bilingual_para(doc, vi_text, en_text, space_after=5, size_vi=9.2, size_en=8.4):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.13
    add_run(p, vi_text, size=size_vi, color=RGB_BODY)
    if en_text:
        p.add_run("\n")
        add_run(p, en_text, size=size_en, italic=True, color=RGB_MUTED)
    return p


def add_callout_box(doc, title_vi, title_en, body_vi, body_en, style="gold", space_after=5, compact=False):
    if style == "warn":
        bg, bd, title_rgb = HEX_WARN_BG, HEX_WARN_BD, RGB_WARN
    elif style == "tip":
        bg, bd, title_rgb = HEX_TIP_BG, HEX_TIP_BD, RGB_TIP
    elif style == "ok":
        bg, bd, title_rgb = HEX_OK_BG, HEX_OK_BD, RGB_OK
    else:
        bg, bd, title_rgb = HEX_GOLD_BG, HEX_GOLD, RGB_GOLD_DARK

    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [CONTENT_WIDTH])
    set_row_cant_split(tbl.rows[0])

    cell = tbl.rows[0].cells[0]
    set_cell_shading(cell, bg)
    vpad = 45 if compact else 65
    set_cell_margins(cell, top=vpad, bottom=vpad, left=130 if compact else 145, right=115 if compact else 125)
    set_cell_borders(
        cell,
        left={"val": "single", "sz": "24", "color": bd},
        top={"val": "single", "sz": "4", "color": HEX_BORDER},
        bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
        right={"val": "single", "sz": "4", "color": HEX_BORDER},
    )

    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.5 if compact else 2)
    p.paragraph_format.line_spacing = 1.05 if compact else 1.08
    add_run(p, title_vi, size=8.6 if compact else 9.0, bold=True, color=title_rgb)
    if title_en:
        add_run(p, f"  /  {title_en}", size=8.1 if compact else 8.4, bold=True, color=title_rgb)

    pb = cell.add_paragraph()
    pb.paragraph_format.space_before = Pt(0)
    pb.paragraph_format.space_after = Pt(0)
    pb.paragraph_format.line_spacing = 1.05 if compact else 1.08
    add_run(pb, body_vi, size=8.1 if compact else 8.5, color=RGB_BODY)
    if body_en:
        pb.add_run("\n")
        add_run(pb, body_en, size=7.6 if compact else 8.0, italic=True, color=RGB_MUTED)

    if space_after:
        add_spacer(doc, space_after)


def add_two_photo_grid(
    doc,
    item1,
    item2,
    img_width=2.30,
    target_ratio=0.92,
    space_after=4,
):
    """
    Side-by-side framed real photo showcase with uniform cropped aspect ratio.
    item = (path, cap_vi, cap_en, y_anchor)
    """
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(tbl)
    col_w = CONTENT_WIDTH / 2.0
    set_table_fixed_layout(tbl, CONTENT_WIDTH, [col_w, col_w])
    set_row_cant_split(tbl.rows[0])

    border_spec = {"val": "single", "sz": "4", "color": HEX_BORDER}
    for idx, (path, c_vi, c_en, y_anchor) in enumerate([item1, item2]):
        cell = tbl.rows[0].cells[idx]
        set_cell_shading(cell, "FFFFFF")
        set_cell_margins(cell, top=65, bottom=60, left=75, right=75)
        set_cell_borders(cell, top=border_spec, bottom=border_spec, left=border_spec, right=border_spec)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP

        p_img = cell.paragraphs[0]
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(0)
        p_img.paragraph_format.space_after = Pt(4)
        p_img.paragraph_format.keep_with_next = True
        if os.path.exists(path):
            stream = crop_image_stream(path, target_ratio=target_ratio, y_anchor=y_anchor, max_width_px=1000)
            p_img.add_run().add_picture(stream, width=Inches(img_width))

        p_cap = cell.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_before = Pt(0)
        p_cap.paragraph_format.space_after = Pt(0)
        p_cap.paragraph_format.line_spacing = 1.07
        add_run(p_cap, c_vi, size=8.2, bold=True, color=RGB_DARK)
        p_cap.add_run("\n")
        add_run(p_cap, c_en, size=7.6, italic=True, color=RGB_MUTED)

    if space_after:
        add_spacer(doc, space_after)


def style_header_row(row, labels, pad_v=65, font_size=8.6):
    set_row_header(row)
    set_row_cant_split(row)
    for idx, text in enumerate(labels):
        cell = row.cells[idx]
        set_cell_shading(cell, HEX_DARK)
        set_cell_margins(cell, top=pad_v, bottom=pad_v, left=80, right=80)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        add_run(p, text, size=font_size, bold=True, color=RGB_WHITE)


# ---------------------------------------------------------------------------
# Main Document Builder
# ---------------------------------------------------------------------------
def build_document():
    doc = Document()

    # Page setup: Letter, 0.65" L/R, 0.55" T/B (printable height = 9.90")
    for section in doc.sections:
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)
        section.left_margin = Inches(0.65)
        section.right_margin = Inches(0.65)
        section.top_margin = Inches(0.55)
        section.bottom_margin = Inches(0.55)
        section.footer_distance = Inches(0.28)
        section.different_first_page_header_footer = False

        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        fp.paragraph_format.space_before = Pt(0)
        fp.paragraph_format.space_after = Pt(0)
        add_run(fp, "KingKong Arcade — Taiwan Catcher OJT Report (VI / EN)   •   ", size=8.2, color=RGB_MUTED)
        add_page_number_field(fp)

    normal = doc.styles["Normal"]
    normal.font.name = FONT_NAME
    normal.font.size = Pt(9.2)
    normal.font.color.rgb = RGB_BODY

    bd = {"val": "single", "sz": "4", "color": HEX_BORDER}

    # =========================================================================
    # PAGE 1: BANNER + SECTION 01 (PHILOSOPHY, 3 PILLARS, MACHINE PHOTOS)
    # =========================================================================
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(banner)
    set_table_fixed_layout(banner, CONTENT_WIDTH, [CONTENT_WIDTH])
    set_row_cant_split(banner.rows[0])

    bcell = banner.rows[0].cells[0]
    set_cell_shading(bcell, HEX_DARK)
    set_cell_margins(bcell, top=140, bottom=140, left=190, right=190)
    set_cell_borders(bcell, bottom={"val": "single", "sz": "32", "color": HEX_GOLD})

    bp0 = bcell.paragraphs[0]
    bp0.paragraph_format.space_before = Pt(0)
    bp0.paragraph_format.space_after = Pt(3)
    add_run(bp0, "ON-THE-JOB TRAINING (OJT) REPORT  •  KINGKONG ARCADE", size=8.6, bold=True, color=RGB_GOLD_BRIGHT)

    bp1 = bcell.add_paragraph()
    bp1.paragraph_format.space_before = Pt(0)
    bp1.paragraph_format.space_after = Pt(2)
    add_run(bp1, "BÁO CÁO ĐÀO TẠO THỰC TẾ VẬN HÀNH MÁY TAIWAN CATCHER", size=14.2, bold=True, color=RGB_WHITE)

    bp2 = bcell.add_paragraph()
    bp2.paragraph_format.space_before = Pt(0)
    bp2.paragraph_format.space_after = Pt(0)
    add_run(
        bp2,
        "2-Stage Swing Skill, Machine Settings (A / B1–BM / D), 5-Category Display SOP & Calibration Playbook",
        size=9.2,
        italic=True,
        color=RGBColor(0xD1, 0xD5, 0xDB),
    )

    add_spacer(doc, 8)

    add_section_header(
        doc,
        "01",
        "MỤC TIÊU CỐT LÕI & TƯ DUY VẬN HÀNH",
        "Key Objectives & Taiwan Catcher Philosophy",
        space_after=6,
    )

    add_bilingual_para(
        doc,
        "Bản chất máy Taiwan Catcher là trò chơi dựa trên kỹ năng thực sự (lắc càng & bấu đúng nhịp), không phải may rủi thuần túy hay chờ lượt trúng đảm bảo (guaranteed grab). Khi làm chủ kỹ thuật lắc càng, trải nghiệm chơi trở nên cuốn hút và công bằng — giữ chân khách chơi lặp lại lâu dài.",
        "Taiwan Catcher is engineered around genuine player skill (claw swing & timed hook-grab), not pure luck or waiting for guaranteed payout. Mastering the swing makes gameplay rewarding, fair, and highly replayable.",
        space_after=8,
    )

    # 3-Pillar Cards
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
            "Hàng đầy đặn, mặt hướng ra kính, tạo dốc cao về góc sau và bắt mắt ngay từ cái nhìn đầu tiên.",
            "Prizes look full, front-facing, sloped cleanly, and irresistible on sight.",
        ),
        (
            "2. ĐỘ KHÓ CÂN BẰNG",
            "Balanced Difficulty",
            "Đủ thử thách để đảm bảo lợi nhuận nhưng khách có kỹ năng vẫn thắng được minh bạch.",
            "Profitable challenge while staying fair and winnable through real skill.",
        ),
        (
            "3. TRẢI NGHIỆM MƯỢT MÀ",
            "Smooth Gameplay",
            "Lực càng, tốc độ 6 chiều và nhịp nhả phối hợp đồng bộ — càng luôn bám và nhấc được hàng.",
            "Grip force, 6-axis speed, and timing sync smoothly — claw always grips & lifts.",
        ),
    ]
    for idx, (t_vi, t_en, d_vi, d_en) in enumerate(pillars):
        c = pillars_tbl.rows[0].cells[idx]
        set_cell_shading(c, HEX_GOLD_BG)
        set_cell_margins(c, top=85, bottom=85, left=105, right=105)
        set_cell_borders(
            c,
            top={"val": "single", "sz": "18", "color": HEX_GOLD},
            bottom=bd,
            left=bd,
            right=bd,
        )
        p = c.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(1)
        add_run(p, t_vi, size=9.0, bold=True, color=RGB_DARK)

        pe = c.add_paragraph()
        pe.paragraph_format.space_before = Pt(0)
        pe.paragraph_format.space_after = Pt(4)
        add_run(pe, t_en, size=8.3, bold=True, italic=True, color=RGB_GOLD_DARK)

        pb = c.add_paragraph()
        pb.paragraph_format.space_before = Pt(0)
        pb.paragraph_format.space_after = Pt(0)
        pb.paragraph_format.line_spacing = 1.12
        add_run(pb, d_vi, size=8.5, color=RGB_BODY)
        pb.add_run("\n")
        add_run(pb, d_en, size=7.9, italic=True, color=RGB_MUTED)

    add_spacer(doc, 10)

    # 2 Real Machine Photos (cabinet_real.jpg + gantry_real.jpg)
    add_two_photo_grid(
        doc,
        (
            IMG_CABINET,
            "Hình 1: Tổng thể máy Taiwan Catcher KingKong Arcade",
            "Fig 1: KingKong Arcade cabinet, front-left chute & acrylic barrier",
            0.05,
        ),
        (
            IMG_GANTRY,
            "Hình 2: Cụm thanh ray gantry X/Y & hộp motor càng JS",
            "Fig 2: Overhead X/Y gantry rails & JS claw carriage motor unit",
            0.35,
        ),
        img_width=2.85,
        target_ratio=0.90,
        space_after=2,
    )

    # =========================================================================
    # PAGE 2: SECTION 02 (2-STAGE SWING VS STRAIGHT DROP) + SECTION 03A
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "02",
        "KỸ THUẬT LẮC CÀNG 2 GIAI ĐOẠN VS. THẢ THẲNG",
        "2-Stage Swing Mechanics vs. Straight Drop",
        space_after=5,
    )

    add_bilingual_para(
        doc,
        "Kỹ thuật chơi chuẩn gồm 2 giai đoạn liên hoàn kết hợp cùng tốc độ Motor Speed (D) đồng bộ để người chơi chủ động điều khiển độ văng của càng:",
        "Standard Taiwan Catcher technique pairs 2 linked stages with synchronized Motor Speed (D) so players actively control claw momentum:",
        space_after=5,
    )

    # 2-Stage Table
    stage_tbl = doc.add_table(rows=3, cols=3)
    stage_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(stage_tbl)
    set_table_fixed_layout(stage_tbl, CONTENT_WIDTH, [1.45, 2.95, 2.80])
    style_header_row(stage_tbl.rows[0], ["Giai đoạn / Stage", "Thao tác & Nhịp Motor Speed (D) (VI)", "Action & Timing Mechanics (EN)"])

    stage_rows = [
        (
            "Stage 1\nLui về / Swing-Back",
            "Lắc cần tạo đà trước khi thả. Khi càng bắt đầu hạ xuống, càng phải đu/văng về phía miệng lỗ rơi. Chỉnh Motor Speed (D) hạ vừa nhịp để tạo biên độ lắc rõ ràng.",
            "Swing the claw before drop so it swings back toward the chute on descent. Tune Motor Speed (D) descent pace to match clean swing amplitude.",
        ),
        (
            "Stage 2\nTiến tới & Bấu /\nAdvance & Hook-Grab",
            "Canh đúng nhịp càng văng tiến tới mục tiêu để bấm bấu (hook/grab) chắc vào thân thú; lực nhấc kết hợp đà lắc kéo/lật thú vượt vách mica rơi vào lỗ.",
            "Time the hook-grab as the claw swings forward into the plush; upward lift plus swing momentum pulls or flips the prize over the barrier into the chute.",
        ),
    ]
    for r_idx, (c0_t, c1_t, c2_t) in enumerate(stage_rows, start=1):
        row = stage_tbl.rows[r_idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if r_idx % 2 == 1 else HEX_ROW_ALT
        for c_idx, val in enumerate([c0_t, c1_t, c2_t]):
            cell = row.cells[c_idx]
            set_cell_shading(cell, HEX_GOLD_BG if c_idx == 0 else bg)
            set_cell_margins(cell, top=65, bottom=65, left=85, right=85)
            set_cell_borders(cell, top=bd, bottom=bd, left=bd, right=bd)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER if c_idx == 0 else WD_ALIGN_VERTICAL.TOP
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.12
            if c_idx == 0:
                add_run(p, val, size=8.7, bold=True, color=RGB_DARK)
            elif c_idx == 1:
                add_run(p, val, size=8.7, color=RGB_BODY)
            else:
                add_run(p, val, size=8.2, italic=True, color=RGB_MUTED)

    add_spacer(doc, 7)

    # Critical 2-Column Comparison: No Swing vs. Swing & Hook Skill
    cmp_tbl = doc.add_table(rows=2, cols=2)
    cmp_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(cmp_tbl)
    half_w = CONTENT_WIDTH / 2.0
    set_table_fixed_layout(cmp_tbl, CONTENT_WIDTH, [half_w, half_w])
    set_row_cant_split(cmp_tbl.rows[0])
    set_row_cant_split(cmp_tbl.rows[1])

    cmp_headers = [
        ("KHÔNG LẮC CÀNG (THẢ THẲNG)", "No Swing Skill — Straight Drop", HEX_WARN_BD),
        ("CÓ KỸ NĂNG LẮC & BẤU (SWING & HOOK)", "With Swing & Hook-Grab Skill", HEX_OK_BD),
    ]
    for idx, (h_vi, h_en, bg_hex) in enumerate(cmp_headers):
        cell = cmp_tbl.rows[0].cells[idx]
        set_cell_shading(cell, bg_hex)
        set_cell_margins(cell, top=65, bottom=65, left=100, right=100)
        set_cell_borders(cell, top=bd, bottom=bd, left=bd, right=bd)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.08
        add_run(p, h_vi, size=8.8, bold=True, color=RGB_WHITE)
        p.add_run("\n")
        add_run(p, h_en, size=7.9, italic=True, color=RGBColor(0xF3, 0xF4, 0xF6))

    cmp_bodies = [
        (
            HEX_WARN_BG,
            HEX_WARN_BD,
            [
                ("Thả thẳng xuống gắp: ", "Càng hạ thẳng đứng, không có lực văng hướng về miệng lỗ."),
                ("Hành vi mặc định (Figure): ", "Khi càng kéo lên đến đỉnh, máy Taiwan Catcher LUÔN ném ngược thú về phía đối diện lỗ rơi (vào sâu trong máy)."),
                ("Kết quả: ", "Rất khó đưa thú vượt vách mica — người chơi dễ nản nếu không hiểu kỹ thuật lắc."),
            ],
            "Straight drop grabs with zero chute momentum → on reaching top, default Figure mode ALWAYS tosses the prize backward opposite the chute (deeper inside the cabinet).",
        ),
        (
            HEX_OK_BG,
            HEX_OK_BD,
            [
                ("Lắc đu về phía lỗ khi hạ: ", "Chủ động tạo đà văng hướng về miệng lỗ ngay từ pha hạ càng."),
                ("Tiến tới bấu (hook/grab) đúng nhịp: ", "Khóa chắc thân/mép thú đúng thời điểm đà văng hướng ra lỗ."),
                ("Kết quả: ", "Kéo/lật được thú bông vượt qua vách mica và rơi gọn vào lỗ — thắng bằng kỹ năng thực sự."),
            ],
            "Swing toward the chute on descent → advance and hook-grab on rhythm → pull/flip the plush cleanly over the acrylic barrier into the drop chute.",
        ),
    ]
    for idx, (bg_hex, accent_hex, bullets, en_sum) in enumerate(cmp_bodies):
        cell = cmp_tbl.rows[1].cells[idx]
        set_cell_shading(cell, bg_hex)
        set_cell_margins(cell, top=75, bottom=75, left=105, right=100)
        set_cell_borders(
            cell,
            top=bd,
            bottom={"val": "single", "sz": "12", "color": accent_hex},
            left=bd,
            right=bd,
        )
        for b_idx, (lead, text) in enumerate(bullets):
            p = cell.paragraphs[0] if b_idx == 0 else cell.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.line_spacing = 1.10
            add_run(p, "• ", size=8.6, bold=True, color=RGB_WARN if idx == 0 else RGB_OK)
            add_run(p, lead, size=8.6, bold=True, color=RGB_DARK)
            add_run(p, text, size=8.6, color=RGB_BODY)

        pe = cell.add_paragraph()
        pe.paragraph_format.space_before = Pt(2)
        pe.paragraph_format.space_after = Pt(0)
        pe.paragraph_format.line_spacing = 1.08
        add_run(pe, en_sum, size=8.0, italic=True, color=RGB_MUTED)

    add_spacer(doc, 10)

    # =========================================================================
    # SECTION 03: THÔNG SỐ SETTING (A / B1–BM / D & SELF-DIAGNOSIS)
    # =========================================================================
    add_section_header(
        doc,
        "03",
        "THÔNG SỐ SETTING (A / B1–BM / D & SELF-DIAGNOSIS)",
        "Machine Settings Reference (English Parameters & Bilingual Operational Guide)",
        space_after=5,
    )

    # --- 3A. General Settings ---
    add_subheading(doc, "A. General Settings", "Cài đặt Chung & Chính sách Xu", space_before=2, space_after=4)

    gen_tbl = doc.add_table(rows=4, cols=3)
    gen_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(gen_tbl)
    set_table_fixed_layout(gen_tbl, CONTENT_WIDTH, [1.55, 1.35, 4.30])
    style_header_row(gen_tbl.rows[0], ["Hạng mục / Group", "Thông số / Spec", "Hướng dẫn Vận hành (VI & EN)"])

    gen_rows = [
        (
            "Basic Settings\nThông số cơ bản",
            "Token/Play\nPlay Time\nMusic / Volume",
            "Thiết lập số xu mỗi lượt chơi, thời gian điều khiển mỗi lượt, chọn nhạc nền và mức âm lượng phù hợp không gian cửa hàng.",
            "Configure tokens per play, per-play timer, background track, and speaker volume.",
        ),
        (
            "Wholesaler Mode\nKhuyến mãi gói lượt",
            "X → X+1\n(Bulk Play)",
            "Khi khách bỏ X xu sẽ nhận được X+1 lượt chơi — khuyến khích khách nạp liên tục và chơi nhiều lượt trên cùng một máy.",
            "Insert X tokens to receive X+1 plays — boosts consecutive plays per machine.",
        ),
        (
            "Snack Setup Note\n(Ghi chú anh Naoya)",
            "Wholesaler = 5\nMid-V1 = 40.0\nWhite Sleeves",
            "Hầu hết máy Snack cài mức 5 (theo trao đổi anh Naoya), thiết lập lực giữ Mid-V1 = 40.0 và lắp mút bọc càng màu trắng.",
            "Naoya guideline: set most snack machines to 5, Mid-V1 = 40.0, with white claw tip sleeves.",
        ),
    ]
    for r_idx, (grp, spec, vi_t, en_t) in enumerate(gen_rows, start=1):
        row = gen_tbl.rows[r_idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if r_idx % 2 == 1 else HEX_ROW_ALT
        is_note = r_idx == 3

        c0, c1, c2 = row.cells
        for c_i, c in enumerate([c0, c1, c2]):
            set_cell_shading(c, HEX_GOLD_BG if (is_note and c_i < 2) else bg)
            set_cell_margins(c, top=60, bottom=60, left=80, right=80)
            set_cell_borders(c, top=bd, bottom=bd, left=bd, right=bd)
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        p0.paragraph_format.line_spacing = 1.08
        add_run(p0, grp, size=8.5, bold=True, color=RGB_DARK)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        p1.paragraph_format.line_spacing = 1.08
        add_run(p1, spec, size=8.3, bold=True, color=RGB_GOLD_DARK)

        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.10
        add_run(p2, vi_t, size=8.6, color=RGB_BODY)
        p2.add_run("\n")
        add_run(p2, en_t, size=8.0, italic=True, color=RGB_MUTED)

    # =========================================================================
    # PAGE 3: SINGLE-PAGE CONTROLLER REFERENCE — B1–BM (ALL 21 CODES) + D
    # =========================================================================
    add_subheading(
        doc,
        "B. Advanced Settings (B1 – BM)",
        "Bảng Tra cứu Đầy đủ 21 Mã Điện áp, Thời gian & Độ sâu Càng",
        page_break=True,
        space_after=3,
    )

    add_callout_box(
        doc,
        "Quy tắc B1 (Volt Mode) — Bắt buộc nhớ",
        "Critical B1 Volt Mode Rule",
        "Mặc định 'Figure' luôn ném ngược hàng về phía đối diện lỗ khi lên đỉnh; 'Doll' / 'BigDoll' giữ kéo về lỗ. Muốn tắt ném đỉnh → chỉnh thêm Low Volt Method: Top → Low V.",
        "Default 'Figure' always tosses backward opposite the chute at top; 'Doll'/'BigDoll' hold to chute. To disable top-tossing, set Low Volt Method: Top → Low V.",
        style="gold",
        space_after=3,
        compact=True,
    )

    # Complete 21-Row Advanced Settings Table (11 highlighted core codes + ultra-compact inactive rows)
    adv_data = [
        (
            "B1", "Volt Mode", 'Default: "Figure"',
            '"Figure" ném ngược khi lên đỉnh; "Doll"/"BigDoll" kéo về lỗ. Tắt ném đỉnh: chỉnh Top → Low V.',
            'Figure tosses backward at top; Doll/BigDoll hold to chute. Disable top-toss via Top → Low V.',
            False,
        ),
        (
            "B2", "Strong-V", "30.0 (Plush)",
            "Điện áp kẹp mạnh ban đầu khi càng đóng giữ hàng.",
            "Initial gripping voltage on claw close.",
            False,
        ),
        (
            "B3", "Mid-V1", "50.0 Plush / 40.0 Snack",
            "Điện áp giữ trung gian khi nhấc và kéo hàng về.",
            "Intermediate holding voltage during lift & return.",
            False,
        ),
        ("B4", "Mid-V2", "No config", "Không cần cài đặt.", "No configuration required.", True),
        ("B5", "Weak-V", "Default: 0", "Điện áp thả yếu (mặc định 0).", "Weak/release voltage (default 0).", True),
        (
            "B6", "Strong-V Time", "Default: 0.30s",
            "Thời gian duy trì lực kẹp mạnh (Strong-V).",
            "Duration Strong-V is applied during grab.",
            False,
        ),
        (
            "B7", "Mid-V1 Time", "Default: 1.80s",
            "Thời gian giữ Mid-V1. Khoảng cách càng–hàng lớn cần tăng để tránh dừng sớm khi kéo về.",
            "Increase if claw-to-prize distance is large to prevent early stop on return.",
            False,
        ),
        ("B8", "Mid-V2 Time", "No config", "Không cần cài đặt.", "No configuration required.", True),
        ("B9", "Weak-V Time", "No config", "Không cần cài đặt.", "No configuration required.", True),
        (
            "BA", "Weak-V Method", "No config",
            "Mặc định không chỉnh (xem B1 khi tắt ném đỉnh: Top → Low V).",
            "Default; see B1 for Top → Low V.",
            True,
        ),
        (
            "BB", "Pull Time", "Default: 0.02s",
            "Thời gian chờ trước khi càng nhả thú (giá trị cao = chờ lâu hơn sau khi kéo về).",
            "Wait time before release; higher value = longer hold after return.",
            False,
        ),
        (
            "BC", "Pull Power", "Default: 2",
            "Giá trị càng cao thì lực càng giật/ném ngược thú về phía sau càng mạnh.",
            "Higher value increases backward pull/toss force.",
            False,
        ),
        ("BD", "Drop Delay", "No config", "Không cần cài đặt.", "No configuration required.", True),
        ("BE", "StrongVDelay", "No config", "Không cần cài đặt.", "No configuration required.", True),
        ("BF", "Rise Delay", "No config", "Không cần cài đặt.", "No configuration required.", True),
        (
            "BG", "SuperStrongV", "Default: 48.0",
            "Điện áp kẹp siêu mạnh (chế độ lực tối đa).",
            "Max boost grip voltage (default 48.0).",
            True,
        ),
        (
            "BH", "PullTimeDelay", "Conditional",
            'Khi BB/BK chậm & BC/BD "Off", chỉnh BH tạo lực văng khi về (giảm BH = mở trễ hơn).',
            'Tune return swing when BB/BK slow & BC/BD "Off"; lower = longer open delay.',
            False,
        ),
        (
            "BJ", "Delay Loose", 'Default: "Off"',
            'Tăng nếu hàng to/nặng dễ tuột khi kéo về; hàng thường giữ mặc định "Off".',
            'Increase if large/heavy prizes slip on return; keep "Off" otherwise.',
            False,
        ),
        (
            "BK", "Down Time", "Adjust by setup",
            "Thời gian càng hạ xuống đích — quyết định trực tiếp biên độ lắc càng (swing).",
            "Descent time to target — directly controls swing amplitude.",
            False,
        ),
        (
            "BL", "Up Stop Delay", 'Default: "Off"',
            'Độ trễ dừng khi lên đến đỉnh (thường giữ "Off").',
            'Stop delay at top (keep "Off").',
            True,
        ),
        (
            "BM", "Drop Depth", "Adjust by setup",
            "Độ sâu thả càng. Quy tắc: chưa tới đích → tăng BK trước rồi mới chỉnh BM.",
            "Claw drop depth. Rule: if too shallow, increase BK first, then tune BM.",
            False,
        ),
    ]

    key_codes = {"B1", "B2", "B3", "B6", "B7", "BB", "BC", "BH", "BJ", "BK", "BM"}

    adv_tbl = doc.add_table(rows=len(adv_data) + 1, cols=4)
    adv_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(adv_tbl)
    set_table_fixed_layout(adv_tbl, CONTENT_WIDTH, [0.44, 1.06, 1.24, 4.46])
    style_header_row(
        adv_tbl.rows[0],
        ["Code", "Parameter", "Default / Mode", "Chức năng & Lưu ý Cài đặt (VI / EN)"],
        pad_v=44,
        font_size=8.1,
    )

    for idx, (code, param, default, vi_desc, en_desc, is_compact) in enumerate(adv_data, start=1):
        row = adv_tbl.rows[idx]
        set_row_cant_split(row)
        is_key = code in key_codes
        bg = "FFFFFF" if idx % 2 == 1 else HEX_ROW_ALT
        vpad = 16 if is_compact else 26

        c0, c1, c2, c3 = row.cells
        for c_i, c in enumerate([c0, c1, c2, c3]):
            set_cell_shading(c, HEX_GOLD_BG if (c_i == 0 and is_key) else bg)
            set_cell_margins(c, top=vpad, bottom=vpad, left=45 if c_i == 0 else 58, right=45 if c_i == 0 else 58)
            set_cell_borders(c, top=bd, bottom=bd, left=bd, right=bd)
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        add_run(p0, code, size=7.9, bold=True, color=RGB_DARK if is_key else RGB_MUTED)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        add_run(p1, param, size=7.9, bold=is_key, color=RGB_DARK if is_key else RGB_MUTED)

        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        add_run(p2, default, size=7.5, bold=is_key, color=RGB_GOLD_DARK if is_key else RGB_MUTED)

        p3 = c3.paragraphs[0]
        p3.paragraph_format.space_before = Pt(0)
        p3.paragraph_format.space_after = Pt(0)
        p3.paragraph_format.line_spacing = 1.03
        if is_compact:
            add_run(p3, vi_desc, size=7.6, color=RGB_MUTED)
            add_run(p3, f"  ({en_desc})", size=7.3, italic=True, color=RGB_MUTED)
        else:
            add_run(p3, vi_desc, size=7.8, color=RGB_DARK)
            p3.add_run("\n")
            add_run(p3, en_desc, size=7.3, italic=True, color=RGB_MUTED)

    add_spacer(doc, 4)

    # --- 3D. Motor Speed & Self-Diagnosis ---
    add_subheading(doc, "D. Motor Speed (6-Axis) & Self-Diagnosis", "Tốc độ 6 Chiều & Tự Chẩn đoán", space_before=1, space_after=3)

    d_tbl = doc.add_table(rows=2, cols=2)
    d_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(d_tbl)
    set_table_fixed_layout(d_tbl, CONTENT_WIDTH, [1.65, CONTENT_WIDTH - 1.65])

    d_rows = [
        (
            "D — Motor Speed\n(6-Axis Control)",
            "Chỉnh độc lập tốc độ cụm càng 6 hướng: Left/Right, Forward/Backward, Down/Up — đồng bộ tốc độ hạ/nâng khớp nhịp lắc 2 giai đoạn.",
            "Independently tune all 6 axes (L/R, F/B, Down/Up) to align Down/Up speed smoothly with 2-stage swing rhythm.",
        ),
        (
            "Self-Diagnosis\n(Tự chẩn đoán lỗi)",
            "Menu tích hợp kiểm tra nhanh cảm biến (sensor), hành trình motor và cụm càng khi bảo trì hoặc xử lý lỗi kỹ thuật.",
            "Built-in diagnostic menu to inspect sensors, motor travel, and claw assembly during troubleshooting.",
        ),
    ]
    for r_idx, (lbl, vi_t, en_t) in enumerate(d_rows):
        row = d_tbl.rows[r_idx]
        set_row_cant_split(row)
        c0, c1 = row.cells
        set_cell_shading(c0, HEX_GOLD_BG if r_idx == 0 else HEX_ROW_ALT)
        set_cell_shading(c1, "FFFFFF" if r_idx == 0 else HEX_ROW_ALT)
        for c in [c0, c1]:
            set_cell_margins(c, top=36, bottom=36, left=68, right=68)
            set_cell_borders(c, top=bd, bottom=bd, left=bd, right=bd)
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        p0.paragraph_format.line_spacing = 1.05
        add_run(p0, lbl, size=8.0, bold=True, color=RGB_DARK)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        p1.paragraph_format.line_spacing = 1.05
        add_run(p1, vi_t, size=7.9, color=RGB_BODY)
        p1.add_run("\n")
        add_run(p1, en_t, size=7.4, italic=True, color=RGB_MUTED)

    # =========================================================================
    # PAGE 4: SECTION 04A — 7-STEP PLUSH DISPLAY SOP + HARDWARE PHOTOS
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "04",
        "SOP TRƯNG BÀY THÚ BÔNG (7 BƯỚC) & QUY TẮC 5 LOẠI HÀNG",
        "7-Step Plush Display SOP & 5-Category Merchandising Rules",
        space_after=5,
    )

    add_subheading(doc, "4A. Quy trình Trưng bày Thú bông (7 Bước Chuẩn)", "7-Step Plush Display SOP", space_before=0, space_after=4)

    add_two_photo_grid(
        doc,
        (
            IMG_CLAW_BLACK,
            "Hình 3: Càng JS bọc mút đen (dành cho Thú bông)",
            "Fig 3: Gold JS claw with black rubber sleeves (Plush setup)",
            0.50,
        ),
        (
            IMG_CLAW_WHITE_SNACK,
            "Hình 4: Càng JS bọc mút trắng & thùng carton độn nền (Snack)",
            "Fig 4: JS claw with white tip sleeves & filler carton box (Snack setup)",
            0.50,
        ),
        img_width=1.68,
        target_ratio=0.75,
        space_after=6,
    )

    # Single Clean 7-Row SOP Table
    sop_rows = [
        (
            "Bước 1",
            "Chọn sản phẩm, mút bọc đầu càng & size tủ phù hợp",
            "Khớp kích cỡ thú với độ mở càng JS và kích thước tủ; lắp mút đen cho thú bông (mút trắng cho snack).",
            "Match prize size to claw span & cabinet size; use black tip sleeves for plush (white for snacks).",
        ),
        (
            "Bước 2",
            "Đặt 1 thùng carton độn lên trên lớp sàn trắng mặc định",
            "Đặt 1 thùng carton độn lên trên sàn trắng mặc định của máy để tiết kiệm stock — BẮT BUỘC che kín hoàn toàn dưới lớp thú (tuyệt đối không để lộ thùng carton).",
            "Place 1 filler carton box atop the white floor panel to save stock — must be 100% hidden beneath plush (never exposed).",
        ),
        (
            "Bước 3",
            "Xếp 1 lớp nền mặt ngửa (face-up) thật chặt kín toàn bộ sàn",
            "Phủ kín toàn bộ mặt sàn — kể cả dưới hành lang chữ L gần lỗ rơi. Lớp nền này chỉ để trang trí, tuyệt đối không để BM chạm tới.",
            "Pack 1 tight face-up base layer covering the entire floor (including under the L-corridor) — decorative only; BM must never reach it.",
        ),
        (
            "Bước 4",
            "Xếp các lớp xung quanh hướng mặt ra kính về phía người chơi",
            "Toàn bộ thú ở các tầng xung quanh phải quay mặt thẳng ra phía kính trước để tạo cảm giác sống động và thu hút ánh nhìn.",
            "Face all surrounding plush layers outward toward the front glass for maximum visual appeal.",
        ),
        (
            "Bước 5",
            "Chừa trống hành lang chữ L — chỉ giữ 3 con thú đứng tại điểm A, B, C",
            "Giữ trống hành lang chữ L quanh lỗ rơi phía trên lớp nền, đặt đúng 3 con thú đứng tại 3 điểm A, B, C. Quy tắc độ khó: khoảng trống lớn = KHÓ; khoảng trống nhỏ = DỄ.",
            "Keep the L-shaped corridor above the base clear with exactly 3 standing plush at points A, B, C. Larger gap = Harder; smaller gap = Easier.",
        ),
        (
            "Bước 6",
            "Thiết lập vách chắn mica cao lý tưởng = 1/2 chiều cao con thú",
            "Chiều cao chuẩn bằng 1/2 con thú giúp giữ độ thử thách cân bằng; vách quá cao sẽ làm khách mất động lực chơi.",
            "Set acrylic chute barrier ideally to 1/2 plush height — too high discourages players from trying.",
        ),
        (
            "Bước 7",
            "Tạo độ dốc trưng bày cao dần về phía góc sau máy",
            "Hoàn thiện tổng thể khối thú dốc dần lên về góc sau tủ, tạo chiều sâu trưng bày đầy đặn và bắt mắt.",
            "Slope the finished display upward toward the rear corner so the cabinet looks lush and abundant.",
        ),
    ]

    sop_tbl = doc.add_table(rows=len(sop_rows) + 1, cols=2)
    sop_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(sop_tbl)
    set_table_fixed_layout(sop_tbl, CONTENT_WIDTH, [0.82, CONTENT_WIDTH - 0.82])
    style_header_row(sop_tbl.rows[0], ["Bước / Step", "Nội dung Quy chuẩn (VI & EN)"], pad_v=58, font_size=8.6)

    for idx, (step_lbl, head_vi, body_vi, body_en) in enumerate(sop_rows, start=1):
        row = sop_tbl.rows[idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if idx % 2 == 1 else HEX_ROW_ALT

        c0, c1 = row.cells
        set_cell_shading(c0, HEX_DARK)
        set_cell_margins(c0, top=55, bottom=55, left=45, right=45)
        set_cell_borders(c0, top=bd, bottom=bd, left=bd, right=bd)
        c0.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        add_run(p0, step_lbl, size=8.6, bold=True, color=RGB_GOLD_BRIGHT)
        p0.add_run("\n")
        add_run(p0, f"Step {idx}", size=7.4, italic=True, color=RGBColor(0xD1, 0xD5, 0xDB))

        set_cell_shading(c1, bg)
        set_cell_margins(c1, top=52, bottom=52, left=95, right=85)
        set_cell_borders(c1, top=bd, bottom=bd, left=bd, right=bd)
        c1.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(1.5)
        p1.paragraph_format.line_spacing = 1.07
        add_run(p1, head_vi, size=8.8, bold=True, color=RGB_DARK)

        p2 = c1.add_paragraph()
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.08
        add_run(p2, body_vi, size=8.3, color=RGB_BODY)
        p2.add_run("\n")
        add_run(p2, body_en, size=7.7, italic=True, color=RGB_MUTED)

    # =========================================================================
    # PAGE 5: SECTION 04B — 4 CATEGORY RULES + 5-PHOTO REAL STORE VISUAL PROOF
    # =========================================================================
    add_subheading(
        doc,
        "4B. Quy tắc Trưng bày Theo Loại Hàng (Snack · Nước · Hộp · Túi lớn)",
        "Category-Specific Display Rules",
        page_break=True,
        space_after=4,
    )

    add_bilingual_para(
        doc,
        "Áp dụng cùng quy tắc nền tảng như Thú bông — chỉ bổ sung lưu ý đặc thù theo từng loại hàng:",
        "Apply the same core foundation rules as Plush — add only these category-specific rules:",
        space_after=5,
        size_vi=9.1,
        size_en=8.3,
    )

    cat_rows = [
        (
            "Snack\n(Gói bánh)",
            "Có thể tung hết vào máy",
            "Đổ/tung rải tự nhiên để tạo núi dốc cao dần về góc sau (không cần xếp thẳng hàng từng gói). Lắp mút trắng, cài Mid-V1 = 40.0 và Wholesaler = 5.",
            "Can be tossed freely into the cabinet to build a natural rear-sloping mound. Use white sleeves, Mid-V1 = 40.0, Wholesaler = 5.",
        ),
        (
            "Nước & Lon trụ\n(Drinks & Tubes)",
            "Cần để nằm xuống & Bắt buộc chặn sau",
            "Đặt chai/lon nằm ngang (nắp hướng ra kính) và bắt buộc chèn/chặn chắc ở phía sau để hàng không bị bay, lăn hoặc văng lung tung khi càng tác động.",
            "Lay bottles/tubes horizontally (caps facing glass) and ALWAYS block the rear so items cannot roll, fly, or scatter.",
        ),
        (
            "Hộp\n(Box / Blind Box)",
            "Make sure càng có thể bám được",
            "Nền và tường hậu xếp phẳng ngay ngắn; tầng hộp chơi phía trên đặt nghiêng/đan chéo có khe hở rõ ràng để 3 chấu càng JS bám chắc vào cạnh hộp.",
            "Stack flat base/back wall, then angle or crisscross playable top boxes with clear gaps so all 3 JS claw prongs grip box edges.",
        ),
        (
            "Túi lớn\n(Big Bag)",
            "Make sure có thể grab được cả túi",
            "Xếp phồng tự nhiên vừa tầm độ mở rộng của càng và lực kẹp đủ ôm trọn cả túi (nếu túi to/nặng dễ tuột khi kéo về → tăng BJ Delay Loose).",
            "Keep bags naturally puffed so the open claw spans and grabs the entire bag cleanly (increase BJ Delay Loose if heavy bags slip).",
        ),
    ]

    cat_tbl = doc.add_table(rows=len(cat_rows) + 1, cols=3)
    cat_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(cat_tbl)
    set_table_fixed_layout(cat_tbl, CONTENT_WIDTH, [1.22, 1.58, 4.40])
    style_header_row(cat_tbl.rows[0], ["Loại hàng / Type", "Nguyên tắc Cốt lõi / Key Rule", "Chi tiết Thực hiện (VI & EN)"], pad_v=55, font_size=8.4)

    for idx, (cat_lbl, rule_lbl, vi_t, en_t) in enumerate(cat_rows, start=1):
        row = cat_tbl.rows[idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if idx % 2 == 1 else HEX_ROW_ALT

        c0, c1, c2 = row.cells
        set_cell_shading(c0, HEX_GOLD_BG)
        set_cell_shading(c1, bg)
        set_cell_shading(c2, bg)
        for c in [c0, c1, c2]:
            set_cell_margins(c, top=55, bottom=55, left=75, right=75)
            set_cell_borders(c, top=bd, bottom=bd, left=bd, right=bd)
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        p0.paragraph_format.line_spacing = 1.07
        add_run(p0, cat_lbl, size=8.4, bold=True, color=RGB_DARK)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        p1.paragraph_format.line_spacing = 1.07
        add_run(p1, rule_lbl, size=8.3, bold=True, color=RGB_GOLD_DARK)

        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.08
        add_run(p2, vi_t, size=8.3, color=RGB_BODY)
        p2.add_run("\n")
        add_run(p2, en_t, size=7.7, italic=True, color=RGB_MUTED)

    add_spacer(doc, 7)

    # Visual Proof Gallery: 2x3 Crisp Grid (5 real store demo photos + 1 Dark-Gold Quick Matrix Card)
    p_gal = doc.add_paragraph()
    p_gal.paragraph_format.space_before = Pt(0)
    p_gal.paragraph_format.space_after = Pt(4)
    p_gal.paragraph_format.keep_with_next = True
    add_run(p_gal, "Ảnh Thực tế Trưng bày 5 Loại Hàng tại Cửa hàng", size=9.4, bold=True, color=RGB_DARK)
    add_run(p_gal, "  |  Real Store Display Proof (5 Categories)", size=8.6, bold=True, color=RGB_GOLD_DARK)

    gallery_items = [
        (IMG_DEMO_PLUSH, "1. Thú bông / Plush", "Mặt ngửa nền kín · 3 điểm A-B-C", 0.55),
        (IMG_DEMO_SNACK, "2. Snack", "Tung rải tạo núi · Mút trắng · Mid-V1 40", 0.72),
        (IMG_DEMO_DRINK, "3. Nước / Drinks", "Đặt nằm ngang · Bắt buộc chặn sau", 0.65),
        (IMG_DEMO_BOX, "4. Hộp / Box", "Đặt nghiêng/chéo · Chừa khe bám càng", 0.56),
        (IMG_DEMO_BIGBAG, "5. Túi lớn / Big Bag", "Xếp phồng · Ôm trọn cả túi · BJ nếu nặng", 0.52),
    ]

    gal_tbl = doc.add_table(rows=2, cols=3)
    gal_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(gal_tbl)
    gw = CONTENT_WIDTH / 3.0
    set_table_fixed_layout(gal_tbl, CONTENT_WIDTH, [gw, gw, gw])
    set_row_cant_split(gal_tbl.rows[0])
    set_row_cant_split(gal_tbl.rows[1])

    for idx, (img_path, title_t, sub_t, y_anc) in enumerate(gallery_items):
        r, c_i = divmod(idx, 3)
        cell = gal_tbl.rows[r].cells[c_i]
        set_cell_shading(cell, "FFFFFF")
        set_cell_margins(cell, top=55, bottom=55, left=55, right=55)
        set_cell_borders(cell, top=bd, bottom=bd, left=bd, right=bd)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP

        p_img = cell.paragraphs[0]
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(0)
        p_img.paragraph_format.space_after = Pt(3)
        p_img.paragraph_format.keep_with_next = True
        if os.path.exists(img_path):
            stream = crop_image_stream(img_path, target_ratio=1.0, y_anchor=y_anc, max_width_px=800)
            p_img.add_run().add_picture(stream, width=Inches(2.08))

        p_cap = cell.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_before = Pt(0)
        p_cap.paragraph_format.space_after = Pt(0)
        p_cap.paragraph_format.line_spacing = 1.06
        add_run(p_cap, title_t, size=8.2, bold=True, color=RGB_DARK)
        p_cap.add_run("\n")
        add_run(p_cap, sub_t, size=7.4, italic=True, color=RGB_MUTED)

    # 6th Slot: Dark-Gold Quick Setup Matrix Card (balances 2x3 grid cleanly with zero filler)
    qcell = gal_tbl.rows[1].cells[2]
    set_cell_shading(qcell, HEX_DARK)
    set_cell_margins(qcell, top=85, bottom=75, left=95, right=85)
    set_cell_borders(
        qcell,
        top={"val": "single", "sz": "18", "color": HEX_GOLD},
        bottom=bd,
        left=bd,
        right=bd,
    )
    qcell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    qp0 = qcell.paragraphs[0]
    qp0.paragraph_format.space_before = Pt(0)
    qp0.paragraph_format.space_after = Pt(5)
    add_run(qp0, "QUICK-CHECK MATRIX", size=8.8, bold=True, color=RGB_GOLD_BRIGHT)
    qp0.add_run("\n")
    add_run(qp0, "Thông số đối chiếu nhanh", size=7.8, italic=True, color=RGBColor(0xD1, 0xD5, 0xDB))

    matrix_lines = [
        ("Mút càng: ", "Đen (Thú/Hộp) · Trắng (Snack)"),
        ("Mid-V1 (B3): ", "50.0 (Thú) · 40.0 (Snack)"),
        ("Strong-V (B2): ", "30.0 (Plush mặc định)"),
        ("Wholesaler: ", "X → X+1 (Snack mức 5)"),
        ("Vách mica: ", "1/2 chiều cao sản phẩm"),
        ("Lớp đáy: ", "Kín sàn — BM không chạm"),
        ("Túi nặng: ", "Tăng BJ (Delay Loose)"),
    ]
    for m_lead, m_val in matrix_lines:
        mp = qcell.add_paragraph()
        mp.paragraph_format.space_before = Pt(0)
        mp.paragraph_format.space_after = Pt(3.5)
        mp.paragraph_format.line_spacing = 1.06
        add_run(mp, "▸ ", size=7.8, bold=True, color=RGB_GOLD_BRIGHT)
        add_run(mp, m_lead, size=7.8, bold=True, color=RGB_WHITE)
        add_run(mp, m_val, size=7.8, color=RGBColor(0xE5, 0xE7, 0xEB))

    # =========================================================================
    # PAGE 6: SECTION 05 — 5-STEP CALIBRATION + DO / AVOID PLAYBOOK
    # =========================================================================
    doc.add_page_break()
    add_section_header(
        doc,
        "05",
        "QUY TRÌNH CÀI ĐẶT (5 BƯỚC) & NGUYÊN TẮC NÊN LÀM / CẤM KỴ",
        "5-Step Calibration Sequence & DO / AVOID Operational Playbook",
        space_after=5,
    )

    add_subheading(doc, "5A. Trình tự 5 Bước Cài đặt & Test Play", "5-Step Calibration Sequence", space_before=0, space_after=4)

    calib_rows = [
        (
            "01",
            "General Settings & Wholesaler",
            "Cài Token/Play theo mục tiêu lợi nhuận; bật Wholesaler (X → X+1) kích thích chơi nhiều lượt. Máy Snack cài mức 5 (theo anh Naoya).",
            "Set Token/Play to profit target; enable Wholesaler (X → X+1). Snack machines: set to 5.",
        ),
        (
            "02",
            "Motor Speed (D) — Nhịp 2 Giai đoạn",
            "Chỉnh tốc độ hạ/nâng càng (Down/Up) và 4 trục X/Y khớp nhịp lắc 2 giai đoạn để khách dễ căn lực văng.",
            "Tune Motor Speed (D) Down/Up & X/Y axes to match the 2-stage swing rhythm smoothly.",
        ),
        (
            "03",
            "Advanced Settings — Đúng thứ tự 4 bước:\nB2/B3/B6/B7 → BK → BM → BB/BC",
            "1) B2, B3, B6, B7: Đảm bảo càng LUÔN bám chắc & nhấc được hàng (tránh cảm giác scam).\n"
            "2) BK (Down Time): Tạo độ swing vừa phải, kiểm soát tốt.\n"
            "3) BM (Drop Depth): Chỉnh độ sâu theo từng loại hàng — không chạm lớp đáy trang trí.\n"
            "4) BB (Pull Time) & BC (Pull Power): Kiểm soát lực giật/ném ngược khi càng lên đỉnh.",
            "Strict tuning order: 1) Strong-V/Mid-V1 & Time (must grip & lift) → 2) BK (controlled swing) → 3) BM (depth above base) → 4) BB/BC (backward toss force).",
        ),
        (
            "04",
            "Live Test Play (Người mới vs. Pro)",
            "Chơi thử thực tế ở cả 2 vai: Người mới (thả thẳng) và Người chơi lâu năm (lắc & bấu 2 giai đoạn) để kiểm chứng tỷ lệ thắng.",
            "Benchmark live play as both a Beginner (straight drop) and Experienced Player (2-stage swing).",
        ),
        (
            "05",
            "Tinh chỉnh Hoàn thiện (Final Adjustments)",
            "Vi chỉnh nhỏ lực kẹp, BM, BB/BC hoặc độ rộng hành lang chữ L đến khi đạt đủ 3 trụ cột: Đẹp – Cân bằng – Mượt mà.",
            "Fine-tune voltage, BM, BB/BC, or chute gap until Attractive Display, Balanced Difficulty & Smooth Gameplay align.",
        ),
    ]

    cal_tbl = doc.add_table(rows=len(calib_rows) + 1, cols=3)
    cal_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(cal_tbl)
    set_table_fixed_layout(cal_tbl, CONTENT_WIDTH, [0.46, 1.90, CONTENT_WIDTH - 2.36])
    style_header_row(cal_tbl.rows[0], ["#", "Bước / Step", "Thao tác Chuẩn (VI & EN)"], pad_v=52, font_size=8.4)

    for idx, (num, step_t, vi_t, en_t) in enumerate(calib_rows, start=1):
        row = cal_tbl.rows[idx]
        set_row_cant_split(row)
        bg = "FFFFFF" if idx % 2 == 1 else HEX_ROW_ALT

        c0, c1, c2 = row.cells
        set_cell_shading(c0, HEX_GOLD)
        set_cell_shading(c1, HEX_GOLD_BG if idx == 3 else bg)
        set_cell_shading(c2, bg)
        for c_i, c in enumerate([c0, c1, c2]):
            set_cell_margins(c, top=48, bottom=48, left=45 if c_i == 0 else 75, right=45 if c_i == 0 else 75)
            set_cell_borders(c, top=bd, bottom=bd, left=bd, right=bd)
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        add_run(p0, num, size=9.8, bold=True, color=RGB_DARK)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        p1.paragraph_format.line_spacing = 1.07
        add_run(p1, step_t, size=8.4, bold=True, color=RGB_DARK)

        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_before = Pt(0)
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.08
        add_run(p2, vi_t, size=8.2, color=RGB_BODY)
        p2.add_run("\n")
        add_run(p2, en_t, size=7.6, italic=True, color=RGB_MUTED)

    add_spacer(doc, 8)

    # --- 5B. Side-by-Side DO vs AVOID Table ---
    add_subheading(doc, "5B. Nguyên tắc Nên làm (DO) & Cấm kỵ (AVOID)", "Operational DO / AVOID Checklist", space_before=0, space_after=4)

    da_tbl = doc.add_table(rows=2, cols=2)
    da_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders_none(da_tbl)
    set_table_fixed_layout(da_tbl, CONTENT_WIDTH, [half_w, half_w])
    set_row_cant_split(da_tbl.rows[0])
    set_row_cant_split(da_tbl.rows[1])

    for idx, (h_vi, h_en, bg_hex) in enumerate([
        ("NÊN LÀM (DO — CHUẨN VẬN HÀNH)", "Recommended Best Practices", HEX_OK_BD),
        ("CẤM KỴ (AVOID — TUYỆT ĐỐI TRÁNH)", "Critical Mistakes to Never Make", HEX_WARN_BD),
    ]):
        cell = da_tbl.rows[0].cells[idx]
        set_cell_shading(cell, bg_hex)
        set_cell_margins(cell, top=60, bottom=60, left=95, right=95)
        set_cell_borders(cell, top=bd, bottom=bd, left=bd, right=bd)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        add_run(p, h_vi, size=8.8, bold=True, color=RGB_WHITE)
        p.add_run("\n")
        add_run(p, h_en, size=7.8, italic=True, color=RGBColor(0xF3, 0xF4, 0xF6))

    do_items = [
        ("Càng luôn bám & nhấc được hàng: ", "Chỉnh Strong-V / Mid-V1 đủ lực để khách thấy rõ tương tác thật.", "Keep grip strong enough to lift reliably."),
        ("Chỉnh BM dừng trên lớp đáy: ", "Lớp mặt ngửa dưới sàn chỉ trang trí — luôn giữ khoảng cách an toàn.", "Stop BM above the decorative face-up base."),
        ("Chỉnh BK tạo swing vừa phải: ", "Đủ biên độ lắc mượt để khách kiểm soát bằng kỹ năng 2 giai đoạn.", "Tune moderate BK for controllable 2-stage swing."),
        ("Vách mica chuẩn 1/2 con thú: ", "Cân bằng tỷ lệ thắng và giữ nguyên động lực chinh phục của khách.", "Keep acrylic barrier at 1/2 plush height."),
        ("Chỉnh Top → Low V khi tắt ném đỉnh: ", "Kiểm tra kèm B1 (Volt Mode) để hành vi nhả hàng đúng ý đồ.", "Always set Low Volt Method: Top → Low V to disable top-toss."),
    ]
    avoid_items = [
        ("KHÔNG cài lực kẹp yếu kiểu 'scam': ", "Càng không bám, không nhấc nổi thú làm khách mất hứng ngay lập tức.", "Never weaken grip so claw fails to grip/lift."),
        ("KHÔNG để BM chạm lớp nền đáy: ", "Càng gắp bung lớp nền trang trí, lộ thùng carton và hỏng bố cục tủ.", "Never let BM reach bottom base or expose carton."),
        ("KHÔNG chỉnh BK lắc quá mạnh: ", "Càng văng mất kiểm soát, khó căn điểm bấu và giảm trải nghiệm chơi.", "Never set excessive BK causing wild swing."),
        ("KHÔNG lắp vách mica quá cao: ", "Khách nhìn vào thấy bất khả thi → bỏ đi, giảm doanh thu máy.", "Never set barrier too high — kills play motivation."),
        ("KHÔNG quên Top → Low V: ", "Chỉ đổi chế độ mà quên Low Volt Method khiến máy vẫn ném ngược.", "Never forget Top → Low V when stopping top-tossing."),
    ]

    for idx, (bg_hex, accent_hex, mark, items) in enumerate([
        (HEX_OK_BG, HEX_OK_BD, "✓ ", do_items),
        (HEX_WARN_BG, HEX_WARN_BD, "✕ ", avoid_items),
    ]):
        cell = da_tbl.rows[1].cells[idx]
        set_cell_shading(cell, bg_hex)
        set_cell_margins(cell, top=70, bottom=68, left=95, right=90)
        set_cell_borders(
            cell,
            top=bd,
            bottom={"val": "single", "sz": "14", "color": accent_hex},
            left=bd,
            right=bd,
        )
        for i_idx, (lead, vi_b, en_b) in enumerate(items):
            p = cell.paragraphs[0] if i_idx == 0 else cell.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(4 if i_idx < len(items) - 1 else 0)
            p.paragraph_format.line_spacing = 1.07
            add_run(p, mark, size=8.5, bold=True, color=RGB_OK if idx == 0 else RGB_WARN)
            add_run(p, lead, size=8.4, bold=True, color=RGB_DARK)
            add_run(p, vi_b, size=8.3, color=RGB_BODY)
            p.add_run("\n")
            add_run(p, f"   {en_b}", size=7.6, italic=True, color=RGB_MUTED)

    # Keep Word's mandatory post-table trailing paragraph tiny so zero blank page spawns
    p_end = doc.add_paragraph()
    p_end.paragraph_format.space_before = Pt(0)
    p_end.paragraph_format.space_after = Pt(0)
    p_end.paragraph_format.line_spacing = 1.0
    p_end.add_run().font.size = Pt(1)

    # Save (with graceful preview fallback if target .docx is locked open in MS Word)
    try:
        doc.save(OUTPUT_DOCX)
        print("SUCCESS_OVERWRITE:", OUTPUT_DOCX)
    except PermissionError:
        os.makedirs(os.path.dirname(FALLBACK_PREVIEW_DOCX), exist_ok=True)
        doc.save(FALLBACK_PREVIEW_DOCX)
        print("LOCKED_FALLBACK_SAVED:", FALLBACK_PREVIEW_DOCX)


if __name__ == "__main__":
    build_document()
