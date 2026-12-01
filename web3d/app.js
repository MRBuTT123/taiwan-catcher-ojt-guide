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
      vi: 'Đi lần lượt từ mục 01 đến 05 để nắm chắc tư duy, thông số & quy trình trưng bày, sau đó thực hành trực quan trên máy 3D tại mục 06.',
      en: 'Walk through sections 01–05 to understand philosophy, board settings, and display SOP — then explore the live 3D machine in section 06.'
    },
    tocPart1: { vi: 'PHẦN I — LÝ THUYẾT CỐT LÕI', en: 'PART I — THEORY GUIDE' },
    tocPart2: { vi: 'PHẦN II — THỰC HÀNH TRỰC QUAN', en: 'PART II — INTERACTIVE 3D' },
    tocItem2: { vi: 'Tư duy Kỹ năng & 3 Mục tiêu Cốt lõi', en: 'Philosophy & 3 Key Objectives' },
    tocItem3: { vi: 'Kỹ thuật Lắc càng 2 Giai đoạn', en: '2-Stage Swing Mechanics' },
    tocItem4: { vi: 'Thông số Bo mạch (A / B1–BM / D)', en: 'Machine Settings (A / B1–BM / D)' },
    tocItem5: { vi: 'SOP Trưng bày Thú bông 7 Bước', en: '7-Step Plush Display SOP' },
    tocItem6: { vi: 'Quy trình Cài đặt & Nguyên tắc Cấm kỵ', en: 'Calibration & Do / Avoid Rules' },
    tocItem7: { vi: 'Phòng Thực hành 3D Tương tác (Swing • SOP • Lab)', en: 'Interactive 3D Practice Studio (Swing • SOP • Lab)' },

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
    c3DiagramCap: {
      vi: '① Hạ càng đu về phía lỗ → ② Tiến tới bấm kẹp (Grab) → ③ Chế độ Figure luôn ném ngược về phía đối diện lỗ rơi (vào trong máy).',
      en: '① Swing back toward chute while descending → ② Advance forward & Grab → ③ Figure mode always tosses backward away from the chute (inward).'
    },
    c3S1Head: { vi: 'STAGE 1 — LUI VỀ (SWING)', en: 'STAGE 1 — SWING-BACK' },
    c3S1Body: {
      vi: 'Lắc càng tạo đà trước khi thả. Khi càng bắt đầu hạ xuống, càng phải đu/văng ngược về phía miệng lỗ rơi (góc trước-trái).',
      en: 'Swing the claw before dropping so that as it descends, it swings backward toward the front-left drop chute.'
    },
    c3S2Head: { vi: 'STAGE 2 — GRAB (TIẾN TỚI)', en: 'STAGE 2 — ADVANCE & GRAB' },
    c3S2Body: {
      vi: 'Canh đúng nhịp khi càng tiến về phía trước để bấm kẹp trúng thân thú, tạo đà cho càng nhấc lên và kéo/bật thú hiệu quả.',
      en: 'Time the grab as the claw swings forward into the prize, capturing momentum for the upward lift.'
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
    c4Headline: { vi: 'THÔNG SỐ BO MẠCH', en: 'MACHINE SETTINGS' },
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
    stab2: { vi: 'SOP 7 Bước', en: '7-Step SOP', bi: 'SOP 7 Bước' },
    stab3: { vi: 'Thử Setting', en: 'Lab', bi: 'Setting Lab' },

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

  // Chapter Running Header Names
  var CHAPTER_NAMES = [
    { vi: 'TRANG BÌA', en: 'COVER' },
    { vi: 'MỤC LỤC', en: 'CONTENTS' },
    { vi: 'TƯ DUY & 3 MỤC TIÊU', en: 'PHILOSOPHY & OBJECTIVES' },
    { vi: 'KỸ THUẬT 2 GIAI ĐOẠN', en: '2-STAGE MECHANICS' },
    { vi: 'THÔNG SỐ BO MẠCH', en: 'MACHINE SETTINGS' },
    { vi: 'SOP TRƯNG BÀY 7 BƯỚC', en: '7-STEP DISPLAY SOP' },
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
      tipVi: 'Xong 7 bước trưng bày! Chuyển sang tab 03 (Thử Setting) để tinh chỉnh bo mạch.',
      tipEn: 'All 7 steps complete! Switch to tab 03 (Lab) to calibrate board parameters.'
    }
  ];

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
  var TOTAL_CHAPTERS = 8; // 0..7

  var state = {
    chapter: 0,
    lang: 'vi',
    showAllParams: false,

    // 3D Studio state (initialized lazily when entering Chapter 07)
    studioReady: false,
    studioMode: 'technique',
    glassVisible: true,
    userLabelsOn: false,
    techPlaying: true,
    techSpeed: 1.0,
    techVoltMode: 'noskill', // 'noskill' | 'skill'
    techStage: 1,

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

    // Mode 2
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
  }

  // --------------------------------------------------------------------------
  // Chapter Navigation
  // --------------------------------------------------------------------------
  function goToChapter(idx) {
    if (idx < 0) idx = 0;
    if (idx >= TOTAL_CHAPTERS) idx = TOTAL_CHAPTERS - 1;

    if (state.chapter === 7 && idx !== 7) {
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

    // Running Header (Cover = '—', Contents = 'TOC', Real Chapters = 01..06!)
    var cname = CHAPTER_NAMES[idx] || CHAPTER_NAMES[0];
    el.hdrSectionName.textContent = pair(cname.vi, cname.en);
    if (idx === 0) el.hdrPageNum.textContent = '';
    else if (idx === 1) el.hdrPageNum.textContent = 'TOC';
    else el.hdrPageNum.textContent = '0' + (idx - 1);

    // Footer buttons
    el.btnPrevChap.disabled = (idx <= 0);
    el.btnPrevChap.textContent = idx === 7 ? t('footBackTheory') : t('footPrev');
    el.btnNextChap.disabled = (idx >= TOTAL_CHAPTERS - 1);
    el.btnNextChap.style.visibility = idx >= TOTAL_CHAPTERS - 1 ? 'hidden' : 'visible';

    // Initialize Three.js Studio cleanly when opening Chapter 07
    if (idx === 7) {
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
    sceneApp.setGlassVisible(state.glassVisible);
    syncLabelsVisibility();
    updateTechModeUI();
    updateSopUI();
    updateLabUI();
    updateStudioCaptionAndPins();
  }

  function syncLabelsVisibility() {
    if (!sceneApp) return;
    // Show essential A-B-C / 1/2-Plush pins automatically on SOP Steps 5 & 6; otherwise respect clean toggle!
    var autoEssential = (state.studioMode === 'sop' && (state.sopStep === 5 || state.sopStep === 6));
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
        setCamActive('default');
        sceneApp.setCameraPreset('default', false);
      } else if (mode === 'sop') {
        var st = SOP_STEPS[state.sopStep - 1];
        setCamActive(st.cam);
        sceneApp.setCameraPreset(st.cam, false);
        sceneApp.setSopStep(state.sopStep);
      } else if (mode === 'lab') {
        setCamActive('default');
        sceneApp.setCameraPreset('default', false);
        pushLabParams();
      }
    }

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

  // Tab 2: Contextual-only controls!
  function updateSopUI() {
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
      var st = SOP_STEPS[state.sopStep - 1];
      el.hudStatusText.textContent = pair('SOP Bước ' + st.step + '/7: ' + st.titleVi, 'SOP Step ' + st.step + '/7: ' + st.titleEn);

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
    el.hdrSectionName.textContent = pair(CHAPTER_NAMES[state.chapter].vi, CHAPTER_NAMES[state.chapter].en);
    el.btnPrevChap.textContent = state.chapter === 7 ? t('footBackTheory') : t('footPrev');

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
    el.btnJump3DCover.addEventListener('click', function () { goToChapter(7); });
    el.btnEnterStudio.addEventListener('click', function () { goToChapter(7); });

    document.querySelectorAll('.toc-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        goToChapter(parseInt(btn.getAttribute('data-goto'), 10));
      });
    });

    el.btnToggleAllParams.addEventListener('click', function () {
      state.showAllParams = !state.showAllParams;
      renderTheoryTables();
    });

    // Footer Prev / Next + Keyboard arrows
    el.btnPrevChap.addEventListener('click', function () { goToChapter(state.chapter - 1); });
    el.btnNextChap.addEventListener('click', function () { goToChapter(state.chapter + 1); });

    window.addEventListener('keydown', function (e) {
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

    // Mode 2: SOP 7 Steps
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
