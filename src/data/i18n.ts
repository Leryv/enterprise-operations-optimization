import type { Locale } from '../store/uiSlice';
import type { CaseStudyData } from '../types/domain';
import { project01 } from './project01';

export const project01Id: CaseStudyData = {
  ...project01,
  title: 'Optimasi Sistem Operasional Enterprise',
  shortTitle: 'Studi Kasus 01',
  summary:
    'Refaktor query lambat dan loop latar belakang manual pada sistem internal enterprise, serta penambahan fitur koreksi data dengan jejak audit.',
  categories: ['Aplikasi Enterprise', 'Backend & Database', 'Otomasi Alur Kerja'],
  caseStudyStack: ['SQL', 'Lapisan Aplikasi Backend'],
  simulationStack: ['React', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'Vite'],
  availabilityNote:
    'Sistem internal enterprise — studi kasus yang disanitasi dengan simulasi interaktif sisi klien',
  simulationDisclaimer:
    'Simulasi interaktif sisi klien menggunakan data tiruan (state Redux, tanpa database). Bukan data produksi.',
  confidentialityNote:
    'Ini adalah sistem internal enterprise. Nama, skema, endpoint, dan data operasional telah dianonimkan dan digeneralisasi, serta diagram digambar ulang untuk portofolio ini. Tidak ada kode produksi atau backend langsung yang ditampilkan.',
  reportedQualifier: 'dilaporkan; detail pengukuran menyusul',
  overview: [
    'Sebuah sistem operasional internal bergantung pada query database yang lambat dan loop latar belakang yang dijalankan manual untuk pemrosesan batch berkala, sementara koreksi kesalahan input rutin belum memiliki keterlacakan terstruktur.',
    'Saya melakukan refaktor fungsi backend dan query, mengganti proses latar belakang CMO berisi 300 data menjadi endpoint on-demand, serta membangun alat koreksi data dengan atribusi wajib dan pencatatan audit per menu.',
    'Anda dapat membaca studi kasus teknis yang telah disanitasi dan langsung mencoba alur koreksi, pembuatan data, pemicu CMO, dan toggle logging per menu di dalam simulasi Redux sisi klien ini.',
  ],
  businessContext:
    'Staf operasional harian bergantung pada sistem untuk mencari data, membuat entri baru, dan memperbaiki kesalahan input. Saat proses utama melambat atau perubahan tidak terlacak, waktu kerja dan keandalan data ikut terdampak.',
  problems: [
    'Proses CMO berkala menangani 300 data melalui loop latar belakang yang harus diaktifkan secara manual dan memakan waktu ~30 menit (dilaporkan; detail pengukuran menyusul).',
    'Fitur pencarian dan pembuatan data masing-masing merespons sekitar ~20 detik (dilaporkan; detail pengukuran menyusul), menghambat alur kerja harian.',
    'Kesalahan input manual membutuhkan koreksi data tanpa catatan wajib mengenai siapa yang mengubah, apa yang berubah, kapan, dan alasannya.',
    'Pemantauan operasional memerlukan kontrol untuk mengaktifkan atau menjeda logging per menu tanpa menghentikan alur kerja utama.',
  ],
  myResponsibilities: [
    'Melakukan refaktor query database dan fungsi backend untuk mempercepat pengambilan data dan responsivitas antarmuka.',
    'Mengganti proses latar belakang CMO berkala (300 data, loop manual, ~30 menit) dengan endpoint on-demand (~5–10 detik, dilaporkan; detail pengukuran menyusul).',
    'Memangkas waktu respons fitur pencarian dari ~20 detik menjadi ~10 detik (dilaporkan; detail pengukuran menyusul).',
    'Memangkas waktu respons pembuatan data dari ~20 detik menjadi ~10 detik (dilaporkan; detail pengukuran menyusul) sekaligus menambahkan logging aksi.',
    'Membangun fitur koreksi data untuk kesalahan input manual dengan kolom identitas pengguna dan alasan yang wajib diisi.',
    'Mengimplementasikan logging per menu dengan kontrol aktif/nonaktif untuk meningkatkan keterlacakan dan pemeliharaan.',
  ],
  teamScopeNote: 'Bagian lain dari sistem dipelihara oleh tim terkait.',
  challenges: [
    'Mengganti loop latar belakang berdurasi panjang tanpa mengganggu ekspektasi operasional hilir.',
    'Memungkinkan staf berwenang memperbaiki data secara aman sambil memblokir perubahan tanpa atribusi atau alasan.',
    'Menambahkan pencatatan audit pada pembuatan dan koreksi data tanpa memunculkan kembali hambatan waktu respons.',
  ],
  solutionApproach: [
    'Memetakan jalur pencarian dan pembuatan data yang lambat lalu menyusun ulang query dan fungsi backend.',
    'Memindahkan eksekusi CMO 300 data dari loop latar belakang manual ke endpoint on-demand langsung.',
    'Menerapkan validasi aplikasi yang mewajibkan identitas pengguna dan alasan koreksi sebelum pembaruan disimpan.',
    'Menambahkan kontrol logging per menu agar administrator dapat menyalakan atau mematikan pemantauan sesuai kebutuhan.',
  ],
  decisions: [
    {
      id: 'dec-cmo-endpoint',
      decision: 'Mengganti loop latar belakang manual CMO dengan endpoint on-demand',
      context:
        'Proses CMO berkala menangani 300 data di dalam loop yang harus diaktifkan manual dan berjalan sekitar ~30 menit (dilaporkan; detail pengukuran menyusul).',
      alternatives: [
        'Mempertahankan loop latar belakang dan menyesuaikan jadwal aktivasi manual',
        'Menambahkan worker antrean khusus dengan percobaan ulang terjadwal',
      ],
      why: 'Endpoint on-demand menghilangkan langkah aktivasi manual dan menyederhanakan eksekusi 300 data menggunakan query yang telah direfaktor.',
      tradeOff:
        'Eksekusi sinkron mengikat siklus hidup permintaan hingga proses selesai, sehingga waktu respons dan ukuran batch perlu dipantau seiring bertambahnya volume.',
    },
    {
      id: 'dec-mandatory-reason',
      decision: 'Mewajibkan identitas pengguna dan alasan pada setiap koreksi data',
      context:
        'Staf perlu memperbaiki kesalahan input manual dengan tetap menjaga akuntabilitas atas apa yang diubah dan alasannya.',
      alternatives: [
        'Mengizinkan edit langsung dengan kolom komentar opsional',
        'Membatasi seluruh perbaikan pada intervensi database manual oleh tim developer',
      ],
      why: 'Kewajiban kolom Diubah Oleh dan Alasan membantu staf operasional menyelesaikan kesalahan lebih cepat sambil mempertahankan jejak audit yang utuh.',
      tradeOff:
        'Menambah satu langkah singkat saat mengedit data, yang memang disengaja untuk menjaga keterlacakan.',
    },
    {
      id: 'dec-menu-logging',
      decision: 'Menambahkan logging per menu dengan kontrol aktif/nonaktif',
      context:
        'Setiap menu operasional memiliki kebutuhan keterlacakan dan pertimbangan beban runtime yang berbeda.',
      alternatives: [
        'Mengunci logging secara global tanpa opsi toggle saat runtime',
        'Menonaktifkan logging saat operasi normal dan hanya mengandalkan penelusuran ad-hoc',
      ],
      why: 'Kontrol per menu memungkinkan tim menjaga pencatatan audit tetap aktif di modul kritis dan menjeda pemantauan secara terkontrol saat pemeliharaan.',
      tradeOff:
        'Saat toggle menu dimatikan, perubahan pada menu tersebut sengaja tidak dicatat ke log audit; indikator status toggle harus selalu terlihat jelas.',
    },
  ],
  highlights: [
    {
      title: 'Validasi Koreksi Berpengaman',
      summary:
        'Setiap permintaan koreksi memeriksa identitas pelaku, alasan yang tidak kosong, dan minimal satu kolom yang berubah sebelum memperbarui state serta menulis diff terstruktur.',
      codeLabel: 'Ilustrasi, bukan kode produksi',
      codeSnippet: project01.highlights[0]?.codeSnippet,
    },
  ],
  metrics: [
    {
      id: 'metric-cmo',
      label: 'Proses CMO (300 data)',
      value: '~30 mnt → ~5–10 dtk',
      detail: 'Mengganti loop latar belakang manual dengan endpoint on-demand.',
      evidence: 'reported',
    },
    {
      id: 'metric-search',
      label: 'Waktu Respons Fitur Pencarian',
      value: '~20 dtk → ~10 dtk',
      detail: 'Teramati setelah refaktor query pengambilan data dan fungsi backend.',
      evidence: 'reported',
    },
    {
      id: 'metric-create',
      label: 'Waktu Respons Pembuatan Data',
      value: '~20 dtk → ~10 dtk',
      detail: 'Membaik bersamaan dengan penambahan logging aksi terstruktur.',
      evidence: 'reported',
    },
    {
      id: 'metric-audit',
      label: 'Keterlacakan Koreksi',
      value: 'Siapa · Kapan · Apa · Mengapa',
      detail: 'Identitas pengguna dan alasan wajib diterapkan pada koreksi data.',
      evidence: 'verified',
    },
  ],
  limitations: [
    'Angka waktu yang dilaporkan (~30 mnt → ~5–10 dtk, ~20 dtk → ~10 dtk) belum disertai log tolok ukur multi-percobaan formal atau spesifikasi lingkungan.',
    'Karena ini adalah sistem internal yang disanitasi, nama mesin database, skema tabel, dan framework internal tidak disebutkan sampai dikonfirmasi.',
    'Workbench interaktif ini menggunakan data tiruan deterministik di Redux Toolkit, bukan database langsung.',
  ],
  whatILearned: [
    'Cara mengurai alur pencarian dan batch yang lambat sebelum memilih perubahan arsitektur seperti memindahkan loop ke endpoint.',
    'Merancang fitur koreksi kesalahan manusia yang menyeimbangkan kecepatan operasional dan akuntabilitas.',
    'Menyusun logging audit per menu agar pemantauan tetap terkendali dan mudah dirawat.',
    'Mencatat pengukuran berulang sejak awal agar hasil optimasi lebih mudah diverifikasi.',
  ],
  diagrams: {
    beforeAfter: {
      id: 'diagram-cmo-before-after',
      title: 'Sebelum vs. Sesudah — Pemrosesan CMO 300 Data',
      caption:
        'Perbandingan antara loop latar belakang manual (~30 menit, dilaporkan) dan endpoint on-demand (~5–10 detik, dilaporkan; detail pengukuran menyusul). Istilah CMO tetap tidak diperluas.',
      steps: [
        'Sebelum: Operator mengaktifkan loop latar belakang secara manual.',
        'Sebelum: Layanan latar belakang memproses 300 data CMO ke database (~30 menit, dilaporkan).',
        'Sesudah: Pengguna memicu permintaan on-demand dari aplikasi.',
        'Sesudah: Endpoint on-demand menjalankan query yang telah direfaktor ke database (~5–10 detik, dilaporkan; detail pengukuran menyusul).',
      ],
    },
    dataCorrection: {
      id: 'diagram-data-correction',
      title: 'Alur Koreksi Data & Jejak Audit',
      caption:
        'Alur koreksi yang memastikan setiap perubahan membawa atribusi pengguna, alasan wajib, dan pencatatan diff per field saat logging aktif.',
      steps: [
        'Pengguna memilih data operasional yang akan dikoreksi.',
        'Pengguna mengisi nilai baru beserta kolom wajib Diubah Oleh dan Alasan.',
        'Validasi menolak atribusi kosong, alasan kosong, atau nilai yang tidak berubah.',
        'Data diperbarui di state.',
        'Saat Logging Per Menu aktif, entri audit yang mencatat siapa, kapan, diff sebelum/sesudah, dan alasan ditulis ke Audit Log.',
      ],
    },
    menuLogging: {
      id: 'diagram-menu-logging',
      title: 'Kontrol Logging Per Menu',
      caption:
        'Toggle pemantauan saat runtime yang memungkinkan tim mengaktifkan atau menjeda pencatatan audit per menu tanpa mengganggu pembaruan data.',
      steps: [
        'Sebuah aksi menu dijalankan (Koreksi Data, Pembuatan Data, atau Endpoint CMO).',
        'Penjaga logging memeriksa apakah logging utama dan kanal menu tersebut aktif.',
        'Jika Aktif: tambahkan entri audit terstruktur ke penampil log pemantauan.',
        'Jika Nonaktif: lewati penulisan log sementara pembaruan state tetap berjalan.',
      ],
    },
  },
  toc: [
    { id: 'overview', label: 'Ringkasan' },
    { id: 'context-problem', label: 'Konteks & Masalah' },
    { id: 'responsibilities', label: 'Tanggung Jawab' },
    { id: 'diagrams', label: 'Diagram Arsitektur' },
    { id: 'decisions', label: 'Keputusan Teknis' },
    { id: 'metrics', label: 'Hasil & Metrik' },
    { id: 'highlights', label: 'Implementasi & Pelajaran' },
  ],
};

