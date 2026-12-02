/* ==========================================================================
   KingKong Arcade — Taiwan Catcher OJT Playbook Controller
   Omsom-Inspired Theory-First Guided Deck (Chapters 00–06) ->
   Calm, Uncluttered Interactive 3D Practice Studio (Chapter 07)
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // Bilingual Dictionary (VI / EN / VI+EN)
  // --------------------------------------------------------------------------
  var I18N = {
    hdrGuide: { vi: 'TÀI LIỆU ĐÀO TẠO OJT', en: 'OJT TRAINING GUIDE', bi: 'OJT TRAINING GUIDE' },

    // Cover
    coverKicker: {
      vi: 'HƯỚNG DẪN ĐÀO TẠO THỰC TẾ (OJT) • VẬN HÀNH MÁY GẮP THÚ',
      en: 'ON-THE-JOB TRAINING (OJT) • TAIWAN CATCHER OPERATIONS',
      bi: 'OJT TRAINING PLAYBOOK • KINGKONG ARCADE'
    },
    coverLead: {
      vi: 'Hiểu bản chất kỹ năng trước — Thực hành mô hình 3D sau. Hướng dẫn gọn gàng dành cho nhân sự vận hành máy gắp thú KingKong Arcade.',
      en: 'Master the theory and philosophy first — then practice hands-on in 3D. A clear operational playbook for KingKong Arcade staff.'
    },
    btnStartTheory: { vi: 'Bắt đầu học Lý thuyết →', en: 'Start Theory Guide →', bi: 'Bắt đầu Lý thuyết / Start →' },
    btnJump3D: { vi: 'Mở thẳng Thực hành 3D', en: 'Skip to 3D Studio', bi: 'Mở 3D Studio' },

    // Contents
    tocHint: {
      vi: 'Đi lần lượt từ mục 01 đến 06 để nắm chắc tư duy, thông số Setting & trưng bày 5 loại hàng, sau đó thực hành trực quan trên máy 3D tại mục 07.',
      en: 'Walk through sections 01–06 to understand philosophy, machine settings, and display demos for 5 product types — then explore the live 3D machine in section 07.'
    },
    tocPart1: { vi: 'PHẦN I — LÝ THUYẾT CỐT LÕI', en: 'PART I — THEORY GUIDE' },
    tocPart2: { vi: 'PHẦN II — THỰC HÀNH TRỰC QUAN', en: 'PART II — INTERACTIVE 3D' },
    tocItem2: { vi: 'Tư duy Kỹ năng & 3 Mục tiêu Cốt lõi', en: 'Philosophy & 3 Key Objectives' },
    tocItem3: { vi: 'Kỹ thuật Lắc càng 2 Giai đoạn', en: '2-Stage Swing Mechanics' },
    tocItem4: { vi: 'Thông số Setting (A / B1–BM / D)', en: 'Machine Settings (A / B1–BM / D)' },
    tocItem5: { vi: 'SOP Trưng bày Thú bông 7 Bước', en: '7-Step Plush Display SOP' },
    tocItemGoods: { vi: 'Trưng bày Theo Loại Hàng (Thú bông · Snack · Nước · Hộp · Túi lớn)', en: 'Display by Product Type (Plush · Snack · Drinks · Boxes · Big Bags)' },
    tocItem6: { vi: 'Quy trình Cài đặt & Nguyên tắc Cấm kỵ', en: 'Calibration & Do / Avoid Rules' },
    tocItem7: { vi: 'Phòng Thực hành 3D Tương tác (Lắc càng • Trưng bày • Setting)', en: 'Interactive 3D Practice Studio (Swing • Display • Settings)' },

    // Chapter 02
    c2Headline: { vi: 'KỸ NĂNG THAY MAY RỦI', en: 'SKILL OVER LUCK' },
    c2PhotoCap: {
      vi: 'Máy Taiwan Catcher tại KingKong Arcade — Lỗ rơi góc trước-trái & vách chắn mica chữ L.',
      en: 'Actual KingKong Arcade cabinet — front-left drop chute & L-shaped acrylic barrier.'
    },
    c2Intro: {
      vi: 'Bản chất của Taiwan Catcher là tạo trải nghiệm chơi vui bằng kỹ năng lắc càng thực thụ — phá bỏ suy nghĩ máy gắp thú chỉ là may rủi hay chỉ ngồi chờ lượt trúng đảm bảo (guaranteed grab).',
      en: 'Taiwan Catcher is built around genuine skill-based claw swinging — breaking the misconception that claw machines rely purely on luck or waiting passively for a guaranteed grab.'
    },
    c2P1Title: { vi: '01 — TRƯNG BÀY HẤP DẪN (ATTRACTIVE DISPLAY)', en: '01 — ATTRACTIVE DISPLAY' },
    c2P1Body: {
      vi: 'Thú bông và quà trưng bày phải trông đầy đặn, gọn gàng, hướng mặt về người chơi để tạo sức hút ngay từ ánh nhìn đầu tiên.',
      en: 'Prizes should look full, organized, and visually appealing — drawing players in at first glance.'
    },
    c2P2Title: { vi: '02 — ĐỘ KHÓ CÂN BẰNG (BALANCED DIFFICULTY)', en: '02 — BALANCED DIFFICULTY' },
    c2P2Body: {
      vi: 'Máy đủ thử thách để giữ biên lợi nhuận mục tiêu, nhưng luôn cho phép người chơi có kỹ năng chinh phục giải thưởng một cách công bằng.',
      en: 'Challenging enough to meet margin goals, yet fair so skilled players can consistently win.'
    },
    c2P3Title: { vi: '03 — TRẢI NGHIỆM MƯỢT MÀ (SMOOTH GAMEPLAY)', en: '03 — SMOOTH GAMEPLAY' },
    c2P3Body: {
      vi: 'Lực kẹp càng, tốc độ di chuyển và nhịp thời gian phải phối hợp ăn khớp để mỗi lượt chơi đều thật tay và thú vị.',
      en: 'Claw strength, movement speed, and timing must harmonize to deliver an enjoyable player experience.'
    },

    // Chapter 03
    c3Headline: { vi: 'HAI GIAI ĐOẠN. MỘT NHỊP LẮC.', en: 'TWO STAGES. ONE RHYTHM.' },
    svgPanelATitle: { vi: 'A · KHÔNG LẮC CÀNG — THẢ THẲNG', en: 'A · NO SWING — STRAIGHT DROP', bi: 'A · KHÔNG LẮC / NO SWING' },
    svgStraightDrop: { vi: 'Thả thẳng', en: 'Straight drop', bi: 'Thả thẳng' },
    svgTossAway: { vi: 'NÉM NGƯỢC LỖ →', en: 'TOSSED AWAY →', bi: 'NÉM NGƯỢC LỖ →' },
    svgPanelBTitle: { vi: 'B · CÓ KỸ NĂNG LẮC & BẤU', en: 'B · WITH SWING & HOOK SKILL', bi: 'B · CÓ KỸ NĂNG / SKILL' },
    svgPullChute: { vi: '← KÉO VỀ PHÍA LỖ', en: '← PULL TO CHUTE', bi: '← KÉO VỀ LỖ' },
    c3DiagramCap: {
      vi: 'So sánh trực tiếp: (A) Thả thẳng không lắc luôn bị máy ném ngược về bên phải (vào trong máy) — (B) Lắc ① đu về lỗ rồi ② tiến tới bấu đúng nhịp để ③ kéo thú qua vách chắn rơi vào lỗ.',
      en: 'Direct comparison: (A) A straight drop without swinging always gets tossed right (away from the chute) — (B) Swing ① toward the chute, then ② hook-grab on the forward swing to ③ pull the plush over the barrier into the chute.'
    },
    c3S1Head: { vi: 'STAGE 1 — LUI VỀ (SWING)', en: 'STAGE 1 — SWING-BACK' },
    c3S1Body: {
      vi: 'Lắc càng tạo đà trước khi thả. Khi càng bắt đầu hạ xuống, càng phải đu/văng ngược về phía miệng lỗ rơi (góc trước-trái).',
      en: 'Swing the claw before dropping so that as it descends, it swings backward toward the front-left drop chute.'
    },
    c3S2Head: { vi: 'STAGE 2 — GRAB (TIẾN TỚI & BẤU)', en: 'STAGE 2 — ADVANCE & HOOK-GRAB' },
    c3S2Body: {
      vi: 'Canh đúng nhịp khi càng tiến về phía trước để bấm bấu (grab) trúng điểm tựa của thú, tận dụng đà lắc để kéo và lật thú qua vách chắn rơi vào lỗ.',
      en: 'Time the hook-grab as the claw swings forward into the prize, using swing momentum to pull and flip the plush over the barrier into the chute.'
    },
    c3SpeedRule: {
      vi: 'Tốc độ càng (Down Speed / Mục D) phải được cài khớp đúng nhịp 2 giai đoạn này để khách cảm nhận được kỹ năng lắc, thay vì chỉ chờ lượt trúng đảm bảo.',
      en: 'Claw speed (Down Speed / Section D) must be calibrated to match this 2-stage rhythm so customers feel skill and fun rather than waiting for guaranteed grabs.'
    },
    c3NoSkillHead: { vi: 'KHÔNG LẮC CÀNG (THẢ THẲNG)', en: 'NO SWING SKILL (STRAIGHT DROP)' },
    c3NoSkillBody: {
      vi: 'Thả càng thẳng xuống gắp bình thường: khi càng lên đến đỉnh, Taiwan Catcher luôn ném ngược thú về phía đối diện lỗ rơi (hất vào trong máy).',
      en: 'Dropping straight without swinging: once the claw reaches the top, Taiwan Catcher always tosses the prize backward — away from the chute (inward).'
    },
    c3SkillHead: { vi: 'CÓ KỸ NĂNG LẮC & BẤU', en: 'WITH SWING & HOOK SKILL' },
    c3SkillBody: {
      vi: 'Lắc càng đu về phía lỗ khi hạ xuống rồi canh nhịp tiến tới bấu (grab) đúng điểm tựa — tạo lực kéo/lật được plush về phía lỗ rơi để chiến thắng bằng kỹ năng.',
      en: 'Swing back toward the chute on descent, then time the angled hook-grab on advance — dragging and flipping the plush toward the drop chute by skill.'
    },

    // Chapter 04
    c4Headline: { vi: 'THÔNG SỐ SETTING', en: 'MACHINE SETTINGS' },
    c4SecA: {
      vi: 'Chỉnh số xu/lượt (Token/Play), thời gian chơi (Play Time), nhạc & âm lượng. Có thể bật Wholesaler (X xu → X+1 lượt) để khuyến khích khách chơi liên tiếp trên cùng 1 máy.',
      en: 'Configure Token/Play, Play Time, Music & Volume. Enable Wholesaler (X tokens → X+1 plays) to encourage repeated plays on the same machine.'
    },
    c4Naoya: {
      vi: 'Trao đổi với anh Naoya: Hầu hết các máy snack có thể thiết lập mức 5 (cùng Mid-V1 = 40.0 và đầu mút trắng).',
      en: 'Note from Naoya: Most snack machines can be set to 5 (paired with Mid-V1 = 40.0 and white claw sleeves).'
    },
    c4SecD: {
      vi: 'Chỉnh độc lập tốc độ 6 chiều (Trái/Phải, Tiến/Lùi, Lên/Xuống). Máy có sẵn chế độ Self-Diagnosis để tự chẩn đoán lỗi càng và motor khi sửa chữa.',
      en: 'Independently adjust all 6 motor directions (Left/Right, Forward/Backward, Down/Up). Includes built-in Self-Diagnosis for troubleshooting machine or claw issues.'
    },
    c4TableHead: { vi: 'B — ADVANCED SETTINGS (THÔNG SỐ TRỌNG YẾU)', en: 'B — ADVANCED SETTINGS (CORE PARAMETERS)' },
    c4TableHeadAll: { vi: 'B — TOÀN BỘ 21 MÃ ADVANCED SETTINGS (B1–BM)', en: 'B — ALL 21 ADVANCED SETTINGS (B1–BM)' },
    btnShowAll21: { vi: '+ Xem đủ 21 mã B1–BM', en: '+ Show all 21 B1–BM' },
    btnShowCore: { vi: '− Thu gọn 11 mã trọng yếu', en: '− Show 11 core params' },
    thFunction: { vi: 'Chức năng & Lưu ý vận hành', en: 'Function & Operational Notes' },

    // Chapter 05
    c5Headline: { vi: '7 BƯỚC TRƯNG BÀY THÚ BÔNG', en: '7-STEP PLUSH DISPLAY SOP' },
    c5Intro: {
      vi: 'Quy trình chuẩn từ nhà cung cấp giúp tủ máy vừa nhìn đầy đặn hấp dẫn, vừa kiểm soát chính xác độ khó cho từng dòng thú bông.',
      en: 'Supplier standard workflow ensuring an abundant showcase while dialing fair, predictable difficulty for plush merchandise.'
    },
    c5Cap1: { vi: 'Càng JS + Mút đen (Thú bông)', en: 'JS Claw + Black Sleeves (Plush)' },
    c5Cap2: { vi: 'Mút trắng & Box độn (Snack)', en: 'White Sleeves & Filler Box (Snacks)' },

    // Chapter 05 (NEW): 5 Goods Categories Display Demos
    cGoodsHeadline: { vi: 'TRƯNG BÀY 5 LOẠI HÀNG', en: '5 PRODUCT DISPLAY DEMOS' },
    cGoodsIntro: {
      vi: 'Quy tắc nền tảng giống phần Thú bông — chỉ bổ sung lưu ý đặc thù theo từng loại hàng để tối ưu độ bắt mắt và khả năng gắp thực tế.',
      en: 'Core display fundamentals stay the same as Plush — simply apply each product category’s specific rule below.'
    },
    btnGoodsView3D: { vi: 'Xem mô hình 3D loại hàng này →', en: 'Open in 3D Studio →', bi: 'Xem mô hình 3D →' },
    goodsGalleryHint: {
      vi: 'ẢNH DEMO THỰC TẾ TẠI CỬA HÀNG (BẤM ĐỂ PHÓNG TO)',
      en: 'ACTUAL STORE DEMO PHOTOS (CLICK TO ZOOM)'
    },

    // Chapter 06
    c6Headline: { vi: 'QUY TRÌNH CÀI ĐẶT & TEST PLAY', en: 'CALIBRATION & TEST PLAY' },
    c6DoHead: { vi: 'NÊN LÀM (DO)', en: 'DO (BEST PRACTICES)' },
    c6AvoidHead: { vi: 'CẤM KỴ (AVOID)', en: 'AVOID (NEVER DO)' },
    c6NextEyebrow: { vi: 'PHẦN II • THỰC HÀNH TRỰC QUAN', en: 'PART II • HANDS-ON PRACTICE' },
    c6NextTitle: { vi: 'Đã nắm vững lý thuyết? Thực hành ngay trên Mô hình 3D!', en: 'Theory clear? Practice live on the 3D Machine!' },
    btnEnter3D: { vi: 'Vào Phòng Thực hành 3D →', en: 'Enter 3D Studio →', bi: 'Vào 3D Studio →' },

    // Chapter 07: 3D Studio
    camDefault: { vi: '3/4', en: '3/4', bi: '3/4' },
    camSide: { vi: 'Hông', en: 'Side', bi: 'Hông' },
    camTop: { vi: 'Từ trên', en: 'Top', bi: 'Trên' },
    camClaw: { vi: 'Cận cảnh JS', en: 'JS Claw', bi: 'Càng JS' },
    toggleGlassHide: { vi: 'Ẩn kính', en: 'Hide Glass', bi: 'Kính' },
    toggleGlassShow: { vi: 'Hiện kính', en: 'Show Glass', bi: 'Kính' },
    toggleLabels: { vi: 'Nhãn 3D', en: '3D Labels', bi: 'Nhãn 3D' },

    stab1: { vi: 'Lắc càng', en: 'Swing', bi: 'Lắc càng' },
    stab2: { vi: 'Trưng bày', en: 'Display', bi: 'Trưng bày' },
    stab3: { vi: 'Thử Setting', en: 'Lab', bi: 'Setting Lab' },
    gPlushShort: { vi: 'Thú bông', en: 'Plush', bi: 'Plush' },
    gSnackShort: { vi: 'Snack', en: 'Snack', bi: 'Snack' },
    gDrinkShort: { vi: 'Nước', en: 'Drinks', bi: 'Nước' },
    gBoxShort: { vi: 'Hộp', en: 'Boxes', bi: 'Hộp' },
    gBigBagShort: { vi: 'Túi lớn', en: 'Big Bag', bi: 'Túi lớn' },
    studioDemoPhotosLabel: { vi: 'Ảnh mẫu thực tế (Bấm phóng to)', en: 'Real Store Photos (Click to Zoom)' },
    btnPrevCat: { vi: '← Loại trước', en: '← Prev Type' },
    btnNextCat: { vi: 'Loại tiếp →', en: 'Next Type →' },

    r1Title: { vi: 'So sánh 2 Demo: Không lắc vs Có kỹ năng', en: '2 Demos: No Swing vs. Swing & Hook' },
    r1Desc: {
      vi: 'Chuyển giữa 2 demo bên dưới để thấy rõ sự khác biệt: thả thẳng không lắc sẽ luôn bị ném ngược lỗ, còn có kỹ năng lắc & bấu sẽ kéo được plush về lỗ.',
      en: 'Switch between both demos below: a straight drop without swinging always gets tossed away from the chute, while swinging & hooking pulls the plush into the chute.'
    },
    r1ModeLabel: { vi: 'Chọn Demo so sánh', en: 'Select Demo Comparison' },
    demoNoSkill: { vi: 'Không lắc càng', en: 'No Swing Skill' },
    demoSkill: { vi: 'Có kỹ năng bấu', en: 'With Swing & Hook' },
    t1NoteNoSkill: {
      vi: 'Không lắc càng: Thả thẳng xuống gắp → khi càng lên đỉnh máy LUÔN ném ngược thú về phía đối diện lỗ rơi (vào trong máy).',
      en: 'No Swing: Straight vertical drop → at the top, the machine ALWAYS tosses the plush backward away from the chute.'
    },
    t1NoteSkill: {
      vi: 'Có kỹ năng lắc & bấu: Lắc càng đu về lỗ khi hạ xuống rồi bấu (grab) đúng nhịp tiến tới → kéo được plush về phía lỗ rơi!',
      en: 'With Swing & Hook: Swing toward chute on descent, then hook-grab on forward swing → drags/pulls the plush right into the chute!'
    },
    r1Playback: { vi: 'Điều khiển mô phỏng', en: 'Simulation Playback' },
    btnPause: { vi: 'Tạm dừng', en: 'Pause' },
    btnPlay: { vi: 'Tiếp tục', en: 'Play' },
    r1Jump: { vi: 'Chọn giai đoạn', en: 'Jump to Stage' },
    sl1NoSkill: { vi: 'Thả càng thẳng xuống (Không lắc)', en: 'Drop claw straight down (No swing)' },
    sl2NoSkill: { vi: 'Kẹp thẳng & Nhấc lên đỉnh', en: 'Straight grab & lift to peak' },
    sl3NoSkill: { vi: 'Luôn bị ném ngược lại so với lỗ!', en: 'Always tossed away from the chute!' },
    sl1Skill: { vi: 'Lắc càng đu về phía lỗ (Lui về)', en: 'Swing back toward chute on descent' },
    sl2Skill: { vi: 'Tiến tới & Bấu (Hook / Grab)', en: 'Advance forward & Hook-Grab' },
    sl3Skill: { vi: 'Kéo được plush về phía lỗ rơi!', en: 'Pulls plush right into the chute!' },

    r2Kicker: { vi: 'LẮP RÁP 7 BƯỚC SOP', en: '7-STEP SOP BUILDER' },
    sopSleeveTitle: { vi: 'Thử đổi Mút bọc đầu càng JS', en: 'Switch JS Claw Tip Sleeves' },
    sleeveBlack: { vi: 'Mút đen (Thú bông)', en: 'Black (Plush)' },
    sleeveWhite: { vi: 'Mút trắng (Snack)', en: 'White (Snacks)' },
    sopGapTitle: { vi: 'Khoảng trống gần lỗ', en: 'Chute Toss Gap' },
    gapSmall: { vi: 'Nhỏ = Dễ', en: 'Small = Easy' },
    gapLarge: { vi: 'Lớn = Khó', en: 'Large = Hard' },
    sopBarrierTitle: { vi: 'Chiều cao vách mica', en: 'Acrylic Barrier Height' },
    barLow: { vi: 'Thấp', en: 'Low' },
    barIdeal: { vi: '1/2 Thú ★', en: '1/2 Plush ★' },
    barHigh: { vi: 'Quá cao', en: 'Too High' },
    btnPrev: { vi: '← Trước', en: '← Prev' },
    btnNext: { vi: 'Tiếp theo →', en: 'Next →' },
    btnAutoTour: { vi: '▶ Auto Tour', en: '▶ Auto Tour' },
    btnStopTour: { vi: '■ Dừng Tour', en: '■ Stop' },

    labTitle: { vi: 'TINH CHỈNH THÔNG SỐ (B1–BM)', en: 'PARAMETER CALIBRATION (B1–BM)' },
    btnReset: { vi: 'Mặc định', en: 'Reset' },
    paramGrip: { vi: 'B2/B3 · Lực kẹp', en: 'B2/B3 · Grip Voltage' },
    paramBK: { vi: 'BK · Down Time (Swing)', en: 'BK · Down Time (Swing)' },
    paramBM: { vi: 'BM · Drop Depth', en: 'BM · Drop Depth' },
    paramBBBC: { vi: 'BB/BC · Lực ném ngược lỗ', en: 'BB/BC · Backward Pull Power' },
    btnTestDrop: { vi: '▶ Chạy thử 1 lượt (Test Drop)', en: '▶ Run 3D Test Drop' },
    btnTesting: { vi: 'Đang mô phỏng...', en: 'Simulating...' },

    // Footer
    footPrev: { vi: '← Chương trước', en: '← Previous', bi: '← Trước / Prev' },
    footNext: { vi: 'Chương tiếp theo →', en: 'Next Chapter →', bi: 'Tiếp / Next →' },
    footBackTheory: { vi: '← Xem lại Lý thuyết', en: '← Back to Theory', bi: '← Lý thuyết / Theory' }
  };

  // Chapter Running Header Names (Indices 0..8)
  var CHAPTER_NAMES = [
    { vi: 'TRANG BÌA', en: 'COVER' },
    { vi: 'MỤC LỤC', en: 'CONTENTS' },
    { vi: 'TƯ DUY & 3 MỤC TIÊU', en: 'PHILOSOPHY & OBJECTIVES' },
    { vi: 'KỸ THUẬT 2 GIAI ĐOẠN', en: '2-STAGE MECHANICS' },
    { vi: 'THÔNG SỐ SETTING', en: 'MACHINE SETTINGS' },
    { vi: 'SOP TRƯNG BÀY 7 BƯỚC', en: '7-STEP DISPLAY SOP' },
    { vi: 'TRƯNG BÀY 5 LOẠI HÀNG', en: '5 PRODUCT DISPLAY DEMOS' },
    { vi: 'CÀI ĐẶT & DO / AVOID', en: 'CALIBRATION & RULES' },
    { vi: 'PHÒNG THỰC HÀNH 3D', en: '3D PRACTICE STUDIO' }
  ];

  // All 21 B1–BM Parameters (Faithful to OJT Notes & Word Report)
  var ADV_PARAMS = [
    { code: 'B1', name: 'Volt Mode', def: '"Figure"', key: true,
      vi: 'Figure ném hàng khi lên đỉnh; Doll / BigDoll giữ kéo về lỗ. Muốn không ném đỉnh cần chỉnh thêm Low Volt Method (Top → Low V).',
      en: '"Figure" tosses at top; "Doll"/"BigDoll" hold & pull to chute. To stop top-tossing, also set Low Volt Method: Top → Low V.' },
    { code: 'B2', name: 'Strong-V', def: '30.0 (Plush)', key: true,
      vi: 'Điện áp kẹp mạnh ban đầu khi càng đóng giữ thú. Mặc định 30.0 cho gấu bông.',
      en: 'Initial gripping voltage when closing on prize. Default 30.0 for plush toys.' },
    { code: 'B3', name: 'Mid-V1', def: '50.0 / 40.0', key: true,
      vi: 'Điện áp giữ khi nhấc/kéo hàng. Mặc định 50.0 cho gấu bông; 40.0 cho snack.',
      en: 'Holding voltage during lift/return. Default 50.0 for plush; 40.0 for snacks.' },
    { code: 'B4', name: 'Mid-V2', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'B5', name: 'Weak-V', def: '0', key: false,
      vi: 'Điện áp thả yếu. Mặc định bằng 0.', en: 'Weak/release voltage stage. Default 0.' },
    { code: 'B6', name: 'Strong-V Time', def: '0.30s', key: true,
      vi: 'Thời gian duy trì lực kẹp Strong-V. Mặc định 0.30 giây.',
      en: 'Duration for Strong-V grip. Default 0.30s.' },
    { code: 'B7', name: 'Mid-V1 Time', def: '1.80s', key: true,
      vi: 'Nếu khoảng cách từ càng đến thú lớn, phải tăng giá trị này để tránh càng dừng sớm khi kéo về.',
      en: 'Increase when claw-to-prize distance is large so the claw does not stop prematurely while returning.' },
    { code: 'B8', name: 'Mid-V2 Time', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'B9', name: 'Weak-V Time', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'BA', name: 'Weak-V Method', def: 'No config', key: false,
      vi: 'Mặc định không cần chỉnh (liên quan hành vi chuyển áp thấp tại B1).',
      en: 'No configuration required by default (see B1 Low Volt Method note).' },
    { code: 'BB', name: 'Pull Time', def: '0.02s', key: true,
      vi: 'Thời gian chờ trước khi càng nhả thú (giá trị cao → chờ lâu hơn sau khi kéo về).',
      en: 'Waiting time before release (higher value = longer wait after claw returns).' },
    { code: 'BC', name: 'Pull Power', def: '2', key: true,
      vi: 'Giá trị càng cao thì lực càng giật/ném thú ngược về phía sau càng mạnh.',
      en: 'Higher value increases force with which the claw pulls/tosses prize backward.' },
    { code: 'BD', name: 'Drop Delay', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'BE', name: 'StrongVDelay', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'BF', name: 'Rise Delay', def: 'No config', key: false,
      vi: 'Không cần cài đặt.', en: 'No configuration required.' },
    { code: 'BG', name: 'SuperStrongV', def: '48.0', key: false,
      vi: 'Điện áp kẹp siêu mạnh. Mặc định 48.0.', en: 'Maximum boost gripping voltage. Default 48.0.' },
    { code: 'BH', name: 'PullTimeDelay', def: 'Conditional', key: true,
      vi: 'Khi BB & BK chậm và BC/BD đặt Off, chỉnh BH để tạo swing khi kéo về. Giảm BH → trễ mở càng lâu hơn.',
      en: 'When BB & BK are slow and BC/BD are Off, adjust BH for return swing. Decreasing BH lengthens open delay.' },
    { code: 'BJ', name: 'Delay Loose', def: '"Off"', key: true,
      vi: 'Hàng quá lớn dễ tuột khi kéo về thì tăng giá trị này; hàng thường giữ mặc định "Off".',
      en: 'Increase only if large prizes slip out while returning; otherwise keep "Off".' },
    { code: 'BK', name: 'Down Time', def: 'By setup', key: true,
      vi: 'Thời gian càng hạ xuống vị trí chỉ định — quyết định độ lắc (swing) của càng.',
      en: 'Controls descent duration to target position — directly impacts swing control.' },
    { code: 'BL', name: 'Up Stop Delay', def: '"Off"', key: false,
      vi: 'Độ trễ dừng khi càng lên đỉnh. Mặc định "Off", thường không cần chỉnh.',
      en: 'Delay before stopping at upper position. Default "Off" (usually unchanged).' },
    { code: 'BM', name: 'Drop Depth', def: 'By setup', key: true,
      vi: 'Độ sâu hạ càng. Quy tắc: nếu càng chưa đủ sâu, tăng BK trước rồi mới chỉnh BM. Không chạm lớp đáy trang trí.',
      en: 'Claw descent depth. Rule: if claw fails to reach bottom target, increase BK first, then adjust BM. Never hit base fill.' }
  ];

  // 7-Step Plush Display SOP
  var SOP_STEPS = [
    {
      step: 1, cam: 'claw',
      titleVi: 'Chọn sản phẩm, mút bọc càng & size máy phù hợp',
      titleEn: 'Select Suitable Product, Claw Sleeves & Machine Size',
      descVi: 'Chọn thú bông khớp độ mở càng JS, chọn mút bọc đầu càng phù hợp độ ma sát (đen cho thú bông, trắng cho snack) và chọn kích cỡ tủ máy tương ứng.',
      descEn: 'Match prize size to claw width, pick rubber tip sleeves for grip/friction (black for plush, white for snacks), and pair with the right cabinet size.',
      tipVi: 'Thử bấm đổi Mút đen / Mút trắng bên dưới để quan sát cận cảnh càng JS.',
      tipEn: 'Toggle Black / White sleeves below to inspect the Gold JS claw close-up.'
    },
    {
      step: 2, cam: 'front',
      titleVi: 'Đặt thùng carton độn vào khoang máy (đỡ tốn stock)',
      titleEn: 'Place Cardboard Filler Box Inside Cabinet (Save Stock)',
      descVi: 'Máy mặc định đã có sẵn lớp sàn trắng bên dưới; ta đặt thêm 1 thùng carton lên trên (khu vực giữa/sau) để nâng độ cao trưng bày mà không phải chôn quá nhiều hàng tồn (stock) phía dưới.',
      descEn: 'The machine already comes with a built-in lower deck; place a cardboard filler box on top (mid/back zone) to build display height without burying excessive stock underneath.',
      tipVi: 'Kích thước và số lượng thùng carton linh hoạt theo cỡ thú và chiều sâu từng tủ máy.',
      tipEn: 'Adjust cardboard box size and count depending on prize dimensions and cabinet depth.'
    },
    {
      step: 3, cam: 'top',
      titleVi: 'Trưng bày 1 lớp nền Face-Up (xếp rất chặt)',
      titleEn: 'Arrange Base Layer Face-Up (Tightly Packed)',
      descVi: 'Xếp kín một lớp thú bông nằm ngửa mặt lên trên (face-up) ép thật chặt nhau làm nền trang trí vững chắc.',
      descEn: 'Pack one tightly fitted base layer of plushies face-up across the filler surface as a solid decorative foundation.',
      tipVi: 'Lớp đáy này chỉ dùng để trang trí — không chỉnh BM chạm xuống đây.',
      tipEn: 'This base layer is decorative only — never let BM Drop Depth reach it.'
    },
    {
      step: 4, cam: 'default',
      titleVi: 'Trưng bày các lớp xung quanh hướng mặt về người chơi',
      titleEn: 'Arrange Perimeter Layers Facing Players',
      descVi: 'Xếp các lớp thú xung quanh sao cho toàn bộ mặt thú hướng thẳng ra phía người chơi để tăng tối đa sức hút thị giác.',
      descEn: 'Turn surrounding plush layers outward facing the front glass so walk-by players immediately make eye contact.',
      tipVi: 'Mặt thú nhìn thẳng ra ngoài giúp tủ trông sống động và thu hút hơn nhiều.',
      tipEn: 'Outward-facing plushies dramatically lift cabinet appeal and stop foot traffic.'
    },
    {
      step: 5, cam: 'top',
      titleVi: 'Chừa khoảng trống gần lỗ & Giữ thú tại 3 điểm A, B, C',
      titleEn: 'Leave Toss Gap Near Chute + Keep Points A, B & C',
      descVi: 'Chừa 1 vùng trống sát miệng lỗ để càng ném thú rơi vào, nhưng bắt buộc đặt thú ở 3 điểm A, B, C quanh miệng lỗ. Vùng trống càng lớn → càng khó; càng nhỏ → càng dễ.',
      descEn: 'Leave a toss zone beside the drop chute while keeping plush at key points A, B, and C. Larger gap = harder; smaller gap = easier.',
      tipVi: 'Kéo thanh trượt Khoảng trống gần lỗ bên dưới để xem độ khó thay đổi trực tiếp.',
      tipEn: 'Drag the Chute Gap slider below to see how gap size changes difficulty live.'
    },
    {
      step: 6, cam: 'side',
      titleVi: 'Thiết lập vách chắn mica (Cao lý tưởng = 1/2 con thú)',
      titleEn: 'Set Acrylic Barrier (Ideal Height = 1/2 Plush)',
      descVi: 'Độ cao vách chắn đẹp nhất bằng 1/2 chiều cao con thú. Vách cao hơn làm game khó hơn, nhưng nếu quá cao khách sẽ mất động lực chơi.',
      descEn: 'Optimal barrier height is 1/2 the plush height. Taller walls increase difficulty, but setting it too high discourages customers from playing.',
      tipVi: 'Kéo thanh trượt Chiều cao vách mica bên dưới và so với vạch 1/2 trên thước đo 3D.',
      tipEn: 'Adjust the Barrier Height slider below against the 1/2 plush ruler in 3D.'
    },
    {
      step: 7, cam: 'default',
      titleVi: 'Tạo độ dốc trưng bày về phía góc máy',
      titleEn: 'Slope Display Toward the Machine Corner',
      descVi: 'Hoàn thiện mặt trưng bày tạo độ dốc cao dần về phía góc sau máy, giúp tổng thể tủ nhìn đầy đặn và giàu chiều sâu.',
      descEn: 'Shape the upper display so it slopes up toward the back corner, giving the machine a full, abundant presence.',
      tipVi: 'Xong 7 bước trưng bày! Chuyển sang tab 03 (Thử Setting) để tinh chỉnh thông số Setting.',
      tipEn: 'All 7 steps complete! Switch to tab 03 (Lab) to calibrate machine settings.'
    }
  ];

  // 5 Product Categories — Shared Rules + Product-Specific Notes + All 15 Real Store Photos
  var GOODS_CATEGORIES = [
    {
      id: 'plush',
      num: '01',
      cam: 'default',
      nameVi: 'Thú bông',
      nameEn: 'Plush Toys',
      eyebrowVi: 'NỀN TẢNG CHUẨN • SOP 7 BƯỚC',
      eyebrowEn: 'FOUNDATION STANDARD • 7-STEP SOP',
      titleVi: 'Thú bông (Plush) — Quy chuẩn gốc 7 bước',
      titleEn: 'Plush Toys — Full 7-Step Foundation SOP',
      descVi: 'Áp dụng trọn bộ SOP 7 bước: lót lớp nền mặt ngửa (BASE LAYER) sát lỗ, xoay mặt thú hướng về người chơi, chừa vùng trống + giữ 3 điểm A/B/C, vách chắn mica cao 1/2 thân thú và tạo độ dốc đầy về góc sau-phải.',
      descEn: 'Apply the full 7-step SOP: tightly packed face-up BASE LAYER beside the chute, perimeter faces turned toward players, toss gap + 3 anchor points A/B/C, 1/2-plush acrylic barrier, and abundant corner slope.',
      tipVi: 'Thiết lập gợi ý: Mút đen JS • Strong-V = 30.0 • Mid-V1 = 50.0 • Không chỉnh BM chạm lớp nền trang trí.',
      tipEn: 'Suggested setup: Black JS tip sleeves • Strong-V = 30.0 • Mid-V1 = 50.0 • Never let BM reach the decorative base layer.',
      photos: [
        {
          src: 'assets/demos/plush_kawaii.jpg',
          capVi: 'Thú bông kawaii — Lót nền BASE LAYER sát lỗ, mặt thú hướng ra kính trước & dốc cao về góc phải.',
          capEn: 'Kawaii plush — Base layer beside chute (do not claw), faces turned outward & sloped upward toward back-right.'
        },
        {
          src: 'assets/demos/plush_bears.jpg',
          capVi: 'Gấu bông Teddy — Lớp viền hướng mặt rõ nét, tạo khối đầy đặn và chiều sâu tự nhiên.',
          capEn: 'Teddy bears — Crisp outward-facing perimeter creating an abundant, deep display mound.'
        }
      ]
    },
    {
      id: 'snack',
      num: '02',
      cam: 'default',
      nameVi: 'Snack',
      nameEn: 'Snacks',
      eyebrowVi: 'QUY TẮC NỀN GIỐNG THÚ BÔNG • LƯU Ý RIÊNG',
      eyebrowEn: 'SAME BASE RULES AS PLUSH • SPECIAL RULE',
      titleVi: 'Snack — Có thể tung hết vào máy',
      titleEn: 'Snacks — Toss & Pile Freely into Cabinet',
      descVi: 'Quy tắc nền giống Thú bông. Lưu ý riêng: Có thể tung hết vào máy — đổ/tung rải tự nhiên thành núi đầy dốc về góc sau-phải thay vì phải xếp thẳng từng gói, tạo khe góc đa chiều giúp càng dễ bấu mép gói.',
      descEn: 'Same base fundamentals as Plush. Special note: You can toss bags freely into the cabinet — building an organic, abundant mound sloping toward the back-right corner so prongs easily catch pouch edges.',
      tipVi: 'Thiết lập gợi ý (theo anh Naoya): Dùng đầu mút trắng JS • Mid-V1 = 40.0 • Đa số máy snack cài Wholesaler mức 5.',
      tipEn: 'Suggested setup (Naoya note): White JS tip sleeves • Mid-V1 = 40.0 • Most snack machines use Wholesaler = 5.',
      photos: [
        {
          src: 'assets/demos/snack_calbee.jpg',
          capVi: 'Calbee Potato Chips — Tung rải đầy tự nhiên, dốc cao dần về góc sau-phải rất bắt mắt.',
          capEn: 'Calbee Potato Chips — Freely tossed mound rising generously toward the back-right corner.'
        },
        {
          src: 'assets/demos/snack_shrimp.jpg',
          capVi: 'Bánh phồng tôm gói bóng — Tung tơi tự nhiên tạo nhiều góc bám cho càng JS.',
          capEn: 'Foil shrimp crackers — Loose natural toss creating multiple grab angles for the claw.'
        },
        {
          src: 'assets/demos/snack_beef.jpg',
          capVi: 'Snack bò gói đỏ — Nền viền gọn bên dưới, tầng chơi phía trên tung đầy tạo núi.',
          capEn: 'Beef crunchie packs — Neat facing base below with an abundant freely-tossed upper mound.'
        },
        {
          src: 'assets/demos/snack_wise.jpg',
          capVi: 'Wise Cottage Fries — Tung đầy phủ kín khoang máy, độ dốc đẹp về góc sau.',
          capEn: 'Wise Cottage Fries — Generous tossed pile filling the showcase cleanly.'
        },
        {
          src: 'assets/demos/snack_cupnoodle.jpg',
          capVi: 'Mì ly Stir — Tầng chơi đổ nghiêng tự nhiên trên lớp ly nền xếp phẳng để càng dễ móc mép.',
          capEn: 'Cup noodles — Naturally tumbled upper play layer over flat stacked base cups.'
        }
      ]
    },
    {
      id: 'drink',
      num: '03',
      cam: 'drinkSide',
      nameVi: 'Nước & Lon',
      nameEn: 'Drinks & Tubes',
      eyebrowVi: 'QUY TẮC NỀN GIỐNG THÚ BÔNG • LƯU Ý RIÊNG',
      eyebrowEn: 'SAME BASE RULES AS PLUSH • SPECIAL RULE',
      titleVi: 'Nước & Lon trụ — Để nằm xuống & Chặn phía sau',
      titleEn: 'Drinks & Tubes — Lay Horizontal & Add Rear Stopper',
      descVi: 'Quy tắc nền giống Thú bông. Lưu ý riêng: Cần để nằm xuống (nắp chai/lon hướng về mặt kính) & bắt buộc chặn ở phía sau bằng hàng đứng hoặc tấm chặn để chai/lon không bị bay, lăn hay văng lung tung khi càng gắp hoặc ném ngược.',
      descEn: 'Same base fundamentals as Plush. Special note: Always lay bottles/tubes horizontally (caps facing front) AND install a rear stopper/blocking row behind them so heavy cylinders cannot roll or fly back.',
      tipVi: 'Kiểm tra kỹ độ chắc của hàng chặn sau — chai nước nặng nếu lăn ngược vào góc sâu sẽ khiến khách mất nhịp chơi.',
      tipEn: 'Verify the rear stopper holds firmly — heavy bottles rolling backward spoil playability and look messy.',
      photos: [
        {
          src: 'assets/demos/drink_tea.jpg',
          capVi: 'Trà Nhật đóng chai PET — Xếp nằm ngang nắp hướng ra trước, có lớp chặn kín phía sau.',
          capEn: 'Japanese tea PET bottles — Laid horizontally cap-forward with full rear blocking support.'
        },
        {
          src: 'assets/demos/drink_soda.jpg',
          capVi: 'Nước ngọt Sprite / A&W — Để nằm ngang toàn bộ tầng chơi, giữ ổn định không lăn văng.',
          capEn: 'Soda PET bottles — All playable bottles laid flat horizontally to prevent erratic rolling.'
        },
        {
          src: 'assets/demos/drink_tube.jpg',
          capVi: 'Lon snack trụ Mister Potato — Xếp nằm ngang phía trước & dựng hàng lon đứng chặn chắc ở phía sau.',
          capEn: 'Mister Potato tubes — Horizontal play rows in front backed by upright blocking tubes at the rear.'
        }
      ]
    },
    {
      id: 'box',
      num: '04',
      cam: 'goodsDetail',
      nameVi: 'Hộp',
      nameEn: 'Boxed Prizes',
      eyebrowVi: 'QUY TẮC NỀN GIỐNG THÚ BÔNG • LƯU Ý RIÊNG',
      eyebrowEn: 'SAME BASE RULES AS PLUSH • SPECIAL RULE',
      titleVi: 'Hộp (Box) — Make sure càng có thể bám được',
      titleEn: 'Boxed Prizes — Make Sure the Claw Can Grip Edges',
      descVi: 'Quy tắc nền giống Thú bông. Lưu ý riêng: Make sure càng có thể bám được — lớp nền và tường sau xếp phẳng ngay ngắn, nhưng tầng hộp chơi phía trên PHẢI đặt nghiêng/đan chéo chừa khe hở để 3 chấu càng JS có điểm bấu chắc vào cạnh hộp.',
      descEn: 'Same base fundamentals as Plush. Special note: Make sure the claw can physically grip — stack the base & back wall neat and flat, but angle/crisscross playable top boxes with deliberate gaps so all 3 JS prongs hook box edges cleanly.',
      tipVi: 'Hộp xếp quá phẳng & khít nhau sẽ làm càng trượt trơn! Luôn test hạ càng thực tế kiểm tra độ bám cạnh hộp.',
      tipEn: 'Boxes packed flat & flush cause immediate slipping! Always test-drop to confirm prongs hook box edges reliably.',
      photos: [
        {
          src: 'assets/demos/box_cookies.jpg',
          capVi: 'Hộp bánh quy Caramel — Nền & tường sau xếp phẳng đẹp, tầng trên đặt nghiêng tạo khe cho càng JS bám cạnh.',
          capEn: 'Cookie boxes — Neat facing wall behind, angled playable boxes in front leaving clean claw-grip gaps.'
        },
        {
          src: 'assets/demos/box_oreo.jpg',
          capVi: 'Hộp dài Oreo BTS — Xếp đan chéo nghiêng nhiều góc giúp 3 chấu càng JS bấu chắc thân hộp.',
          capEn: 'Long Oreo boxes — Crisscrossed angled stacking so 3 JS prongs hook box edges firmly.'
        }
      ]
    },
    {
      id: 'bigbag',
      num: '05',
      cam: 'goodsDetail',
      nameVi: 'Túi lớn',
      nameEn: 'Big Bags (Multi-Packs)',
      eyebrowVi: 'QUY TẮC NỀN GIỐNG THÚ BÔNG • LƯU Ý RIÊNG',
      eyebrowEn: 'SAME BASE RULES AS PLUSH • SPECIAL RULE',
      titleVi: 'Túi lớn (Big Bag) — Make sure có thể grab được cả túi',
      titleEn: 'Big Bags — Make Sure Claw Can Grab the Entire Bag',
      descVi: 'Quy tắc nền giống Thú bông. Lưu ý riêng: Make sure có thể grab được cả túi — kiểm tra độ mở càng JS và kích thước túi phồng vừa khớp để 3 chấu ôm trọn được toàn bộ gói lớn khi thả càng xuống.',
      descEn: 'Same base fundamentals as Plush. Special note: Make sure the claw can grab the ENTIRE bag — verify claw opening span, sleeve grip, and BM drop depth so all 3 prongs wrap cleanly around the full multi-pack.',
      tipVi: 'Mẹo Setting: Nếu túi lớn & nặng dễ tuột khi kéo về, cân nhắc tăng nhẹ BJ (Delay Loose) và dùng đầu mút trắng có độ bám tốt.',
      tipEn: 'Settings tip: If large heavy multi-packs slip during return, increase BJ (Delay Loose) slightly and check grip voltage.',
      photos: [
        {
          src: 'assets/demos/bigbag_shin_red.jpg',
          capVi: 'Mì Shin lốc 5 gói lớn — Nền xếp đều mặt trước, túi chơi đặt nghiêng vừa độ mở rộng của càng JS.',
          capEn: 'Red Shin 5-packs — Facing base stack with angled playable jumbo packs sized for full-claw wrap.'
        },
        {
          src: 'assets/demos/bigbag_shin_mix.jpg',
          capVi: 'Lốc 5 gói mix vị đỏ/cam/vàng — Xếp phồng thoáng giúp 3 chấu ôm gọn trọn cả túi.',
          capEn: 'Mixed flavor 5-packs — Airy angled arrangement allowing the claw to grab the whole pack.'
        },
        {
          src: 'assets/demos/bigbag_vs_snack.jpg',
          capVi: 'So sánh trực quan: Túi lớn lốc 5 xanh (trái, xếp gọn ôm càng) vs Snack nhỏ (phải, tung đầy tự nhiên).',
          capEn: 'Side-by-side contrast: Big Bag 5-packs (left, structured for full grab) vs. small Snacks (right, freely tossed).'
        }
      ]
    }
  ];

  function getGoodsById(id) {
    for (var i = 0; i < GOODS_CATEGORIES.length; i++) {
      if (GOODS_CATEGORIES[i].id === id) return GOODS_CATEGORIES[i];
    }
    return GOODS_CATEGORIES[0];
  }

  // Chapter 06: 5-Step Calibration Sequence + Do / Avoid
  var CALIB_STEPS = [
    { viT: 'General Settings & Wholesaler', enT: 'General Settings & Wholesaler',
      viD: 'Cài số xu/lượt theo lợi nhuận mục tiêu; bật Wholesaler (X xu → X+1 lượt). Máy snack thường đặt mức 5 (theo Naoya).',
      enD: 'Set tokens/play for margin target; enable Wholesaler (X → X+1 plays). Most snack machines use 5 (per Naoya).' },
    { viT: 'Tốc độ càng 2 giai đoạn (Down Speed)', enT: '2-Stage Claw Speed (Down Speed)',
      viD: 'Chỉnh tốc độ lên/xuống trong Motor Speed (D) ăn khớp nhịp lắc lui về & grab.',
      enD: 'Tune Motor Speed (D) up/down speed to match the 2-stage swing & grab rhythm.' },
    { viT: 'Chỉnh Advanced Settings theo đúng trình tự', enT: 'Tune Advanced Settings in Order',
      viD: 'Strong-V / Mid-V1 (luôn bám & nhấc được) → BK Down Time (swing vừa đủ) → BM Drop Depth (không chạm đáy) → BB/BC (độ ném).',
      enD: 'Strong-V / Mid-V1 (always grip & lift) → BK Down Time (controlled swing) → BM Drop Depth (above base) → BB/BC (toss).' },
    { viT: 'Chơi thử kiểm chứng (Test Play)', enT: 'Live Test Play (Beginner vs. Pro)',
      viD: 'Test thực tế cả góc nhìn người mới chơi lẫn người chơi lâu năm để đo tỷ lệ thắng.',
      enD: 'Play-test as both a beginner and an experienced player to benchmark real win rates.' },
    { viT: 'Tinh chỉnh hoàn thiện (Final Adjustments)', enT: 'Final Calibration',
      viD: 'Cân lại lực kẹp, độ sâu hoặc vùng trống gần lỗ để chốt độ khó cân bằng & mượt mà.',
      enD: 'Fine-tune grip, depth, or chute gap until achieving balanced, enjoyable gameplay.' }
  ];

  var DO_ITEMS = [
    { vi: 'Cài Strong-V & Mid-V1 đủ lực để càng LUÔN bám được và kéo thú lên — tạo cảm giác thật tay.',
      en: 'Keep Strong-V & Mid-V1 strong enough so the claw ALWAYS grips and lifts the prize.' },
    { vi: 'Chỉnh BK (Down Time) tạo độ lắc vừa phải, dễ kiểm soát để gameplay vui bằng kỹ năng.',
      en: 'Tune BK (Down Time) for controlled, enjoyable swing momentum players can master.' },
    { vi: 'Lắp vách chắn mica đúng 1/2 chiều cao con thú và luôn giữ thú ở 3 điểm A, B, C quanh lỗ.',
      en: 'Set the acrylic barrier to 1/2 plush height and always keep plush at points A, B, C.' },
    { vi: 'Nếu càng chưa chạm độ sâu mong muốn: tăng BK (Down Time) trước rồi mới chỉnh BM (Drop Depth).',
      en: 'If claw falls short of target depth: increase BK (Down Time) first, then adjust BM.' },
    { vi: 'Chơi thử kiểm chứng tỷ lệ thắng cho cả người mới chơi lẫn người chơi lâu năm trước khi mở máy.',
      en: 'Always test-play from both beginner and experienced perspectives before launching.' }
  ];

  var AVOID_ITEMS = [
    { vi: 'KHÔNG cài lực kẹp yếu khiến càng không bám/không kéo lên nổi → khách có cảm giác bị lừa ("scam") và mất hứng ngay.',
      en: 'NEVER weaken grip so much that prizes cannot lift → feels "scammy" and kills fun.' },
    { vi: 'KHÔNG chỉnh BM (Drop Depth) chạm xuống tận đáy tủ → lớp đáy chỉ là lớp trang trí giữ dáng máy.',
      en: 'NEVER drop BM down to the very bottom → the bottom layer is decorative base fill only.' },
    { vi: 'KHÔNG để BK quá lớn khiến càng lắc quá mạnh mất kiểm soát.',
      en: 'NEVER let BK swing wildly out of control — ruins skill precision.' },
    { vi: 'KHÔNG lắp vách chắn quá cao → khách nhìn thấy quá khó sẽ không còn động lực chơi.',
      en: 'NEVER raise the barrier too high → customers lose incentive to play.' },
    { vi: 'KHÔNG quên chỉnh Low Volt Method (Top → Low V) nếu muốn tắt cơ chế ném thú khi càng lên đỉnh.',
      en: 'NEVER forget Low Volt Method (Top → Low V) when disabling top-release tossing.' }
  ];

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  var TOTAL_CHAPTERS = 9; // 0..8

  var state = {
    chapter: 0,
    lang: 'vi',
    showAllParams: false,
    goodsChapterCat: 'plush',

    // Lightbox state
    lightbox: { open: false, photos: [], idx: 0 },

    // 3D Studio state (initialized lazily when entering Chapter 07 / idx 8)
    studioReady: false,
    studioMode: 'technique',
    glassVisible: true,
    userLabelsOn: false,
    techPlaying: true,
    techSpeed: 1.0,
    techVoltMode: 'noskill', // 'noskill' | 'skill'
    techStage: 1,

    sopGoodsType: 'plush',   // 'plush' | 'snack' | 'drink' | 'box' | 'bigbag'
    sopStep: 1,
    sopTourTimer: null,
    rubberSleeve: 'black',
    chuteGap: 0.42,
    barrierRatio: 0.50,

    labPreset: 'plush',
    labVoltMode: 'figure',
    labStrongV: 30,
    labMidV1: 50,
    labBK: 5,
    labBM: 68,
    labBC: 2.5,
    labTesting: false
  };

  var sceneApp = null;

  function t(key) {
    var entry = I18N[key];
    if (!entry) return key;
    if (state.lang === 'vi') return entry.vi;
    if (state.lang === 'en') return entry.en;
    return entry.bi || (entry.vi + ' / ' + entry.en);
  }

  function pair(vi, en) {
    if (state.lang === 'vi') return vi;
    if (state.lang === 'en') return en;
    return vi + ' / ' + en;
  }

  // --------------------------------------------------------------------------
  // DOM Cache
  // --------------------------------------------------------------------------
  var el = {
    hdrSectionName: document.getElementById('hdrSectionName'),
    hdrPageNum: document.getElementById('hdrPageNum'),
    btnGoCover: document.getElementById('btnGoCover'),
    btnGoContents: document.getElementById('btnGoContents'),
    langSwitch: document.getElementById('langSwitch'),

    btnStartTheory: document.getElementById('btnStartTheory'),
    btnJump3DCover: document.getElementById('btnJump3DCover'),
    btnEnterStudio: document.getElementById('btnEnterStudio'),

    btnToggleAllParams: document.getElementById('btnToggleAllParams'),
    theorySettingsBody: document.getElementById('theorySettingsBody'),
    theorySopList: document.getElementById('theorySopList'),
    theoryCalibList: document.getElementById('theoryCalibList'),
    theoryDoList: document.getElementById('theoryDoList'),
    theoryAvoidList: document.getElementById('theoryAvoidList'),

    // Chapter 05: 5 Goods Demos + Lightbox
    goodsCatList: document.getElementById('goodsCatList'),
    goodsRuleEyebrow: document.getElementById('goodsRuleEyebrow'),
    goodsRuleTitle: document.getElementById('goodsRuleTitle'),
    goodsRuleDesc: document.getElementById('goodsRuleDesc'),
    goodsRuleTip: document.getElementById('goodsRuleTip'),
    goodsPhotoCount: document.getElementById('goodsPhotoCount'),
    goodsPhotoGrid: document.getElementById('goodsPhotoGrid'),
    btnGoodsView3D: document.getElementById('btnGoodsView3D'),

    photoLightbox: document.getElementById('photoLightbox'),
    lbImage: document.getElementById('lbImage'),
    lbCaption: document.getElementById('lbCaption'),
    lbCounter: document.getElementById('lbCounter'),
    btnLbClose: document.getElementById('btnLbClose'),
    btnLbPrev: document.getElementById('btnLbPrev'),
    btnLbNext: document.getElementById('btnLbNext'),

    btnPrevChap: document.getElementById('btnPrevChap'),
    btnNextChap: document.getElementById('btnNextChap'),
    footDots: document.getElementById('footDots'),

    // Studio
    canvas: document.getElementById('three-canvas'),
    calloutLayer: document.getElementById('callout-layer'),
    hudStatusText: document.getElementById('hudStatusText'),
    hudResultBanner: document.getElementById('hudResultBanner'),
    btnToggleGlass: document.getElementById('btnToggleGlass'),
    btnToggleLabels: document.getElementById('btnToggleLabels'),

    // Mode 1
    t1VoltToggle: document.getElementById('t1VoltToggle'),
    t1ModeNote: document.getElementById('t1ModeNote'),
    btnSlowMo: document.getElementById('btnSlowMo'),
    btnTechReplay: document.getElementById('btnTechReplay'),
    btnTechPlayPause: document.getElementById('btnTechPlayPause'),
    techPlayLabel: document.getElementById('techPlayLabel'),
    techTimelineFill: document.getElementById('techTimelineFill'),
    techStageList: document.getElementById('techStageList'),
    stage1ShortLabel: document.getElementById('stage1ShortLabel'),
    stage2ShortLabel: document.getElementById('stage2ShortLabel'),
    stage3ShortLabel: document.getElementById('stage3ShortLabel'),

    // Mode 2 (5 Goods Display + 7-Step Plush SOP)
    sopGoodsBar: document.getElementById('sopGoodsBar'),
    sopPlushWrap: document.getElementById('sopPlushWrap'),
    sopOtherGoodsWrap: document.getElementById('sopOtherGoodsWrap'),
    sopPlushThumbs: document.getElementById('sopPlushThumbs'),
    sopGoodsTag: document.getElementById('sopGoodsTag'),
    sopGoodsTitle: document.getElementById('sopGoodsTitle'),
    sopGoodsDesc: document.getElementById('sopGoodsDesc'),
    sopGoodsTip: document.getElementById('sopGoodsTip'),
    sopGoodsThumbs: document.getElementById('sopGoodsThumbs'),
    btnGoodsPrev: document.getElementById('btnGoodsPrev'),
    btnGoodsNext: document.getElementById('btnGoodsNext'),
    sopStepGrid: document.getElementById('sopStepGrid'),
    btnSopTour: document.getElementById('btnSopTour'),
    sopStepBadge: document.getElementById('sopStepBadge'),
    sopCardTitle: document.getElementById('sopCardTitle'),
    sopCardDesc: document.getElementById('sopCardDesc'),
    sopCardTip: document.getElementById('sopCardTip'),
    ctxStep1Control: document.getElementById('ctxStep1Control'),
    ctxStep5Control: document.getElementById('ctxStep5Control'),
    ctxStep6Control: document.getElementById('ctxStep6Control'),
    sleeveToggle: document.getElementById('sleeveToggle'),
    sliderGap: document.getElementById('sliderGap'),
    gapValBadge: document.getElementById('gapValBadge'),
    sliderBarrier: document.getElementById('sliderBarrier'),
    barrierValBadge: document.getElementById('barrierValBadge'),
    btnSopPrev: document.getElementById('btnSopPrev'),
    btnSopNext: document.getElementById('btnSopNext'),

    // Mode 3
    btnLabReset: document.getElementById('btnLabReset'),
    labVoltToggle: document.getElementById('labVoltToggle'),
    sliderGrip: document.getElementById('sliderGrip'),
    valGrip: document.getElementById('valGrip'),
    sliderBK: document.getElementById('sliderBK'),
    valBK: document.getElementById('valBK'),
    sliderBM: document.getElementById('sliderBM'),
    valBM: document.getElementById('valBM'),
    sliderBC: document.getElementById('sliderBC'),
    valBBBC: document.getElementById('valBBBC'),
    labVerdict: document.getElementById('labVerdict')
  };

  // --------------------------------------------------------------------------
  // Build Footer Progress Dots
  // --------------------------------------------------------------------------
  function initFooterDots() {
    el.footDots.innerHTML = '';
    for (var i = 0; i < TOTAL_CHAPTERS; i++) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fdot';
      btn.setAttribute('data-goto', String(i));
      btn.setAttribute('aria-label', 'Chapter 0' + i);
      el.footDots.appendChild(btn);
    }
    el.footDots.addEventListener('click', function (e) {
      var b = e.target.closest('.fdot');
      if (b) goToChapter(parseInt(b.getAttribute('data-goto'), 10));
    });
  }

  // --------------------------------------------------------------------------
  // Render Theory Chapters (04, 05, 06)
  // --------------------------------------------------------------------------
  function renderTheoryTables() {
    // Chapter 04: Settings table (core 11 vs all 21)
    var rows = state.showAllParams ? ADV_PARAMS : ADV_PARAMS.filter(function (p) { return p.key; });
    el.theorySettingsBody.innerHTML = rows.map(function (p) {
      return (
        '<tr class="' + (p.key ? 'is-key' : '') + '">' +
          '<td>' + p.code + '</td>' +
          '<td>' + p.name + '</td>' +
          '<td class="col-def">' + p.def + '</td>' +
          '<td>' + pair(p.vi, p.en) + '</td>' +
        '</tr>'
      );
    }).join('');

    var tblHead = document.querySelector('#chap-4 .table-header-row .sub-rule-head');
    if (tblHead) tblHead.textContent = state.showAllParams ? t('c4TableHeadAll') : t('c4TableHead');
    el.btnToggleAllParams.textContent = state.showAllParams ? t('btnShowCore') : t('btnShowAll21');

    // Chapter 05: 7-Step SOP
    el.theorySopList.innerHTML = SOP_STEPS.map(function (s) {
      return (
        '<li class="sop-clean-item">' +
          '<span class="sop-clean-num">0' + s.step + '</span>' +
          '<div>' +
            '<div class="sop-clean-title">' + pair(s.titleVi, s.titleEn) + '</div>' +
            '<div class="sop-clean-desc">' + pair(s.descVi, s.descEn) + '</div>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    // Chapter 06: 5-Step Calibration + Do / Avoid
    el.theoryCalibList.innerHTML = CALIB_STEPS.map(function (c, idx) {
      return (
        '<li class="calib-clean-item">' +
          '<span class="calib-num">0' + (idx + 1) + '</span>' +
          '<div>' +
            '<div class="calib-title">' + pair(c.viT, c.enT) + '</div>' +
            '<div class="calib-desc">' + pair(c.viD, c.enD) + '</div>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    el.theoryDoList.innerHTML = DO_ITEMS.map(function (d) {
      return '<li>' + pair(d.vi, d.en) + '</li>';
    }).join('');

    el.theoryAvoidList.innerHTML = AVOID_ITEMS.map(function (a) {
      return '<li>' + pair(a.vi, a.en) + '</li>';
    }).join('');

    renderGoodsChapter();
  }

  // --------------------------------------------------------------------------
  // Chapter 05: 5 Goods Display Demos + Fullscreen Lightbox
  // --------------------------------------------------------------------------
  function renderGoodsChapter() {
    if (!el.goodsCatList) return;
    var activeCat = getGoodsById(state.goodsChapterCat);

    // 5-row vertical selector list
    el.goodsCatList.innerHTML = GOODS_CATEGORIES.map(function (c) {
      var isAct = c.id === activeCat.id;
      var cntLabel = pair(c.photos.length + ' ảnh', c.photos.length + ' photos');
      return (
        '<button class="goods-cat-btn' + (isAct ? ' active' : '') + '" data-gcat="' + c.id + '" type="button">' +
          '<span class="goods-cat-num">' + c.num + '</span>' +
          '<span class="goods-cat-name">' + pair(c.nameVi, c.nameEn) + '</span>' +
          '<span class="goods-cat-count">' + cntLabel + '</span>' +
        '</button>'
      );
    }).join('');

    // Focused Rule Card for active category
    el.goodsRuleEyebrow.textContent = pair(activeCat.eyebrowVi, activeCat.eyebrowEn);
    el.goodsRuleTitle.textContent = pair(activeCat.titleVi, activeCat.titleEn);
    el.goodsRuleDesc.textContent = pair(activeCat.descVi, activeCat.descEn);
    el.goodsRuleTip.textContent = pair(activeCat.tipVi, activeCat.tipEn);
    el.goodsPhotoCount.textContent = pair(activeCat.photos.length + ' ảnh thực tế', activeCat.photos.length + ' store photos');

    // Clean responsive photo grid
    el.goodsPhotoGrid.className = 'goods-photo-grid' + (activeCat.photos.length <= 2 ? ' cols-2' : '');
    el.goodsPhotoGrid.innerHTML = activeCat.photos.map(function (ph, idx) {
      var cap = pair(ph.capVi, ph.capEn);
      return (
        '<button class="goods-photo-card" data-pidx="' + idx + '" type="button">' +
          '<div class="goods-photo-thumb">' +
            '<img src="' + ph.src + '" alt="' + cap.replace(/"/g, '&quot;') + '" loading="lazy" />' +
            '<span class="goods-zoom-badge">' + pair('PHÓNG TO', 'ZOOM') + '</span>' +
          '</div>' +
          '<div class="goods-photo-cap">' + cap + '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderLightboxFrame() {
    var lb = state.lightbox;
    if (!lb.open || !lb.photos.length) return;
    var ph = lb.photos[lb.idx];
    el.lbImage.src = ph.src;
    el.lbImage.alt = pair(ph.capVi, ph.capEn);
    el.lbCaption.textContent = pair(ph.capVi, ph.capEn);
    el.lbCounter.textContent = (lb.idx + 1) + ' / ' + lb.photos.length;
    var multi = lb.photos.length > 1;
    el.btnLbPrev.classList.toggle('hidden', !multi);
    el.btnLbNext.classList.toggle('hidden', !multi);
  }

  function openLightbox(photos, idx) {
    if (!photos || !photos.length) return;
    state.lightbox.open = true;
    state.lightbox.photos = photos;
    state.lightbox.idx = Math.max(0, Math.min(photos.length - 1, idx || 0));
    renderLightboxFrame();
    el.photoLightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    state.lightbox.open = false;
    el.photoLightbox.classList.add('hidden');
  }

  function stepLightbox(delta) {
    var lb = state.lightbox;
    if (!lb.open || lb.photos.length <= 1) return;
    lb.idx = (lb.idx + delta + lb.photos.length) % lb.photos.length;
    renderLightboxFrame();
  }

  // --------------------------------------------------------------------------
  // Chapter Navigation
  // --------------------------------------------------------------------------
  function goToChapter(idx) {
    if (idx < 0) idx = 0;
    if (idx >= TOTAL_CHAPTERS) idx = TOTAL_CHAPTERS - 1;

    if (state.chapter === 8 && idx !== 8) {
      stopSopTour();
    }

    state.chapter = idx;
    document.body.classList.toggle('on-cover', idx === 0);

    var chapters = document.querySelectorAll('.chapter');
    for (var i = 0; i < chapters.length; i++) {
      var active = i === idx;
      chapters[i].classList.toggle('active', active);
      if (active) chapters[i].scrollTop = 0;
    }

    var dots = el.footDots.querySelectorAll('.fdot');
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.toggle('active', d === idx);
    }

    // Running Header (Cover = '', Contents = 'TOC', Real Chapters = 01..07!)
    var cname = CHAPTER_NAMES[idx] || CHAPTER_NAMES[0];
    el.hdrSectionName.textContent = pair(cname.vi, cname.en);
    if (idx === 0) el.hdrPageNum.textContent = '';
    else if (idx === 1) el.hdrPageNum.textContent = 'TOC';
    else el.hdrPageNum.textContent = '0' + (idx - 1);

    // Footer buttons
    el.btnPrevChap.disabled = (idx <= 0);
    el.btnPrevChap.textContent = idx === 8 ? t('footBackTheory') : t('footPrev');
    el.btnNextChap.disabled = (idx >= TOTAL_CHAPTERS - 1);
    el.btnNextChap.style.visibility = idx >= TOTAL_CHAPTERS - 1 ? 'hidden' : 'visible';

    // Initialize Three.js Studio cleanly when opening Chapter 07 (index 8)
    if (idx === 8) {
      ensureStudioInitialized();
    }
  }

  // --------------------------------------------------------------------------
  // Lazy 3D Studio Initialization & Controls (Calm, Contextual-Only!)
  // --------------------------------------------------------------------------
  function ensureStudioInitialized() {
    if (state.studioReady) {
      window.dispatchEvent(new Event('resize'));
      return;
    }
    state.studioReady = true;

    sceneApp = new window.CatcherScene(el.canvas, el.calloutLayer, {
      onTechTick: function (norm, stage) {
        el.techTimelineFill.style.width = (norm * 100).toFixed(1) + '%';
        if (stage !== state.techStage) {
          state.techStage = stage;
          updateTechStageUI();
          updateStudioCaptionAndPins();
        }
      }
    });

    // Apply initial calm studio defaults
    sceneApp.setMode(state.studioMode);
    sceneApp.setTechVoltMode(state.techVoltMode);
    sceneApp.setSopGoodsType(state.sopGoodsType);
    sceneApp.setGlassVisible(state.glassVisible);
    syncLabelsVisibility();
    updateTechModeUI();
    updateSopUI();
    updateLabUI();
    updateStudioCaptionAndPins();
  }

  function syncLabelsVisibility() {
    if (!sceneApp) return;
    // Show essential 3D pins automatically on non-plush goods displays & Plush SOP Steps 5/6!
    var autoEssential = (
      state.studioMode === 'sop' &&
      (state.sopGoodsType !== 'plush' || state.sopStep === 5 || state.sopStep === 6)
    );
    sceneApp.setLabelsVisible(state.userLabelsOn || autoEssential);
    el.btnToggleLabels.classList.toggle('active', state.userLabelsOn);
  }

  function setStudioMode(mode) {
    state.studioMode = mode;
    stopSopTour();
    el.hudResultBanner.classList.add('hidden');

    var tabs = document.querySelectorAll('.stab-btn');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-mode') === mode);
    }

    document.getElementById('pane-technique').classList.toggle('active', mode === 'technique');
    document.getElementById('pane-sop').classList.toggle('active', mode === 'sop');
    document.getElementById('pane-lab').classList.toggle('active', mode === 'lab');

    if (sceneApp) {
      sceneApp.setMode(mode);
      if (mode === 'technique') {
        sceneApp.setRubberSleeve('black');
        setCamActive('default');
        sceneApp.setCameraPreset('default', false);
      } else if (mode === 'sop') {
        sceneApp.setSopGoodsType(state.sopGoodsType);
        if (state.sopGoodsType === 'plush') {
          sceneApp.setRubberSleeve(state.rubberSleeve);
          var st = SOP_STEPS[state.sopStep - 1];
          setCamActive(st.cam);
          sceneApp.setCameraPreset(st.cam, false);
          sceneApp.setSopStep(state.sopStep);
        } else {
          var gc = getGoodsById(state.sopGoodsType);
          setCamActive(gc.cam);
          sceneApp.setCameraPreset(gc.cam, false);
        }
      } else if (mode === 'lab') {
        setCamActive('default');
        sceneApp.setCameraPreset('default', false);
        pushLabParams();
      }
    }

    updateSopUI();
    syncLabelsVisibility();
    updateStudioCaptionAndPins();
  }

  function setCamActive(camName) {
    var btns = document.querySelectorAll('.scam-btn[data-cam]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-cam') === camName);
    }
  }

  function updateTechModeUI() {
    var btns = el.t1VoltToggle.querySelectorAll('.seg-opt');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-demo') === state.techVoltMode);
    }
    var isSkill = (state.techVoltMode === 'skill');
    el.t1ModeNote.textContent = isSkill ? t('t1NoteSkill') : t('t1NoteNoSkill');
    el.stage1ShortLabel.textContent = isSkill ? t('sl1Skill') : t('sl1NoSkill');
    el.stage2ShortLabel.textContent = isSkill ? t('sl2Skill') : t('sl2NoSkill');
    el.stage3ShortLabel.textContent = isSkill ? t('sl3Skill') : t('sl3NoSkill');
    el.techPlayLabel.textContent = state.techPlaying ? t('btnPause') : t('btnPlay');
    el.btnSlowMo.classList.toggle('active', state.techSpeed < 1.0);
  }

  function updateTechStageUI() {
    var lines = el.techStageList.querySelectorAll('.stage-line');
    for (var i = 0; i < lines.length; i++) {
      lines[i].classList.toggle('active', parseInt(lines[i].getAttribute('data-stage'), 10) === state.techStage);
    }
  }

  // Tab 2: 5-Goods Display Selector + Contextual Plush SOP Controls!
  function renderStudioThumbs(containerEl, cat) {
    if (!containerEl || !cat) return;
    containerEl.className = 'studio-thumb-strip' + (cat.photos.length <= 2 ? ' cols-2' : '');
    containerEl.innerHTML = cat.photos.map(function (ph, idx) {
      var cap = pair(ph.capVi, ph.capEn);
      return (
        '<button class="studio-thumb" data-gcat="' + cat.id + '" data-pidx="' + idx + '" type="button" title="' + cap.replace(/"/g, '&quot;') + '">' +
          '<img src="' + ph.src + '" alt="' + cap.replace(/"/g, '&quot;') + '" loading="lazy" />' +
        '</button>'
      );
    }).join('');
  }

  function updateSopUI() {
    // Sync 5-pill goods bar
    if (el.sopGoodsBar) {
      var gpills = el.sopGoodsBar.querySelectorAll('.gpill');
      for (var p = 0; p < gpills.length; p++) {
        gpills[p].classList.toggle('active', gpills[p].getAttribute('data-goods') === state.sopGoodsType);
      }
    }

    var isPlush = (state.sopGoodsType === 'plush');
    if (el.sopPlushWrap) el.sopPlushWrap.classList.toggle('hidden', !isPlush);
    if (el.sopOtherGoodsWrap) el.sopOtherGoodsWrap.classList.toggle('hidden', isPlush);

    if (isPlush) {
      var st = SOP_STEPS[state.sopStep - 1];
      el.sopStepBadge.textContent = pair('BƯỚC ' + st.step + ' / 7', 'STEP ' + st.step + ' / 7');
      el.sopCardTitle.textContent = pair(st.titleVi, st.titleEn);
      el.sopCardDesc.textContent = pair(st.descVi, st.descEn);
      el.sopCardTip.textContent = pair(st.tipVi, st.tipEn);

      var dots = el.sopStepGrid.querySelectorAll('.sdot');
      for (var i = 0; i < dots.length; i++) {
        var n = parseInt(dots[i].getAttribute('data-step'), 10);
        dots[i].classList.toggle('active', n === state.sopStep);
        dots[i].classList.toggle('done', n < state.sopStep);
      }

      // Show ONLY the single control relevant to the active step (anti-clutter!)
      el.ctxStep1Control.classList.toggle('hidden', state.sopStep !== 1);
      el.ctxStep5Control.classList.toggle('hidden', state.sopStep !== 5);
      el.ctxStep6Control.classList.toggle('hidden', state.sopStep !== 6);

      el.btnSopPrev.disabled = (state.sopStep <= 1);
      el.btnSopNext.textContent = state.sopStep >= 7
        ? pair('Sang Thử Setting →', 'Go to Lab →')
        : t('btnNext');

      // Update slider readouts
      var g = state.chuteGap;
      el.gapValBadge.textContent = g < 0.25
        ? pair('Nhỏ (Dễ)', 'Small (Easy)')
        : (g <= 0.65 ? pair('Cân bằng ★', 'Balanced ★') : pair('Lớn (Khó)', 'Large (Hard)'));

      var r = state.barrierRatio;
      el.barrierValBadge.textContent = r > 0.68
        ? r.toFixed(2) + '× ' + pair('Quá cao', 'Too High')
        : (r >= 0.44 && r <= 0.57 ? r.toFixed(2) + '× (1/2 ★)' : r.toFixed(2) + '×');

      renderStudioThumbs(el.sopPlushThumbs, getGoodsById('plush'));
    } else {
      var cat = getGoodsById(state.sopGoodsType);
      el.sopGoodsTag.textContent = pair(cat.num + ' · ' + cat.eyebrowVi, cat.num + ' · ' + cat.eyebrowEn);
      el.sopGoodsTitle.textContent = pair(cat.titleVi, cat.titleEn);
      el.sopGoodsDesc.textContent = pair(cat.descVi, cat.descEn);
      el.sopGoodsTip.textContent = pair(cat.tipVi, cat.tipEn);
      renderStudioThumbs(el.sopGoodsThumbs, cat);
    }
  }

  function setSopGoodsType(goodsId) {
    stopSopTour();
    state.sopGoodsType = goodsId || 'plush';
    updateSopUI();
    if (sceneApp) {
      sceneApp.setSopGoodsType(state.sopGoodsType);
      if (state.sopGoodsType === 'plush') {
        sceneApp.setRubberSleeve(state.rubberSleeve);
        var st = SOP_STEPS[state.sopStep - 1];
        sceneApp.setSopStep(state.sopStep);
        setCamActive(st.cam);
        sceneApp.setCameraPreset(st.cam, false);
      } else {
        var cat = getGoodsById(state.sopGoodsType);
        setCamActive(cat.cam);
        sceneApp.setCameraPreset(cat.cam, false);
      }
    }
    syncLabelsVisibility();
    updateStudioCaptionAndPins();
  }

  function goToSopStep(stepNum) {
    if (stepNum > 7) {
      setStudioMode('lab');
      return;
    }
    state.sopStep = Math.max(1, Math.min(7, stepNum));
    updateSopUI();
    if (sceneApp) {
      sceneApp.setSopStep(state.sopStep);
      var cam = SOP_STEPS[state.sopStep - 1].cam;
      setCamActive(cam);
      sceneApp.setCameraPreset(cam, false);
    }
    syncLabelsVisibility();
    updateStudioCaptionAndPins();
  }

  function stopSopTour() {
    if (state.sopTourTimer) {
      clearInterval(state.sopTourTimer);
      state.sopTourTimer = null;
      el.btnSopTour.textContent = t('btnAutoTour');
    }
  }

  // Tab 3: Lab Controls & Single Calm Verdict
  function pushLabParams() {
    if (!sceneApp) return;
    sceneApp.setLabParams({
      preset: state.labPreset,
      voltMode: state.labVoltMode,
      strongV: state.labStrongV,
      midV1: state.labMidV1,
      bk: state.labBK,
      bm: state.labBM,
      bc: state.labBC
    });
  }

  function updateLabUI() {
    var vBtns = el.labVoltToggle.querySelectorAll('.mini-pill');
    for (var j = 0; j < vBtns.length; j++) {
      vBtns[j].classList.toggle('active', vBtns[j].getAttribute('data-volt') === state.labVoltMode);
    }

    el.sliderGrip.value = String(state.labStrongV);
    el.valGrip.textContent = state.labStrongV + 'V / ' + state.labMidV1 + 'V';
    el.sliderBK.value = String(state.labBK);
    el.valBK.textContent = state.labBK + ' / 10';
    el.sliderBM.value = String(state.labBM);
    el.valBM.textContent = state.labBM + '%';
    el.sliderBC.value = String(state.labBC);
    el.valBBBC.textContent = state.labVoltMode === 'doll'
      ? 'Top → Low V'
      : ('BC ' + state.labBC.toFixed(1));

    // Calm 1-line diagnosis verdict
    el.labVerdict.className = 'lab-verdict-clean';
    if (state.labStrongV < 22) {
      el.labVerdict.classList.add('danger');
      el.labVerdict.textContent = pair(
        'Cảnh báo: Lực kẹp quá yếu — càng không nhấc nổi, khách có cảm giác bị lừa (scam).',
        'Warning: Grip too weak — claw fails to lift, creating a frustrating "scam" feel.'
      );
    } else if (state.labBM >= 80) {
      el.labVerdict.classList.add('danger');
      el.labVerdict.textContent = pair(
        'Cảnh báo: BM Drop Depth quá sâu — càng chạm vào lớp đáy trang trí!',
        'Warning: BM Drop Depth too deep — claw hits the bottom decorative layer!'
      );
    } else if (state.labBK >= 8) {
      el.labVerdict.classList.add('warn');
      el.labVerdict.textContent = pair(
        'Lưu ý: BK Down Time cao — càng lắc mạnh dễ mất kiểm soát.',
        'Caution: BK Down Time high — excessive swing reduces player control.'
      );
    } else if (state.labBM <= 45) {
      el.labVerdict.classList.add('warn');
      el.labVerdict.textContent = pair(
        'Lưu ý: BM quá nông — càng khó chạm tới thú (tăng BK trước rồi chỉnh BM).',
        'Note: BM too shallow — claw barely reaches prize (increase BK first, then BM).'
      );
    } else if (state.labVoltMode === 'figure' && state.labBC >= 4.0) {
      el.labVerdict.classList.add('warn');
      el.labVerdict.textContent = pair(
        'Lưu ý: BC quá mạnh — máy ném thú bay quá sâu ngược vào góc trong máy.',
        'Caution: BC too high — flings prizes far backward away from the chute.'
      );
    } else {
      el.labVerdict.textContent = state.labVoltMode === 'doll'
        ? pair('Chế độ Doll/BigDoll (Top → Low V): Không ném ngược, kéo thẳng thú về lỗ.', 'Doll/BigDoll Mode (Top → Low V): No backward toss, carries straight to chute.')
        : pair('Cấu hình cân bằng: Càng nhấc chắc & ném ngược vừa phải về phía đối diện lỗ.', 'Balanced Setup: Firm lift & moderate backward toss away from the chute.');
    }
  }

  function showOutcomeToast(outcome) {
    var msg = '';
    var cls = 'win';
    if (outcome === 'toss_back_ok') {
      msg = pair('✓ Chuẩn Figure: Càng nhấc chắc lên đỉnh rồi ném ngược về phía đối diện lỗ rơi (vào trong máy)!', '✓ Standard Figure: Lifts firmly to top then tosses backward away from the chute!');
    } else if (outcome === 'toss_back_strong') {
      cls = 'warn';
      msg = pair('⚠ BC quá mạnh: Thú bị hất văng quá sâu về phía ngược lỗ (rất khó chơi).', '⚠ BC too strong: Prize flung far backward into the cabinet.');
    } else if (outcome === 'toss_none') {
      msg = pair('• Thả thẳng (BC ≈ 0): Càng mở nhẹ tại đỉnh, không ném ngược vào trong.', '• Straight drop (BC ≈ 0): Releases gently without backward throw.');
    } else if (outcome === 'toss_base_warn') {
      cls = 'warn';
      msg = pair('⚠ Càng nhấc & ném ngược được NHƯNG BM quá sâu — đã chạm lớp đáy trang trí!', '⚠ Lifted & tossed backward, BUT BM is too deep — hit decorative base!');
    } else if (outcome === 'win_carry') {
      msg = pair('✓ Doll/BigDoll (Top → Low V): Không ném ngược — giữ ổn định & kéo thẳng về lỗ!', '✓ Doll/BigDoll (Top → Low V): No backward toss — steady carry into chute!');
    } else if (outcome === 'win_base_warn') {
      cls = 'warn';
      msg = pair('⚠ Kéo về lỗ được nhưng BM quá sâu — chạm lớp đáy trang trí!', '⚠ Carried to chute, but BM is too deep — hit decorative base!');
    } else if (outcome === 'scam') {
      cls = 'fail';
      msg = pair('✗ Tuột hàng (Scam feel): Tăng Strong-V / Mid-V1 để càng nhấc được!', '✗ Slipped (Scam feel): Increase Strong-V / Mid-V1!');
    } else if (outcome === 'wild') {
      cls = 'warn';
      msg = pair('✗ Lắc mất kiểm soát: Giảm BK Down Time về mức 4–6.', '✗ Wild swing miss: Lower BK Down Time to 4–6.');
    } else {
      cls = 'warn';
      msg = pair('✗ Càng chưa tới thú: Tăng BK trước rồi tăng BM Drop Depth.', '✗ Too shallow: Increase BK first, then BM Drop Depth.');
    }
    el.hudResultBanner.className = 'studio-toast ' + cls;
    el.hudResultBanner.textContent = msg;
    el.hudResultBanner.classList.remove('hidden');
  }

  function updateStudioCaptionAndPins() {
    if (!sceneApp) return;
    var pins = [];

    if (state.studioMode === 'technique') {
      var isSkill = (state.techVoltMode === 'skill');
      var capMap = isSkill
        ? {
            1: pair('Demo Có kỹ năng (1/3): Lắc càng đu về phía lỗ rơi', 'Skill Demo (1/3): Swing back toward chute on descent'),
            2: pair('Demo Có kỹ năng (2/3): Tiến tới & Bấu (Hook/Grab) vào thú', 'Skill Demo (2/3): Advance forward & Hook-Grab plush'),
            3: pair('Demo Có kỹ năng (3/3): Kéo được plush về phía lỗ rơi!', 'Skill Demo (3/3): Pulls plush smoothly into the chute!')
          }
        : {
            1: pair('Demo Không lắc càng (1/3): Thả càng thẳng xuống', 'No-Swing Demo (1/3): Straight vertical drop'),
            2: pair('Demo Không lắc càng (2/3): Kẹp thẳng & nhấc lên đỉnh', 'No-Swing Demo (2/3): Straight grab & lift to peak'),
            3: pair('Demo Không lắc càng (3/3): Luôn bị ném ngược lại so với lỗ!', 'No-Swing Demo (3/3): Always tossed away from the chute!')
          };
      el.hudStatusText.textContent = capMap[state.techStage] || capMap[1];

      if (isSkill) {
        pins.push({ id: 'p1', anchor: 'stage1', style: '', dimmed: state.techStage !== 1, text: pair('① Lắc về lỗ', '① Swing-Back') });
        pins.push({ id: 'p2', anchor: 'stage2', style: '', dimmed: state.techStage !== 2, text: pair('② Bấu (Grab)', '② Hook-Grab') });
        pins.push({ id: 'p3', anchor: 'stage3', style: 'pin-emerald', dimmed: state.techStage !== 3, text: pair('③ Kéo về lỗ!', '③ Pull to Chute!') });
      } else {
        pins.push({ id: 'p3', anchor: 'stage3', style: 'pin-red', dimmed: false, text: pair('Không lắc → Ném ngược lỗ', 'No Swing → Tossed Away') });
      }
    } else if (state.studioMode === 'sop') {
      if (state.sopGoodsType === 'plush') {
        var st = SOP_STEPS[state.sopStep - 1];
        el.hudStatusText.textContent = pair('SOP Thú bông — Bước ' + st.step + '/7: ' + st.titleVi, 'Plush SOP — Step ' + st.step + '/7: ' + st.titleEn);

        if (state.sopStep === 5) {
          pins.push({ id: 'pa', anchor: 'pointA', style: 'pin-abc', text: 'A' });
          pins.push({ id: 'pb', anchor: 'pointB', style: 'pin-abc', text: 'B' });
          pins.push({ id: 'pc', anchor: 'pointC', style: 'pin-abc', text: 'C' });
          pins.push({ id: 'pgap', anchor: 'tossGap', style: 'pin-emerald', text: pair('Vùng trống gần lỗ', 'Toss Gap') });
        } else if (state.sopStep === 6) {
          var r = state.barrierRatio;
          pins.push({
            id: 'pbar', anchor: 'barrierTop',
            style: r > 0.68 ? 'pin-red' : 'pin-emerald',
            text: r > 0.68
              ? pair('Quá cao (' + r.toFixed(2) + '×)', 'Too High (' + r.toFixed(2) + '×)')
              : pair('Vách mica: ' + r.toFixed(2) + '× thú', 'Barrier: ' + r.toFixed(2) + '× plush')
          });
        }
      } else if (state.sopGoodsType === 'snack') {
        el.hudStatusText.textContent = pair('Trưng bày Snack: Tung đầy tự nhiên vào máy (Mút trắng • Mid-V1 40)', 'Snack Display: Toss & pile freely (White Sleeves • Mid-V1 40)');
        pins.push({
          id: 'psnack', anchor: 'snackMound', style: 'pin-emerald',
          text: pair('Tung đầy tự nhiên vào máy • Mút trắng', 'Toss Freely into Mound • White Tips')
        });
      } else if (state.sopGoodsType === 'drink') {
        el.hudStatusText.textContent = pair('Trưng bày Nước & Lon: Để nằm ngang & bắt buộc chặn phía sau', 'Drinks & Tubes: Lay flat horizontally + Rear Stopper required');
        pins.push({
          id: 'pdrink1', anchor: 'drinkFlat', style: 'pin-emerald',
          text: pair('Đặt chai/lon nằm ngang', 'Lay Bottles/Tubes Flat')
        });
        pins.push({
          id: 'pdrink2', anchor: 'drinkStop', style: 'pin-red',
          text: pair('Chặn phía sau — Tránh bay/lăn', 'Rear Stopper — Prevent Rolling/Flying')
        });
      } else if (state.sopGoodsType === 'box') {
        el.hudStatusText.textContent = pair('Trưng bày Hộp: Xếp nghiêng chừa khe để 3 chấu càng bám chắc', 'Boxed Prizes: Angle top layer so all 3 prongs grip box edges');
        pins.push({
          id: 'pbox', anchor: 'boxGrip', style: 'pin-emerald',
          text: pair('3 chấu bám chắc cạnh/mép hộp', '3 Prongs Hook Box Edges Firmly')
        });
      } else if (state.sopGoodsType === 'bigbag') {
        el.hudStatusText.textContent = pair('Trưng bày Túi lớn: Kiểm tra độ mở càng ôm trọn cả túi lớn', 'Big Bags: Ensure wide claw span grabs the entire multi-pack');
        pins.push({
          id: 'pbag', anchor: 'bigBagWrap', style: 'pin-emerald',
          text: pair('Mở càng rộng — Grab trọn cả túi lớn', 'Wide Claw Span — Grab Entire Bag')
        });
      }
    } else if (state.studioMode === 'lab') {
      el.hudStatusText.textContent = pair(
        'Thử Setting • B1: ' + (state.labVoltMode === 'figure' ? 'Figure (Ném ngược lỗ)' : 'Doll/BigDoll (Kéo về lỗ)'),
        'Settings Lab • B1: ' + (state.labVoltMode === 'figure' ? 'Figure (Toss Away)' : 'Doll/BigDoll (Carry)')
      );
      pins.push({
        id: 'pbm', anchor: 'depthLaser',
        style: state.labBM >= 80 ? 'pin-red' : '',
        text: state.labBM >= 80 ? pair('⚠ Chạm đáy!', '⚠ Hits Base!') : ('BM ' + state.labBM + '%')
      });
    }

    sceneApp.setCalloutDefs(pins);
  }

  // --------------------------------------------------------------------------
  // Language Refresh
  // --------------------------------------------------------------------------
  function applyI18n() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (I18N[k]) nodes[i].textContent = t(k);
    }

    renderTheoryTables();
    if (state.lightbox.open) renderLightboxFrame();
    el.hdrSectionName.textContent = pair(CHAPTER_NAMES[state.chapter].vi, CHAPTER_NAMES[state.chapter].en);
    el.btnPrevChap.textContent = state.chapter === 8 ? t('footBackTheory') : t('footPrev');

    // Studio dynamic labels
    el.btnToggleGlass.textContent = state.glassVisible ? t('toggleGlassHide') : t('toggleGlassShow');
    el.btnSopTour.textContent = state.sopTourTimer ? t('btnStopTour') : t('btnAutoTour');
    updateTechModeUI();
    updateSopUI();
    updateLabUI();
    updateStudioCaptionAndPins();
  }

  // --------------------------------------------------------------------------
  // Event Binding
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Top Header
    el.btnGoCover.addEventListener('click', function () { goToChapter(0); });
    el.btnGoContents.addEventListener('click', function () { goToChapter(1); });

    el.langSwitch.addEventListener('click', function (e) {
      var b = e.target.closest('.lang-opt');
      if (!b) return;
      state.lang = b.getAttribute('data-lang');
      var opts = el.langSwitch.querySelectorAll('.lang-opt');
      for (var i = 0; i < opts.length; i++) opts[i].classList.toggle('active', opts[i] === b);
      applyI18n();
    });

    // Cover & TOC & Transitions
    el.btnStartTheory.addEventListener('click', function () { goToChapter(1); });
    el.btnJump3DCover.addEventListener('click', function () { goToChapter(8); });
    el.btnEnterStudio.addEventListener('click', function () { goToChapter(8); });

    // Chapter 05: 5 Goods Category Selector + Photo Grid -> Lightbox + Jump to 3D
    if (el.goodsCatList) {
      el.goodsCatList.addEventListener('click', function (e) {
        var b = e.target.closest('.goods-cat-btn');
        if (!b) return;
        state.goodsChapterCat = b.getAttribute('data-gcat');
        renderGoodsChapter();
      });
    }

    if (el.goodsPhotoGrid) {
      el.goodsPhotoGrid.addEventListener('click', function (e) {
        var card = e.target.closest('.goods-photo-card');
        if (!card) return;
        var cat = getGoodsById(state.goodsChapterCat);
        openLightbox(cat.photos, parseInt(card.getAttribute('data-pidx'), 10));
      });
    }

    if (el.btnGoodsView3D) {
      el.btnGoodsView3D.addEventListener('click', function () {
        state.sopGoodsType = state.goodsChapterCat;
        goToChapter(8);
        setStudioMode('sop');
      });
    }

    // Fullscreen Lightbox Controls
    if (el.btnLbClose) el.btnLbClose.addEventListener('click', closeLightbox);
    if (el.btnLbPrev) el.btnLbPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (el.btnLbNext) el.btnLbNext.addEventListener('click', function () { stepLightbox(1); });
    if (el.photoLightbox) {
      el.photoLightbox.addEventListener('click', function (e) {
        if (e.target === el.photoLightbox) closeLightbox();
      });
    }

    document.querySelectorAll('.toc-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        goToChapter(parseInt(btn.getAttribute('data-goto'), 10));
      });
    });

    el.btnToggleAllParams.addEventListener('click', function () {
      state.showAllParams = !state.showAllParams;
      renderTheoryTables();
    });

    // Footer Prev / Next + Keyboard arrows (Lightbox intercepts arrows & Escape cleanly!)
    el.btnPrevChap.addEventListener('click', function () { goToChapter(state.chapter - 1); });
    el.btnNextChap.addEventListener('click', function () { goToChapter(state.chapter + 1); });

    window.addEventListener('keydown', function (e) {
      if (state.lightbox.open) {
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'ArrowRight') { stepLightbox(1); return; }
        if (e.key === 'ArrowLeft') { stepLightbox(-1); return; }
        return;
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') goToChapter(state.chapter + 1);
      else if (e.key === 'ArrowLeft') goToChapter(state.chapter - 1);
    });

    // Studio Mode Tabs
    document.querySelectorAll('.stab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setStudioMode(btn.getAttribute('data-mode'));
      });
    });

    // Camera Strip
    document.querySelectorAll('.scam-btn[data-cam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cam = btn.getAttribute('data-cam');
        setCamActive(cam);
        if (sceneApp) sceneApp.setCameraPreset(cam, false);
      });
    });

    el.btnToggleGlass.addEventListener('click', function () {
      state.glassVisible = !state.glassVisible;
      if (sceneApp) sceneApp.setGlassVisible(state.glassVisible);
      el.btnToggleGlass.classList.toggle('active', !state.glassVisible);
      el.btnToggleGlass.textContent = state.glassVisible ? t('toggleGlassHide') : t('toggleGlassShow');
    });

    el.btnToggleLabels.addEventListener('click', function () {
      state.userLabelsOn = !state.userLabelsOn;
      syncLabelsVisibility();
    });

    // Mode 1: 2-Demo Comparison (No Swing vs With Swing & Hook)
    el.t1VoltToggle.addEventListener('click', function (e) {
      var b = e.target.closest('.seg-opt');
      if (!b) return;
      state.techVoltMode = b.getAttribute('data-demo');
      state.techStage = 1;
      state.techPlaying = true;
      if (sceneApp) sceneApp.setTechVoltMode(state.techVoltMode);
      updateTechModeUI();
      updateTechStageUI();
      updateStudioCaptionAndPins();
    });

    el.btnSlowMo.addEventListener('click', function () {
      state.techSpeed = state.techSpeed < 1.0 ? 1.0 : 0.5;
      if (sceneApp) sceneApp.setTechSpeed(state.techSpeed);
      updateTechModeUI();
    });

    el.btnTechReplay.addEventListener('click', function () {
      state.techPlaying = true;
      if (sceneApp) sceneApp.replayTech();
      updateTechModeUI();
    });

    el.btnTechPlayPause.addEventListener('click', function () {
      state.techPlaying = !state.techPlaying;
      if (sceneApp) sceneApp.setTechPlaying(state.techPlaying);
      updateTechModeUI();
    });

    el.techStageList.addEventListener('click', function (e) {
      var b = e.target.closest('.stage-line');
      if (!b) return;
      var st = parseInt(b.getAttribute('data-stage'), 10);
      state.techStage = st;
      state.techPlaying = true;
      if (sceneApp) sceneApp.jumpTechStage(st);
      updateTechStageUI();
      updateTechModeUI();
      updateStudioCaptionAndPins();
    });

    // Mode 2: 5-Goods Pill Bar + Clickable Store Thumbnails + Prev/Next Type + SOP 7 Steps
    if (el.sopGoodsBar) {
      el.sopGoodsBar.addEventListener('click', function (e) {
        var b = e.target.closest('.gpill');
        if (!b) return;
        setSopGoodsType(b.getAttribute('data-goods'));
      });
    }

    function onStudioThumbClick(e) {
      var btn = e.target.closest('.studio-thumb');
      if (!btn) return;
      var cat = getGoodsById(btn.getAttribute('data-gcat'));
      openLightbox(cat.photos, parseInt(btn.getAttribute('data-pidx'), 10));
    }
    if (el.sopPlushThumbs) el.sopPlushThumbs.addEventListener('click', onStudioThumbClick);
    if (el.sopGoodsThumbs) el.sopGoodsThumbs.addEventListener('click', onStudioThumbClick);

    function stepGoodsCategory(delta) {
      var idx = 0;
      for (var i = 0; i < GOODS_CATEGORIES.length; i++) {
        if (GOODS_CATEGORIES[i].id === state.sopGoodsType) { idx = i; break; }
      }
      var nextIdx = (idx + delta + GOODS_CATEGORIES.length) % GOODS_CATEGORIES.length;
      setSopGoodsType(GOODS_CATEGORIES[nextIdx].id);
    }
    if (el.btnGoodsPrev) el.btnGoodsPrev.addEventListener('click', function () { stepGoodsCategory(-1); });
    if (el.btnGoodsNext) el.btnGoodsNext.addEventListener('click', function () { stepGoodsCategory(1); });

    el.sopStepGrid.addEventListener('click', function (e) {
      var b = e.target.closest('.sdot');
      if (!b) return;
      stopSopTour();
      goToSopStep(parseInt(b.getAttribute('data-step'), 10));
    });

    el.btnSopPrev.addEventListener('click', function () { stopSopTour(); goToSopStep(state.sopStep - 1); });
    el.btnSopNext.addEventListener('click', function () { stopSopTour(); goToSopStep(state.sopStep + 1); });

    el.btnSopTour.addEventListener('click', function () {
      if (state.sopTourTimer) {
        stopSopTour();
        return;
      }
      goToSopStep(1);
      el.btnSopTour.textContent = t('btnStopTour');
      state.sopTourTimer = setInterval(function () {
        if (state.sopStep >= 7) {
          stopSopTour();
        } else {
          goToSopStep(state.sopStep + 1);
        }
      }, 3400);
    });

    el.sleeveToggle.addEventListener('click', function (e) {
      var b = e.target.closest('.seg-opt');
      if (!b) return;
      state.rubberSleeve = b.getAttribute('data-sleeve');
      var opts = el.sleeveToggle.querySelectorAll('.seg-opt');
      for (var i = 0; i < opts.length; i++) opts[i].classList.toggle('active', opts[i] === b);
      if (sceneApp) sceneApp.setRubberSleeve(state.rubberSleeve);
    });

    el.sliderGap.addEventListener('input', function () {
      state.chuteGap = parseInt(el.sliderGap.value, 10) / 100;
      if (sceneApp) sceneApp.setChuteGap(state.chuteGap);
      updateSopUI();
    });

    el.sliderBarrier.addEventListener('input', function () {
      state.barrierRatio = parseInt(el.sliderBarrier.value, 10) / 100;
      if (sceneApp) sceneApp.setBarrierRatio(state.barrierRatio);
      updateSopUI();
      updateStudioCaptionAndPins();
    });

    // Mode 3: Lab
    el.btnLabReset.addEventListener('click', function () {
      state.labStrongV = 30;
      state.labMidV1 = 50;
      state.labBK = 5;
      state.labBM = 68;
      state.labBC = 2.5;
      state.labVoltMode = 'figure';
      el.hudResultBanner.classList.add('hidden');
      pushLabParams();
      updateLabUI();
      updateStudioCaptionAndPins();
    });

    el.labVoltToggle.addEventListener('click', function (e) {
      var b = e.target.closest('.mini-pill');
      if (!b) return;
      state.labVoltMode = b.getAttribute('data-volt');
      pushLabParams();
      updateLabUI();
      updateStudioCaptionAndPins();
    });

    el.sliderGrip.addEventListener('input', function () {
      state.labStrongV = parseInt(el.sliderGrip.value, 10);
      var offset = state.labPreset === 'snack' ? 10 : 20;
      state.labMidV1 = Math.max(12, Math.min(60, state.labStrongV + offset));
      pushLabParams();
      updateLabUI();
    });

    el.sliderBK.addEventListener('input', function () {
      state.labBK = parseInt(el.sliderBK.value, 10);
      pushLabParams();
      updateLabUI();
    });

    el.sliderBM.addEventListener('input', function () {
      state.labBM = parseInt(el.sliderBM.value, 10);
      pushLabParams();
      updateLabUI();
      updateStudioCaptionAndPins();
    });

    el.sliderBC.addEventListener('input', function () {
      state.labBC = parseFloat(el.sliderBC.value);
      pushLabParams();
      updateLabUI();
    });
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  initFooterDots();
  bindEvents();
  applyI18n();
  goToChapter(0);
})();