export interface UiCopy {
  brandName: string;
  brandSubtitle: string;
  sidebarBadge: string;
  skipToContent: string;
  resetDemo: string;
  resetSuccess: string;
  themeToDark: string;
  themeToLight: string;
  nav: {
    dashboard: string;
    dataCorrection: string;
    logSettings: string;
    caseStudy: string;
  };
  routeTitles: {
    dashboard: string;
    dataCorrection: string;
    logSettings: string;
    caseStudy: string;
  };
  common: {
    all: string;
    allYears: string;
    allMonths: string;
    allStatuses: string;
    searchPlaceholder: string;
    year: string;
    month: string;
    status: string;
    activeY: string;
    inactiveN: string;
    undo: string;
    undoSuccess: string;
    cancel: string;
    save: string;
    close: string;
    viewLogs: string;
    openModule: string;
    on: string;
    off: string;
    masterLoggingOff: string;
    unloggedSuffix: string;
    entriesSuffix: string;
    entrySingular: string;
  };
  statusLabels: {
    Pending: string;
    Verified: string;
    Adjusted: string;
  };
  actionLabels: {
    DATA_CORRECTION: string;
    DATA_CREATION: string;
    CMO_PROCESS: string;
  };
  dashboard: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    quickTryTitle: string;
    quickTrySubtitle: string;
    steps: {
      cmoTitle: string;
      cmoDesc: string;
      cmoCta: string;
      correctTitle: string;
      correctDesc: string;
      correctCta: string;
      logTitle: string;
      logDesc: string;
      logCta: string;
    };
    kpis: {
      pendingBatch: string;
      pendingBatchSub: string;
      processedBatchSub: string;
      correctedRecords: string;
      correctedRecordsSub: string;
      activeMenus: string;
      activeMenusSub: string;
      auditEvents: string;
      auditEventsSub: string;
    };
    cmoPanel: {
      title: string;
      subtitle: string;
      modeLabel: string;
      modeEndpoint: string;
      modeLegacy: string;
      triggeredByLabel: string;
      runButton: string;
      runningLabel: string;
      matchingRecords: string;
      lastRunLabel: string;
      notRunYet: string;
      loggingStateOn: string;
      loggingStateOff: string;
      modalTitle: string;
      modalSubtitle: string;
      modalProcessed: string;
      modalMode: string;
      modalDuration: string;
      modalAudit: string;
      modalAuditWritten: string;
      modalAuditSkipped: string;
    };
    recentActivity: {
      title: string;
      subtitle: string;
      empty: string;
      viewAllLogs: string;
      goToCorrection: string;
      readCaseStudy: string;
    };
  };
  correctionPage: {
    title: string;
    subtitle: string;
    createButton: string;
    runCmoButton: string;
    undoButton: string;
    tableColumns: {
      id: string;
      batch: string;
      zone: string;
      type: string;
      quantity: string;
      status: string;
      updatedAt: string;
      updatedBy: string;
      action: string;
    };
    correctBtn: string;
    drawerTitle: string;
    drawerLoggingOn: string;
    drawerLoggingOff: string;
    diffTitle: string;
    diffEmpty: string;
    beforeLabel: string;
    afterLabel: string;
    fields: {
      zone: string;
      quantity: string;
      state: string;
      note: string;
      changedBy: string;
      reason: string;
      batchCode: string;
      recordType: string;
      createdBy: string;
    };
    placeholders: {
      changedBy: string;
      reason: string;
      batchCode: string;
      createdBy: string;
      note: string;
    };
    validation: {
      changedByRequired: string;
      reasonRequired: string;
      quantityPositive: string;
      batchRequired: string;
      createdByRequired: string;
      noChange: string;
    };
    submitCorrection: string;
    createModalTitle: string;
    submitCreate: string;
  };
  logSettingsPage: {
    title: string;
    subtitle: string;
    masterTitle: string;
    masterDesc: string;
    couplingBannerTitle: string;
    couplingBannerDesc: string;
    filterCategory: string;
    filterStatus: string;
    columns: {
      menuName: string;
      code: string;
      category: string;
      status: string;
      coupling: string;
      events: string;
      toggle: string;
      inspect: string;
    };
    coupledBadge: string;
    mockConfigBadge: string;
    viewerTitle: string;
    viewerSubtitle: string;
    drawerTitle: string;
    emptyLogs: string;
    filterAllModules: string;
  };
  caseStudyPage: {
    eyebrow: string;
    tabs: {
      overview: string;
      diagrams: string;
      decisions: string;
      metrics: string;
    };
    overviewHeading: string;
    contextHeading: string;
    problemsHeading: string;
    challengesHeading: string;
    responsibilitiesHeading: string;
    approachHeading: string;
    diagramsHeading: string;
    decisionsHeading: string;
    alternativesLabel: string;
    whyLabel: string;
    tradeOffLabel: string;
    highlightsHeading: string;
    metricsHeading: string;
    metricsSub: string;
    verifiedLabel: string;
    limitationsHeading: string;
    learnedHeading: string;
    atAGlanceHeading: string;
    categoriesLabel: string;
    caseStudyStackLabel: string;
    simStackLabel: string;
    availabilityLabel: string;
    confidentialLabel: string;
  };
  footer: {
    disclaimer: string;
    openInNewTab: string;
    copyEmail: string;
    copiedEmail: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    brandName: 'OpsConsole',
    brandSubtitle: 'Case Study 01 · Demo',
    sidebarBadge: 'Client-side simulation · Mock data',
    skipToContent: 'Skip to main content',
    resetDemo: 'Reset Demo',
    resetSuccess: 'Simulation state reset to initial mock dataset.',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    nav: {
      dashboard: 'Operations Dashboard',
      dataCorrection: 'Data Correction',
      logSettings: 'Audit Log Settings',
      caseStudy: 'Case Study',
    },
    routeTitles: {
      dashboard: 'Operations Dashboard',
      dataCorrection: 'Data Correction & Batch Console',
      logSettings: 'Audit Log Settings',
      caseStudy: 'Architecture & Case Study',
    },
    common: {
      all: 'All',
      allYears: 'All Years',
      allMonths: 'All Months',
      allStatuses: 'All Statuses',
      searchPlaceholder: 'Search record ID, batch, zone, or actor...',
      year: 'Year',
      month: 'Month',
      status: 'Status',
      activeY: 'Active (Y)',
      inactiveN: 'Inactive (N)',
      undo: 'Undo Last Change',
      undoSuccess: 'Reverted the last simulation change.',
      cancel: 'Cancel',
      save: 'Save',
      close: 'Close',
      viewLogs: 'View Logs',
      openModule: 'Open',
      on: 'On',
      off: 'Off',
      masterLoggingOff: 'Master Logging Off',
      unloggedSuffix: 'unlogged',
      entriesSuffix: 'entries',
      entrySingular: 'entry',
    },
    statusLabels: {
      Pending: 'Pending',
      Verified: 'Verified',
      Adjusted: 'Adjusted',
    },
    actionLabels: {
      DATA_CORRECTION: 'DATA CORRECTION',
      DATA_CREATION: 'DATA CREATION',
      CMO_PROCESS: 'CMO PROCESS',
    },
    dashboard: {
      eyebrow: 'Project 01 · Anonymized Ops Console',
      heroTitle: 'Enterprise Operations System Optimization',
      heroSubtitle:
        'Test query-refactored CMO batch execution, attributed data corrections, and menu-level audit logging in a live client-side Redux simulation.',
      quickTryTitle: 'Recruiter Quick-Try Guide',
      quickTrySubtitle: 'Three quick interactions to verify real Redux state coupling across routes:',
      steps: {
        cmoTitle: '1. Run CMO Batch (300 records)',
        cmoDesc: 'Trigger the on-demand endpoint simulation and inspect the result modal.',
        cmoCta: 'Run batch now',
        correctTitle: '2. Correct a Record with Reason',
        correctDesc: 'Edit quantity/status with mandatory actor and reason fields plus diff preview.',
        correctCta: 'Open correction table',
        logTitle: '3. Toggle Menu Audit Logging',
        logDesc: 'Switch Active (Y) / Inactive (N) per menu and watch audit capture respond.',
        logCta: 'Open log settings',
      },
      kpis: {
        pendingBatch: 'Pending CMO Records',
        pendingBatchSub: 'Ready for batch trigger',
        processedBatchSub: 'Processed in this session',
        correctedRecords: 'Adjusted Records',
        correctedRecordsSub: 'Records in Adjusted state',
        activeMenus: 'Active Logged Menus',
        activeMenusSub: 'Core + directory modules',
        auditEvents: 'Audit Log Events',
        auditEventsSub: 'Captured in session viewer',
      },
      cmoPanel: {
        title: 'CMO Batch Processing Preview',
        subtitle:
          'Compare the legacy manual background loop against the on-demand endpoint across 300 mock records (CMO kept unexpanded).',
        modeLabel: 'Execution Mode',
        modeEndpoint: 'On-Demand Endpoint (~5–10 s, reported)',
        modeLegacy: 'Legacy Manual Loop (~30 min, reported)',
        triggeredByLabel: 'Triggered By',
        runButton: 'Run CMO Batch',
        runningLabel: 'Simulating batch execution...',
        matchingRecords: 'Matching table records',
        lastRunLabel: 'Last executed',
        notRunYet: 'Not yet executed in this simulation',
        loggingStateOn: 'CMO audit channel: Active (Y)',
        loggingStateOff: 'CMO audit channel: Inactive (N) — run will not log',
        modalTitle: 'CMO Batch Execution Summary',
        modalSubtitle: 'Client-side simulation result (no live database called)',
        modalProcessed: 'Records Processed',
        modalMode: 'Execution Mode',
        modalDuration: 'Reported Duration',
        modalAudit: 'Audit Log Outcome',
        modalAuditWritten: 'Recorded in Audit Log viewer.',
        modalAuditSkipped: 'Skipped because CMO or master logging is currently Inactive (N).',
      },
      recentActivity: {
        title: 'Recent Audit Activity',
        subtitle: 'Live stream of corrections, creations, and CMO batch runs from Redux state.',
        empty: 'No audit log entries match the current state.',
        viewAllLogs: 'Open Audit Log Settings',
        goToCorrection: 'Data Correction Console',
        readCaseStudy: 'Read Case Study & Diagrams',
      },
    },
    correctionPage: {
      title: 'Data Correction & Batch Console',
      subtitle:
        'Filter operational records, apply validated corrections with before/after diff previews, create entries, or execute the 300-record CMO batch.',
      createButton: 'Create Record',
      runCmoButton: 'Run CMO Batch (300)',
      undoButton: 'Undo Last Action',
      tableColumns: {
        id: 'Record ID',
        batch: 'Batch Code',
        zone: 'Facility Zone',
        type: 'Record Type',
        quantity: 'Quantity',
        status: 'Status',
        updatedAt: 'Updated At',
        updatedBy: 'Updated By',
        action: 'Action',
      },
      correctBtn: 'Correct',
      drawerTitle: 'Correct Operational Record',
      drawerLoggingOn: 'Audit logging is Active (Y) — this edit will write an audit entry.',
      drawerLoggingOff:
        'Audit logging is Inactive (N) — state updates will skip the audit log.',
      diffTitle: 'Before / After Preview',
      diffEmpty: 'Modify any field below to preview exact changes.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      fields: {
        zone: 'Facility Zone',
        quantity: 'Quantity',
        state: 'Processing State',
        note: 'Reference Note',
        changedBy: 'Changed By',
        reason: 'Reason for Correction',
        batchCode: 'Batch Code',
        recordType: 'Record Type',
        createdBy: 'Created By',
      },
      placeholders: {
        changedBy: 'e.g. ops.reviewer',
        reason: 'Explain why this record is being corrected',
        batchCode: 'e.g. BATCH-G15',
        createdBy: 'e.g. entry.clerk',
        note: 'Optional operational note',
      },
      validation: {
        changedByRequired: 'Changed By is required before submitting a correction.',
        reasonRequired: 'Reason is required before submitting a correction.',
        quantityPositive: 'Quantity must be a positive number.',
        batchRequired: 'Batch Code is required to create a record.',
        createdByRequired: 'Created By is required to create a record.',
        noChange: 'Modify at least one field value before submitting a correction.',
      },
      submitCorrection: 'Apply Correction',
      createModalTitle: 'Create Operational Record',
      submitCreate: 'Create Record',
    },
    logSettingsPage: {
      title: 'Audit Log Settings',
      subtitle:
        'Manage per-menu audit logging (`nama_menu` directory style) with Active (Y) / Inactive (N) switches coupled directly to the live Redux simulation.',
      masterTitle: 'Master Menu-Level Logging',
      masterDesc:
        'Turning this switch off pauses audit log writes across all workflows without blocking operational state updates.',
      couplingBannerTitle: 'Live State Coupling Active',
      couplingBannerDesc:
        'Toggling CMO Batch, Data Correction, or Data Creation directly controls whether actions on the Dashboard and Data Correction pages emit audit entries.',
      filterCategory: 'Category',
      filterStatus: 'Log Status',
      columns: {
        menuName: 'Menu Name (nama_menu)',
        code: 'Module Code',
        category: 'Category',
        status: 'Status',
        coupling: 'Simulation Link',
        events: 'Captured Logs',
        toggle: 'Logging Switch',
        inspect: 'Logs',
      },
      coupledBadge: 'Live-coupled',
      mockConfigBadge: 'Directory mock',
      viewerTitle: 'Live Audit Log Viewer',
      viewerSubtitle: 'Filter captured entries across modules and inspect field-level diffs.',
      drawerTitle: 'Module Audit Logs',
      emptyLogs: 'No audit log entries recorded for this filter yet.',
      filterAllModules: 'All Modules',
    },
    caseStudyPage: {
      eyebrow: 'Project 01 · Sanitized Case Study',
      tabs: {
        overview: 'Overview & Context',
        diagrams: 'Architecture Diagrams',
        decisions: 'Decisions & Code',
        metrics: 'Metrics & Lessons',
      },
      overviewHeading: 'Overview',
      contextHeading: 'Business Context',
      problemsHeading: 'Key Problems',
      challengesHeading: 'Technical Challenges',
      responsibilitiesHeading: 'My Responsibilities',
      approachHeading: 'Solution Approach',
      diagramsHeading: 'Architecture Diagrams',
      decisionsHeading: 'Important Technical Decisions',
      alternativesLabel: 'Alternatives considered',
      whyLabel: 'Why',
      tradeOffLabel: 'Trade-off',
      highlightsHeading: 'Implementation Highlights',
      metricsHeading: 'Results & Metrics',
      metricsSub:
        'Reported figures always display their qualifier inline. Unverified or unknown figures are omitted.',
      verifiedLabel: 'verified',
      limitationsHeading: 'Limitations',
      learnedHeading: 'What I Learned',
      atAGlanceHeading: 'At a Glance',
      categoriesLabel: 'Categories',
      caseStudyStackLabel: 'Case Study Stack (Generic)',
      simStackLabel: 'Interactive Simulation Stack',
      availabilityLabel: 'Availability',
      confidentialLabel: 'Confidentiality Note',
    },
    footer: {
      disclaimer:
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      openInNewTab: 'opens in new tab',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
    },
  },
  id: {
    brandName: 'OpsConsole',
    brandSubtitle: 'Studi Kasus 01 · Demo',
    sidebarBadge: 'Simulasi sisi klien · Data tiruan',
    skipToContent: 'Lewati ke konten utama',
    resetDemo: 'Reset Demo',
    resetSuccess: 'State simulasi dikembalikan ke data tiruan awal.',
    themeToDark: 'Ganti ke mode gelap',
    themeToLight: 'Ganti ke mode terang',
    nav: {
      dashboard: 'Dasbor Operasional',
      dataCorrection: 'Koreksi Data',
      logSettings: 'Pengaturan Log Audit',
      caseStudy: 'Studi Kasus',
    },
    routeTitles: {
      dashboard: 'Dasbor Operasional',
      dataCorrection: 'Konsol Koreksi Data & Batch',
      logSettings: 'Pengaturan Log Audit',
      caseStudy: 'Arsitektur & Studi Kasus',
    },
    common: {
      all: 'Semua',
      allYears: 'Semua Tahun',
      allMonths: 'Semua Bulan',
      allStatuses: 'Semua Status',
      searchPlaceholder: 'Cari ID data, batch, zona, atau aktor...',
      year: 'Tahun',
      month: 'Bulan',
      status: 'Status',
      activeY: 'Aktif (Y)',
      inactiveN: 'Nonaktif (N)',
      undo: 'Batalkan Perubahan Terakhir',
      undoSuccess: 'Perubahan simulasi terakhir berhasil dibatalkan.',
      cancel: 'Batal',
      save: 'Simpan',
      close: 'Tutup',
      viewLogs: 'Lihat Log',
      openModule: 'Buka',
      on: 'Aktif',
      off: 'Nonaktif',
      masterLoggingOff: 'Logging Utama Nonaktif',
      unloggedSuffix: 'tidak tercatat',
      entriesSuffix: 'entri',
      entrySingular: 'entri',
    },
    statusLabels: {
      Pending: 'Menunggu',
      Verified: 'Terverifikasi',
      Adjusted: 'Disesuaikan',
    },
    actionLabels: {
      DATA_CORRECTION: 'KOREKSI DATA',
      DATA_CREATION: 'PEMBUATAN DATA',
      CMO_PROCESS: 'PROSES CMO',
    },
    dashboard: {
      eyebrow: 'Proyek 01 · Konsol Ops Anonim',
      heroTitle: 'Enterprise Operations System Optimization',
      heroSubtitle:
        'Uji eksekusi batch CMO berbasis query yang telah direfaktor, koreksi data dengan atribusi wajib, serta logging audit per menu dalam simulasi Redux sisi klien.',
      quickTryTitle: 'Panduan Uji Cepat Rekruter',
      quickTrySubtitle: 'Tiga interaksi singkat untuk melihat keterkaitan state Redux lintas halaman:',
      steps: {
        cmoTitle: '1. Jalankan Batch CMO (300 data)',
        cmoDesc: 'Picu simulasi endpoint on-demand dan tinjau ringkasan hasilnya.',
        cmoCta: 'Jalankan sekarang',
        correctTitle: '2. Koreksi Data dengan Alasan',
        correctDesc: 'Ubah kuantitas/status dengan aktor dan alasan wajib beserta pratinjau diff.',
        correctCta: 'Buka tabel koreksi',
        logTitle: '3. Atur Logging Audit Per Menu',
        logDesc: 'Ubah status Aktif (Y) / Nonaktif (N) per menu dan amati efeknya pada log audit.',
        logCta: 'Buka pengaturan log',
      },
      kpis: {
        pendingBatch: 'Data CMO Menunggu',
        pendingBatchSub: 'Siap diproses batch',
        processedBatchSub: 'Diproses pada sesi ini',
        correctedRecords: 'Data Disesuaikan',
        correctedRecordsSub: 'Berstatus Disesuaikan',
        activeMenus: 'Menu Log Aktif',
        activeMenusSub: 'Modul inti & direktori',
        auditEvents: 'Aktivitas Log Audit',
        auditEventsSub: 'Tercatat pada sesi ini',
      },
      cmoPanel: {
        title: 'Pratinjau Pemrosesan Batch CMO',
        subtitle:
          'Bandingkan loop latar belakang manual lama dengan endpoint on-demand pada 300 data tiruan (istilah CMO tetap tidak diperluas).',
        modeLabel: 'Mode Eksekusi',
        modeEndpoint: 'Endpoint On-Demand (~5–10 dtk, dilaporkan)',
        modeLegacy: 'Loop Manual Lama (~30 mnt, dilaporkan)',
        triggeredByLabel: 'Dipicu Oleh',
        runButton: 'Jalankan Batch CMO',
        runningLabel: 'Mensimulasikan eksekusi batch...',
        matchingRecords: 'Data tabel sesuai filter',
        lastRunLabel: 'Terakhir dijalankan',
        notRunYet: 'Belum dijalankan dalam simulasi ini',
        loggingStateOn: 'Kanal audit CMO: Aktif (Y)',
        loggingStateOff: 'Kanal audit CMO: Nonaktif (N) — eksekusi tidak dicatat',
        modalTitle: 'Ringkasan Eksekusi Batch CMO',
        modalSubtitle: 'Hasil simulasi sisi klien (tanpa memanggil database langsung)',
        modalProcessed: 'Data Diproses',
        modalMode: 'Mode Eksekusi',
        modalDuration: 'Durasi Dilaporkan',
        modalAudit: 'Hasil Log Audit',
        modalAuditWritten: 'Tercatat pada penampil Log Audit.',
        modalAuditSkipped: 'Dilewati karena kanal CMO atau logging utama sedang Nonaktif (N).',
      },
      recentActivity: {
        title: 'Aktivitas Audit Terbaru',
        subtitle: 'Aliran langsung koreksi, pembuatan data, dan eksekusi batch CMO dari state Redux.',
        empty: 'Belum ada entri log audit untuk kondisi saat ini.',
        viewAllLogs: 'Buka Pengaturan Log Audit',
        goToCorrection: 'Konsol Koreksi Data',
        readCaseStudy: 'Baca Studi Kasus & Diagram',
      },
    },
    correctionPage: {
      title: 'Konsol Koreksi Data & Batch',
      subtitle:
        'Saring data operasional, terapkan koreksi tervalidasi dengan pratinjau diff sebelum/sesudah, tambah entri baru, atau jalankan batch CMO 300 data.',
      createButton: 'Buat Data',
      runCmoButton: 'Jalankan Batch CMO (300)',
      undoButton: 'Batalkan Aksi Terakhir',
      tableColumns: {
        id: 'ID Data',
        batch: 'Kode Batch',
        zone: 'Zona Fasilitas',
        type: 'Jenis Data',
        quantity: 'Kuantitas',
        status: 'Status',
        updatedAt: 'Diperbarui Pada',
        updatedBy: 'Diperbarui Oleh',
        action: 'Aksi',
      },
      correctBtn: 'Koreksi',
      drawerTitle: 'Koreksi Data Operasional',
      drawerLoggingOn: 'Logging audit Aktif (Y) — perubahan ini akan menulis entri audit.',
      drawerLoggingOff:
        'Logging audit Nonaktif (N) — pembaruan state akan melewati log audit.',
      diffTitle: 'Pratinjau Sebelum / Sesudah',
      diffEmpty: 'Ubah salah satu kolom di bawah untuk melihat ringkasan perubahan.',
      beforeLabel: 'Sebelum',
      afterLabel: 'Sesudah',
      fields: {
        zone: 'Zona Fasilitas',
        quantity: 'Kuantitas',
        state: 'Status Proses',
        note: 'Catatan Referensi',
        changedBy: 'Diubah Oleh',
        reason: 'Alasan Koreksi',
        batchCode: 'Kode Batch',
        recordType: 'Jenis Data',
        createdBy: 'Dibuat Oleh',
      },
      placeholders: {
        changedBy: 'mis. ops.reviewer',
        reason: 'Jelaskan alasan mengapa data ini dikoreksi',
        batchCode: 'mis. BATCH-G15',
        createdBy: 'mis. entry.clerk',
        note: 'Catatan operasional opsional',
      },
      validation: {
        changedByRequired: 'Diubah Oleh wajib diisi sebelum menyimpan koreksi.',
        reasonRequired: 'Alasan wajib diisi sebelum menyimpan koreksi.',
        quantityPositive: 'Kuantitas harus berupa angka positif.',
        batchRequired: 'Kode Batch wajib diisi untuk membuat data.',
        createdByRequired: 'Dibuat Oleh wajib diisi untuk membuat data.',
        noChange: 'Ubah minimal satu nilai kolom sebelum menyimpan koreksi.',
      },
      submitCorrection: 'Terapkan Koreksi',
      createModalTitle: 'Buat Data Operasional',
      submitCreate: 'Buat Data',
    },
    logSettingsPage: {
      title: 'Pengaturan Log Audit',
      subtitle:
        'Kelola pencatatan audit per menu (pola direktori `nama_menu`) dengan switch Aktif (Y) / Nonaktif (N) yang terhubung langsung ke simulasi Redux.',
      masterTitle: 'Logging Utama Per Menu',
      masterDesc:
        'Mematikan switch ini akan menjeda penulisan log audit pada seluruh alur kerja tanpa menghentikan pembaruan data.',
      couplingBannerTitle: 'Keterkaitan State Langsung Aktif',
      couplingBannerDesc:
        'Mengubah status CMO Batch, Data Correction, atau Data Creation secara langsung menentukan apakah aksi di Dasbor dan Koreksi Data menulis entri audit.',
      filterCategory: 'Kategori',
      filterStatus: 'Status Log',
      columns: {
        menuName: 'Nama Menu (nama_menu)',
        code: 'Kode Modul',
        category: 'Kategori',
        status: 'Status',
        coupling: 'Keterkaitan Simulasi',
        events: 'Log Tercatat',
        toggle: 'Switch Log',
        inspect: 'Log',
      },
      coupledBadge: 'Terhubung langsung',
      mockConfigBadge: 'Konfigurasi tiruan',
      viewerTitle: 'Penampil Log Audit Langsung',
      viewerSubtitle: 'Saring entri tercatat per modul dan periksa diff per kolom.',
      drawerTitle: 'Log Audit Modul',
      emptyLogs: 'Belum ada entri log audit yang tercatat untuk filter ini.',
      filterAllModules: 'Semua Modul',
    },
    caseStudyPage: {
      eyebrow: 'Proyek 01 · Studi Kasus Tersanitasi',
      tabs: {
        overview: 'Ringkasan & Konteks',
        diagrams: 'Diagram Arsitektur',
        decisions: 'Keputusan & Kode',
        metrics: 'Metrik & Pelajaran',
      },
      overviewHeading: 'Ringkasan',
      contextHeading: 'Konteks Bisnis',
      problemsHeading: 'Masalah Utama',
      challengesHeading: 'Tantangan Teknis',
      responsibilitiesHeading: 'Tanggung Jawab Saya',
      approachHeading: 'Pendekatan Solusi',
      diagramsHeading: 'Diagram Arsitektur',
      decisionsHeading: 'Keputusan Teknis Penting',
      alternativesLabel: 'Alternatif yang dipertimbangkan',
      whyLabel: 'Alasan pemilihan',
      tradeOffLabel: 'Konsekuensi / trade-off',
      highlightsHeading: 'Sorotan Implementasi',
      metricsHeading: 'Hasil & Metrik',
      metricsSub:
        'Angka yang dilaporkan selalu menampilkan keterangan statusnya. Angka yang belum terverifikasi atau tidak diketahui disembunyikan.',
      verifiedLabel: 'terverifikasi',
      limitationsHeading: 'Batasan',
      learnedHeading: 'Yang Saya Pelajari',
      atAGlanceHeading: 'Sekilas Proyek',
      categoriesLabel: 'Kategori',
      caseStudyStackLabel: 'Stack Studi Kasus (Generik)',
      simStackLabel: 'Stack Simulasi Interaktif',
      availabilityLabel: 'Ketersediaan',
      confidentialLabel: 'Catatan Kerahasiaan',
    },
    footer: {
      disclaimer:
        'Simulasi interaktif sisi klien menggunakan data tiruan (state Redux, tanpa database). Bukan data produksi.',
      openInNewTab: 'terbuka di tab baru',
      copyEmail: 'Salin email',
      copiedEmail: 'Tersalin',
    },
  },
};

export function getCaseStudy(locale: Locale): CaseStudyData {
  return locale === 'id' ? project01Id : project01;
}

export function getMonthOptions(locale: Locale): Array<{ value: string; label: string }> {
  const namesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const namesId = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const names = locale === 'id' ? namesId : namesEn;
  return [
    { value: 'ALL', label: locale === 'id' ? 'Semua Bulan' : 'All Months' },
    ...names.map((label, idx) => ({
      value: String(idx + 1).padStart(2, '0'),
      label,
    })),
  ];
}

export function formatNowTimestamp(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}
