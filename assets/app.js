/* PNC Legal Pty Ltd t/a Park & Co Lawyers · GSM Points (189·190·491 Schedule 6D) & 8-State Nomination Navigator */
(function () {
  "use strict";

  const DEFAULT_SOURCES = [{"id": "migration_regs_sch6d", "category": "Federal Legislation", "name_ko": "Migration Regulations 1994 · Schedule 6D (General Points Test 189/190/491) & LIN 19/210", "name_en": "Migration Regulations 1994 · Schedule 6D (General Points Test) & Pool/Pass Mark 65 (LIN 19/210)", "authority": "Federal Register of Legislation", "url": "https://www.legislation.gov.au/F1996B03551/latest/text", "method": "FRL Compilation Store (meta.json + clauses.jsonl)", "cadence": "Monthly", "tracks": "Part 6D.1–6D.13 points items, 6D51 20-pt combined employment cap, 190 (+5 pts) & 491 (+15 pts)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "f0415ca343d81374", "content_length": 3582494, "live_method": "frl-legis-store-c293-F2026C01242", "compilation": "293", "register_id": "F2026C01242", "effective_start": "2026-11-13", "clause_count": 2602}, {"id": "dha_189_190_491_vac", "category": "DHA Pricing API", "name_ko": "이민성 기술이민 비자 신청비 (GetPriceList · 189 $6,135 · 190/491 $6,140 · 191 $630)", "name_en": "Home Affairs Live Visa Pricing API (GetPriceList · 189 $6,135 · 190/491 $6,140 · 191 $630)", "authority": "Department of Home Affairs", "url": "https://immi.homeaffairs.gov.au/_layouts/15/api/data.aspx/GetPriceList", "method": "JSON POST API", "cadence": "Monthly (1 July Indexation)", "tracks": "189 Base $6,135 (18+ $3,070, <18 $1,540); 190/491 Base $6,140 (18+ $3,070, <18 $1,535); 191 PR Base $630 (18+ $315, <18 $160)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "9747d61f560c16c1", "content_length": 248848, "live_method": "dha-json-api-post"}, {"id": "dha_subclass_191_pr", "category": "Federal PR Pathway", "name_ko": "Subclass 191 (Permanent Residence · Skilled Regional) 영주권 전환 요건 (Sch 1 item 1139(3)(c) · cl 191.221 / 191.222)", "name_en": "Subclass 191 (Permanent Residence · Skilled Regional) Criteria (Sch 1 item 1139(3)(c) · cl 191.221 / 191.222)", "authority": "Department of Home Affairs", "url": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191", "method": "SharePoint PageSchemaHiddenField JSON", "cadence": "Monthly", "tracks": "3 yrs on 491/494, 3 ATO NOAs, $0 minimum taxable income requirement (no $53,900 threshold), Condition 8579 compliance", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "89c65d3c3519b88b", "content_length": 1309402, "live_method": "https-direct-live"}, {"id": "dha_skillselect_rounds", "category": "SkillSelect Rounds", "name_ko": "SkillSelect 초청 라운드 직군별 컷오프(158개 직군) 및 주정부 노미네이션 연간 쿼터(20,350석)", "name_en": "SkillSelect Invitation Round Cut-Offs (158 Occupations) & State Nomination Allocations (20,350 Places)", "authority": "Department of Home Affairs", "url": "https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/invitation-rounds", "method": "PageSchemaHiddenField HTML Table Parser", "cadence": "Weekly", "tracks": "158 occupation minimum scores invited, tie-break dates, and 8-state 190/491 YTD nominations vs 20,350 quota", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "d30b9c2e7aaaddb5", "content_length": 1365287, "live_method": "https-direct-live"}, {"id": "qld_migration", "category": "QLD State Nomination", "name_ko": "퀸즐랜드 주정부 노미네이션 (Migration Queensland · 2026–27 SNMP · 주 20h+ · 190 9개월/491 6개월 · 졸업생·건설우대)", "name_en": "Migration Queensland (2026–27 SNMP · 190/491 ≥20h/wk, Graduates, Construction & SBO Rules)", "authority": "Migration Queensland", "url": "https://www.migration.qld.gov.au/visa-options/skilled-visas", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "2026-27 SNMP published 30 Oct 2026 (ROIs opened 6 Nov 2026), ≥20 paid hrs/wk, 2025-26 ATO NOA required onshore, Fee $630.30/$573, QSOL 209 onshore / 97 offshore", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "af712f7565c12b2e", "content_length": 10837, "live_method": "insane-search-waf-bypass"}, {"id": "nsw_migration", "category": "NSW State Nomination", "name_ko": "뉴사우스웨일스 주정부 노미네이션 (Investment NSW · 190 및 491 Pathway 1·2·3)", "name_en": "Investment NSW (Subclass 190 & Subclass 491 Pathways 1, 2 & 3 Regional Graduate)", "authority": "Investment NSW", "url": "https://www.nsw.gov.au/visas-and-migration/skilled-visas", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "Fee $346.50/$315, 190 6m residency, 491 Path 1 (6m regional work @ TSMIT/CSIT), Path 2 (EOI invite 3m), Path 3 (Regional NSW Graduate 0m work)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "c68470c88d2f22c3", "content_length": 160349, "live_method": "https-direct-live"}, {"id": "vic_migration", "category": "VIC State Nomination", "name_ko": "빅토리아 주정부 노미네이션 (Live in Melbourne · ROI · 빅토리아 숙련 연봉 평가 · 지방 491)", "name_en": "Live in Melbourne (VIC 190/491 ROI, Victorian Points Test & Onshore Skilled Earnings)", "authority": "Live in Melbourne (Victorian Government)", "url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "ROI ($66) + Nomination ($198), Victorian skilled earnings assessment (ANZSCO 1-3), Onshore 491 requires Regional VIC residence & skilled work", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "c41e6e4aada704ea", "content_length": 22772, "live_method": "insane-search-waf-bypass"}, {"id": "wa_migration", "category": "WA State Nomination", "name_ko": "서호주 주정부 노미네이션 (Migration WA · 신청비 $0 · 졸업생 무경력 · 491 고용계약 면제)", "name_en": "Migration WA (WASMOL Sch 1/2 & Graduate Stream · $0 Fee, Contract Waivers)", "authority": "Migration WA", "url": "https://migration.wa.gov.au/our-services-support/state-nominated-migration-program", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "$0 fee, No ROI, WA residents prioritized, 190 6m contract (waived for Construction & WA Graduates), 491 requires NO employment contract", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "d338866629084c05", "content_length": 347343, "live_method": "https-direct-live"}, {"id": "sa_migration", "category": "SA State Nomination", "name_ko": "남호주 주정부 노미네이션 (Move to South Australia · SA 취업 · SA 졸업생 · 외곽지방 · 해외)", "name_en": "Skilled & Business Migration SA (Onshore ROI, SA Graduates, Outer Regional SA & Offshore)", "authority": "Department of State Development SA", "url": "https://www.migration.sa.gov.au/visa-options/skilled-visas", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "Fee $394, Onshore ROI ($0), 190 (6-12m @ 30h/wk), 491 (6m @ 20h/wk), SA Graduates (75% SA study), Outer Regional SA (9m/6m)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "97f213445293cdc6", "content_length": 218811, "live_method": "https-direct-live"}, {"id": "tas_migration", "category": "TAS State Nomination", "name_ko": "태즈메이니아 주정부 노미네이션 (Migration Tasmania Gateway · Gold/Green/Orange Pass 6대 경로)", "name_en": "Migration Tasmania Gateway (Gold/Green/Orange-Plus/Orange Pass & 6 Pathways)", "authority": "Migration Tasmania", "url": "https://www.migration.tas.gov.au/skilled_migration", "method": "State Portal HTML Parser", "cadence": "Weekly", "tracks": "Fee $425.70, TSE (190: 6/9/15m @ 20h/wk; 491: 6m), TSG Graduate (190: 2yr study; 491: 1yr study, 0m work required), TER (3yr/2yr)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "9b99e19295d157ef", "content_length": 25392, "live_method": "https-direct-live"}, {"id": "act_migration", "category": "ACT Territory Nomination", "name_ko": "호주 수도준주 노미네이션 (Canberra Matrix · 190 6개월/26주 · 491 3개월/13주 · 박사/482/SBO 특례)", "name_en": "ACT Canberra Matrix (Resident 190 26/30 wks · 491 3m/13 wks · PhD, SBO & 482 Streams)", "authority": "ACT Government Migration", "url": "https://www.act.gov.au/migration/skilled-migrants", "method": "Territory Portal HTML Parser", "cadence": "Weekly", "tracks": "Matrix Fee $27.50 + Nom Fee $357.50, 190 (6m res + 30h/wk 26/30w + Proficient Eng unless SL3-5/Chef), 491 (3m res + 15h/wk 13/15w), ACT PhD $0 fee", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "a5c5e2a8b1b273a9", "content_length": 40347, "live_method": "https-direct-live"}, {"id": "nt_migration", "category": "NT Territory Nomination", "name_ko": "노던준주 노미네이션 (MigrationNT · 직접 신청 $300 · NT 졸업생 · 6개월 거주/풀타임 · 해외 491)", "name_en": "MigrationNT (Direct Application $300 · NT Graduates, 6m Full-Time Resident & Offshore 491)", "authority": "MigrationNT", "url": "https://theterritory.com.au/migrate/migrate-to-work/northern-territory-government-visa-nomination", "method": "Territory Portal HTML Parser", "cadence": "Weekly", "tracks": "Fee $300, No ROI pool (direct application), Onshore non-grad 6m res + 6m full-time (35h/wk) + 12m offer, Offshore 491 (Priority/Family/Job Offer)", "status": "verified_ok", "freshness": "live_verified", "http_status": 200, "last_checked": "2026-11-30T07:45:51+10:00", "last_verified_ok": "2026-11-30T07:45:51+10:00", "sha256_prefix": "c998d2fd40064ea2", "content_length": 36306, "live_method": "insane-search-waf-bypass"}];
  const DEFAULT_SKILLSELECT_DATA = {"status": "verified_ok", "http_status": 200, "bytes": 1361967, "sha256": "1bfc261ea5dcedb624e24612a8c054350c74a1ab7e76f98c9f7091f73d3efccf", "sha256_prefix": "1bfc261ea5dcedb6", "latest_round_date": "15 October 2026", "round_summary": [{"subclass": "Skilled Independent visa (subclass 189)", "total_invited": "20,000", "tie_break_date": "N/A"}], "occupation_count": 158, "occupation_cutoffs": [{"occupation": "Actuary", "min_score_189": 85, "min_score_491_fs": "03/09/2026"}, {"occupation": "Agricultural Consultant", "min_score_189": 80, "min_score_491_fs": "03/09/2026"}, {"occupation": "Agricultural Scientist", "min_score_189": 80, "min_score_491_fs": "04/09/2026"}, {"occupation": "Airconditioning and Mechanical Services Plumber", "min_score_189": 65, "min_score_491_fs": "19/09/2026"}, {"occupation": "Airconditioning and Refrigeration Mechanic", "min_score_189": 65, "min_score_491_fs": "08/10/2026"}, {"occupation": "Architect", "min_score_189": 85, "min_score_491_fs": "06/08/2026"}, {"occupation": "Arts Administrator or Manager", "min_score_189": 65, "min_score_491_fs": "01/10/2026"}, {"occupation": "Audiologist", "min_score_189": 70, "min_score_491_fs": "29/10/2025"}, {"occupation": "Automotive Electrician", "min_score_189": 65, "min_score_491_fs": "10/10/2026"}, {"occupation": "Barrister", "min_score_189": 70, "min_score_491_fs": "27/03/2026"}, {"occupation": "Biotechnologist", "min_score_189": 90, "min_score_491_fs": "09/02/2026"}, {"occupation": "Boat Builder and Repairer", "min_score_189": 65, "min_score_491_fs": "13/08/2026"}, {"occupation": "Bricklayer", "min_score_189": 65, "min_score_491_fs": "17/09/2026"}, {"occupation": "Cabinetmaker", "min_score_189": 65, "min_score_491_fs": "14/10/2026"}, {"occupation": "Cardiologist", "min_score_189": 75, "min_score_491_fs": "14/10/2026"}, {"occupation": "Carpenter", "min_score_189": 65, "min_score_491_fs": "21/09/2026"}, {"occupation": "Carpenter and Joiner", "min_score_189": 65, "min_score_491_fs": "15/09/2026"}, {"occupation": "Cartographer", "min_score_189": 85, "min_score_491_fs": "25/03/2026"}, {"occupation": "Chemical Engineer", "min_score_189": 85, "min_score_491_fs": "10/07/2026"}, {"occupation": "Chemist", "min_score_189": 80, "min_score_491_fs": "01/01/2026"}, {"occupation": "Child Care Centre Manager", "min_score_189": 85, "min_score_491_fs": "14/10/2026"}, {"occupation": "Chiropractor", "min_score_189": 80, "min_score_491_fs": "04/09/2026"}, {"occupation": "Clinical Psychologist", "min_score_189": 90, "min_score_491_fs": "28/09/2026"}, {"occupation": "Conservator", "min_score_189": 90, "min_score_491_fs": "16/09/2026"}, {"occupation": "Construction Project Manager", "min_score_189": 80, "min_score_491_fs": "04/09/2026"}, {"occupation": "Dancer or Choreographer", "min_score_189": 65, "min_score_491_fs": "07/07/2026"}, {"occupation": "Dermatologist", "min_score_189": 85, "min_score_491_fs": "03/04/2026"}, {"occupation": "Diagnostic and Interventional Radiologist", "min_score_189": 75, "min_score_491_fs": "27/09/2026"}, {"occupation": "Drainer", "min_score_189": 65, "min_score_491_fs": "15/07/2026"}, {"occupation": "Early Childhood (Pre-primary School) Teacher", "min_score_189": 90, "min_score_491_fs": "22/07/2026"}, {"occupation": "Economist", "min_score_189": 65, "min_score_491_fs": "15/10/2026"}, {"occupation": "Educational Psychologist", "min_score_189": 65, "min_score_491_fs": "15/10/2026"}, {"occupation": "Electrical Engineering Draftsperson", "min_score_189": 65, "min_score_491_fs": "15/10/2026"}, {"occupation": "Electrical Engineering Technician", "min_score_189": 65, "min_score_491_fs": "29/09/2026"}, {"occupation": "Electrician (General)", "min_score_189": 65, "min_score_491_fs": "18/09/2026"}, {"occupation": "Electrician (Special Class)", "min_score_189": 65, "min_score_491_fs": "19/02/2026"}, {"occupation": "Electronic Equipment Trades Worker", "min_score_189": 65, "min_score_491_fs": "13/10/2026"}, {"occupation": "Electronic Instrument Trades Worker (General)", "min_score_189": 65, "min_score_491_fs": "12/10/2026"}, {"occupation": "Electronic Instrument Trades Worker (Special Class)", "min_score_189": 65, "min_score_491_fs": "29/08/2026"}, {"occupation": "Electronics Engineer", "min_score_189": 95, "min_score_491_fs": "21/11/2025"}, {"occupation": "Emergency Medicine Specialist", "min_score_189": 70, "min_score_491_fs": "19/07/2025"}, {"occupation": "Endocrinologist", "min_score_189": 80, "min_score_491_fs": "06/03/2026"}, {"occupation": "Engineering Manager", "min_score_189": 80, "min_score_491_fs": "04/08/2026"}, {"occupation": "Environmental Consultant", "min_score_189": 65, "min_score_491_fs": "01/10/2026"}, {"occupation": "Environmental Manager", "min_score_189": 65, "min_score_491_fs": "13/10/2026"}, {"occupation": "Environmental Research Scientist", "min_score_189": 65, "min_score_491_fs": "06/10/2026"}, {"occupation": "Environmental Scientists nec", "min_score_189": 65, "min_score_491_fs": "13/10/2026"}, {"occupation": "Fibrous Plasterer", "min_score_189": 65, "min_score_491_fs": "04/08/2026"}, {"occupation": "Fitter (General)", "min_score_189": 80, "min_score_491_fs": "12/08/2026"}, {"occupation": "Fitter-Welder", "min_score_189": 80, "min_score_491_fs": "13/08/2026"}, {"occupation": "Food Technologist", "min_score_189": 80, "min_score_491_fs": "20/12/2025"}, {"occupation": "Footballer", "min_score_189": 70, "min_score_491_fs": "28/05/2026"}, {"occupation": "Forester", "min_score_189": 80, "min_score_491_fs": "01/07/2026"}, {"occupation": "Gasfitter", "min_score_189": 70, "min_score_491_fs": "29/09/2026"}, {"occupation": "Gastroenterologist", "min_score_189": 75, "min_score_491_fs": "16/04/2026"}, {"occupation": "General Practitioner", "min_score_189": 70, "min_score_491_fs": "18/11/2025"}, {"occupation": "Geophysicist", "min_score_189": 80, "min_score_491_fs": "28/08/2026"}, {"occupation": "Glazier", "min_score_189": 65, "min_score_491_fs": "10/09/2026"}, {"occupation": "Horse Trainer", "min_score_189": 65, "min_score_491_fs": "28/09/2026"}, {"occupation": "Hydrogeologist", "min_score_189": 80, "min_score_491_fs": "16/08/2026"}, {"occupation": "ICT Security Specialist", "min_score_189": 100, "min_score_491_fs": "08/11/2024"}, {"occupation": "Intensive Care Specialist", "min_score_189": 75, "min_score_491_fs": "23/12/2025"}, {"occupation": "Joiner", "min_score_189": 65, "min_score_491_fs": "21/08/2026"}, {"occupation": "Land Economist", "min_score_189": 65, "min_score_491_fs": "12/09/2026"}, {"occupation": "Landscape Architect", "min_score_189": 85, "min_score_491_fs": "28/07/2026"}, {"occupation": "Life Scientist (General)", "min_score_189": 90, "min_score_491_fs": "22/01/2026"}, {"occupation": "Life Scientists nec", "min_score_189": 90, "min_score_491_fs": "03/02/2026"}, {"occupation": "Lift mechanic", "min_score_189": 80, "min_score_491_fs": "12/11/2025"}, {"occupation": "Locksmith", "min_score_189": 65, "min_score_491_fs": "09/10/2026"}, {"occupation": "Management Consultant", "min_score_189": 80, "min_score_491_fs": "07/09/2026"}, {"occupation": "Marine Biologist", "min_score_189": 95, "min_score_491_fs": "16/09/2026"}, {"occupation": "Materials Engineer", "min_score_189": 85, "min_score_491_fs": "16/05/2026"}, {"occupation": "Medical Diagnostic Radiographer", "min_score_189": 70, "min_score_491_fs": "20/11/2025"}, {"occupation": "Medical Laboratory Scientist", "min_score_189": 80, "min_score_491_fs": "31/08/2026"}, {"occupation": "Medical Oncologist", "min_score_189": 70, "min_score_491_fs": "26/08/2025"}, {"occupation": "Medical Practitioners nec", "min_score_189": 70, "min_score_491_fs": "20/11/2025"}, {"occupation": "Medical Radiation Therapist", "min_score_189": 75, "min_score_491_fs": "27/05/2026"}, {"occupation": "Metal Fabricator", "min_score_189": 80, "min_score_491_fs": "28/08/2026"}, {"occupation": "Metal Machinist (First Class)", "min_score_189": 80, "min_score_491_fs": "10/08/2026"}, {"occupation": "Metallurgist", "min_score_189": 80, "min_score_491_fs": "25/08/2026"}, {"occupation": "Meteorologist", "min_score_189": 85, "min_score_491_fs": "11/03/2026"}, {"occupation": "Microbiologist", "min_score_189": 90, "min_score_491_fs": "04/01/2026"}, {"occupation": "Midwife", "min_score_189": 70, "min_score_491_fs": "18/10/2025"}, {"occupation": "Mining Engineer (excluding Petroleum)", "min_score_189": 80, "min_score_491_fs": "25/08/2026"}, {"occupation": "Multimedia Specialist", "min_score_189": 90, "min_score_491_fs": "01/06/2026"}, {"occupation": "Music Director", "min_score_189": 70, "min_score_491_fs": "15/09/2026"}, {"occupation": "Musician (Instrumental)", "min_score_189": 65, "min_score_491_fs": "29/09/2026"}, {"occupation": "Natural and Physical Science Professionals nec", "min_score_189": 85, "min_score_491_fs": "06/09/2026"}, {"occupation": "Neurologist", "min_score_189": 75, "min_score_491_fs": "29/05/2026"}, {"occupation": "Neurosurgeon", "min_score_189": 85, "min_score_491_fs": "05/08/2026"}, {"occupation": "Nuclear Medicine Technologist", "min_score_189": 70, "min_score_491_fs": "15/02/2026"}, {"occupation": "Nurse Practitioner", "min_score_189": 70, "min_score_491_fs": "18/08/2025"}, {"occupation": "Nursing Clinical Director", "min_score_189": 75, "min_score_491_fs": "17/11/2025"}, {"occupation": "Obstetrician and Gynaecologist", "min_score_189": 70, "min_score_491_fs": "20/10/2025"}, {"occupation": "Ophthalmologist", "min_score_189": 80, "min_score_491_fs": "16/09/2026"}, {"occupation": "Optometrist", "min_score_189": 80, "min_score_491_fs": "24/08/2026"}, {"occupation": "Orthopaedic Surgeon", "min_score_189": 80, "min_score_491_fs": "10/08/2026"}, {"occupation": "Orthotist or Prosthetist", "min_score_189": 80, "min_score_491_fs": "07/04/2026"}, {"occupation": "Osteopath", "min_score_189": 80, "min_score_491_fs": "02/09/2026"}, {"occupation": "Other Spatial Scientist", "min_score_189": 80, "min_score_491_fs": "28/08/2026"}, {"occupation": "Paediatrician", "min_score_189": 70, "min_score_491_fs": "23/06/2026"}, {"occupation": "Painting Trades Worker", "min_score_189": 70, "min_score_491_fs": "01/07/2026"}, {"occupation": "Panelbeater", "min_score_189": 65, "min_score_491_fs": "13/10/2026"}, {"occupation": "Pathologist", "min_score_189": 70, "min_score_491_fs": "18/10/2026"}, {"occupation": "Petroleum Engineer", "min_score_189": 80, "min_score_491_fs": "17/08/2026"}, {"occupation": "Physicist", "min_score_189": 80, "min_score_491_fs": "28/08/2026"}, {"occupation": "Physiotherapist", "min_score_189": 70, "min_score_491_fs": "20/11/2025"}, {"occupation": "Plumber (General)", "min_score_189": 65, "min_score_491_fs": "11/06/2026"}, {"occupation": "Podiatrist", "min_score_189": 70, "min_score_491_fs": "15/03/2025"}, {"occupation": "Primary Health Organisation Manager", "min_score_189": 65, "min_score_491_fs": "14/10/2026"}, {"occupation": "Psychiatrist", "min_score_189": 70, "min_score_491_fs": "22/07/2025"}, {"occupation": "Psychologists nec", "min_score_189": 80, "min_score_491_fs": "15/08/2026"}, {"occupation": "Radiocommunications Technician", "min_score_189": 85, "min_score_491_fs": "31/01/2025"}, {"occupation": "Registered Nurse (Aged Care)", "min_score_189": 70, "min_score_491_fs": "20/11/2025"}, {"occupation": "Registered Nurse (Child and Family Health)", "min_score_189": 70, "min_score_491_fs": "21/08/2025"}, {"occupation": "Registered Nurse (Community Health)", "min_score_189": 70, "min_score_491_fs": "11/11/2025"}, {"occupation": "Registered Nurse (Critical Care and Emergency)", "min_score_189": 70, "min_score_491_fs": "18/11/2025"}, {"occupation": "Registered Nurse (Developmental Disability)", "min_score_189": 70, "min_score_491_fs": "10/04/2025"}, {"occupation": "Registered Nurse (Disability and Rehabilitation)", "min_score_189": 70, "min_score_491_fs": "26/08/2025"}, {"occupation": "Registered Nurse (Medical Practice)", "min_score_189": 70, "min_score_491_fs": "10/11/2025"}, {"occupation": "Registered Nurse (Medical)", "min_score_189": 70, "min_score_491_fs": "19/11/2025"}, {"occupation": "Registered Nurse (Mental Health)", "min_score_189": 70, "min_score_491_fs": "10/10/2025"}, {"occupation": "Registered Nurse (Paediatrics)", "min_score_189": 70, "min_score_491_fs": "19/11/2025"}, {"occupation": "Registered Nurse (Perioperative)", "min_score_189": 70, "min_score_491_fs": "19/11/2025"}, {"occupation": "Registered Nurse (Surgical)", "min_score_189": 70, "min_score_491_fs": "15/11/2025"}, {"occupation": "Registered Nurses nec", "min_score_189": 70, "min_score_491_fs": "19/11/2025"}, {"occupation": "Roof Plumber", "min_score_189": 65, "min_score_491_fs": "20/09/2026"}, {"occupation": "Secondary School Teacher", "min_score_189": 80, "min_score_491_fs": "04/09/2026"}, {"occupation": "Sheetmetal Trades Worker", "min_score_189": 65, "min_score_491_fs": "12/08/2026"}, {"occupation": "Shipwright", "min_score_189": 65, "min_score_491_fs": "16/09/2025"}, {"occupation": "Social Worker", "min_score_189": 80, "min_score_491_fs": "03/09/2026"}, {"occupation": "Solicitor", "min_score_189": 65, "min_score_491_fs": "15/10/2026"}, {"occupation": "Solid Plasterer", "min_score_189": 65, "min_score_491_fs": "18/09/2026"}, {"occupation": "Sonographer", "min_score_189": 75, "min_score_491_fs": "29/09/2026"}, {"occupation": "Special Education Teachers nec", "min_score_189": 80, "min_score_491_fs": "21/07/2026"}, {"occupation": "Special Needs Teacher", "min_score_189": 80, "min_score_491_fs": "22/08/2026"}, {"occupation": "Specialist Physician (General Medicine)", "min_score_189": 75, "min_score_491_fs": "21/09/2026"}, {"occupation": "Specialist Physicians nec", "min_score_189": 85, "min_score_491_fs": "19/09/2026"}, {"occupation": "Speech Pathologist", "min_score_189": 70, "min_score_491_fs": "29/10/2025"}, {"occupation": "Statistician", "min_score_189": 85, "min_score_491_fs": "02/09/2026"}, {"occupation": "Stonemason", "min_score_189": 65, "min_score_491_fs": "15/09/2026"}, {"occupation": "Surgeon (General)", "min_score_189": 90, "min_score_491_fs": "12/09/2026"}, {"occupation": "Surveyor", "min_score_189": 80, "min_score_491_fs": "15/09/2025"}, {"occupation": "Technical Cable Jointer", "min_score_189": 70, "min_score_491_fs": "19/08/2026"}, {"occupation": "Telecommunications Engineer", "min_score_189": 85, "min_score_491_fs": "14/10/2026"}, {"occupation": "Telecommunications Field Engineer", "min_score_189": 85, "min_score_491_fs": "11/10/2026"}, {"occupation": "Telecommunications Network Engineer", "min_score_189": 85, "min_score_491_fs": "06/10/2026"}, {"occupation": "Telecommunications Network Planner", "min_score_189": 85, "min_score_491_fs": "11/10/2026"}, {"occupation": "Telecommunications Technical Officer or Technologist", "min_score_189": 85, "min_score_491_fs": "14/10/2026"}, {"occupation": "Tennis Coach", "min_score_189": 65, "min_score_491_fs": "01/12/2025"}, {"occupation": "University Lecturer", "min_score_189": 90, "min_score_491_fs": "14/07/2026"}, {"occupation": "Urologist", "min_score_189": 100, "min_score_491_fs": "04/06/2026"}, {"occupation": "Valuer", "min_score_189": 65, "min_score_491_fs": "10/10/2026"}, {"occupation": "Veterinarian", "min_score_189": 80, "min_score_491_fs": "02/09/2026"}, {"occupation": "Wall and Floor Tiler", "min_score_189": 65, "min_score_491_fs": "19/09/2026"}, {"occupation": "Welder (First Class)", "min_score_189": 80, "min_score_491_fs": "01/09/2026"}, {"occupation": "Welfare Centre Manager", "min_score_189": 65, "min_score_491_fs": "28/09/2026"}, {"occupation": "Zoologist", "min_score_189": 95, "min_score_491_fs": "23/07/2026"}], "national_state_quota": {"total_190": 12850, "total_491": 7500, "combined_total": 20350}, "state_allocations": [{"state": "NSW", "quota_190": 2100, "quota_491": 1500, "total_quota": 3600, "ytd_190": "11", "ytd_491": "0", "round_model": "EOI Target Sectors (190/491 Path 2) + Direct Application (491 Path 1 & 3)", "min_cutoff_note_ko": "190: 건설·의료·디지털 75~95점 / 491 Path 1·3: 65점+ 직접 신청", "min_cutoff_note_en": "190: Priority sectors 75–95 pts / 491 Path 1 & 3: Direct apply from 65 pts"}, {"state": "VIC", "quota_190": 2700, "quota_491": 700, "total_quota": 3400, "ytd_190": "0", "ytd_491": "0", "round_model": "Live in Melbourne ROI (Ranked by Onshore Skilled Earnings & Priority Sectors)", "min_cutoff_note_ko": "190 온쇼어: 연봉($90k~$120k+) + 의료·교육·건설 우선 / 491: 지방 VIC 재직 필수", "min_cutoff_note_en": "190 Onshore: Ranked by skilled earnings ($90k+) & Healthcare/Teaching/Construction"}, {"state": "WA", "quota_190": 2000, "quota_491": 1400, "total_quota": 3400, "ytd_190": "17", "ytd_491": "120", "round_model": "Monthly Direct EOI Invitation (WA Residents Ranked #1, $0 Fee)", "min_cutoff_note_ko": "건설·기능직 65~75점 / 의료·교육 75~85점 / WA 졸업생 75~90점 (신청비 $0)", "min_cutoff_note_en": "Building & Construction 65–75 pts / Healthcare & Teaching 75–85 pts / WA Grads 75–90 pts"}, {"state": "QLD", "quota_190": 1850, "quota_491": 650, "total_quota": 2500, "ytd_190": "7", "ytd_491": "<5", "round_model": "Migration Queensland ROI (2026–27 ROIs Open 6 Nov 2026 · ≥20h/wk)", "min_cutoff_note_ko": "건설 3개월(65~75점) / 일반·졸업생 온쇼어(190 9개월·491 6개월, 주 20시간+ · 2025–26 NOA 필수)", "min_cutoff_note_en": "Construction 3m (65–75 pts) / Onshore Skilled & Grad (9m/6m ≥20h/wk, 2025–26 NOA required)"}, {"state": "SA", "quota_190": 1350, "quota_491": 900, "total_quota": 2250, "ytd_190": "0", "ytd_491": "0", "round_model": "SA Onshore ROI + Monthly Offshore EOI Rounds (464 Occupations)", "min_cutoff_note_ko": "온쇼어 SA 취업·졸업생 65~80점 / 오프쇼어 EOI 최소 65~85점 (직군별 상이)", "min_cutoff_note_en": "Onshore SA Employment & Graduates 65–80 pts / Offshore EOI min 65–85 pts"}, {"state": "TAS", "quota_190": 1100, "quota_491": 750, "total_quota": 1850, "ytd_190": "271", "ytd_491": "96", "round_model": "Migration Tasmania Gateway (Gold / Green / Orange-Plus / Orange Pass)", "min_cutoff_note_ko": "Gold Pass 즉시 초청 / Green Pass 8주 내 초청 / Orange-Plus 우선속성 갯수 순", "min_cutoff_note_en": "Gold Pass immediate / Green Pass within 8 wks / Orange-Plus ranked by attributes"}, {"state": "NT", "quota_190": 950, "quota_491": 800, "total_quota": 1750, "ytd_190": "188", "ytd_491": "208", "round_model": "Direct Application via MigrationNT Portal (Criteria-Based, Non-Points Ranked)", "min_cutoff_note_ko": "Schedule 6D 65점 충족 + NT 6개월 풀타임 재직(또는 NT 2년 졸업생) 시 직접 승인", "min_cutoff_note_en": "Schedule 6D 65 pts + 6m full-time NT work (or 2yr NT Graduate) via direct portal"}, {"state": "ACT", "quota_190": 800, "quota_491": 800, "total_quota": 1600, "ytd_190": "<5", "ytd_491": "<5", "round_model": "ACT Canberra Matrix Ranking + ACT PhD Streamlined ($0 Fee, Auto-Invite)", "min_cutoff_note_ko": "Canberra Matrix 자체 점수(직군별 65~115 Matrix pts) / ACT 박사(PhD) 무점수 즉시 초청", "min_cutoff_note_en": "Canberra Matrix occupation cut-offs (65–115 Matrix pts) / ACT PhD streamlined"}]};

  const DEFAULT_PROGRAM_STATUS = {"schema_version": "2026-10-28.1", "generated_at": "2026-11-30T07:45:51+10:00", "as_at_date": "2026-11-30", "dama_navigator_url": "https://changa9090.github.io/parkco-dama-navigator/", "dama_link_ko": "DAMA 일정·직종·완화 기준은 DAMA 네비게이터에서 확인하세요.", "dama_link_en": "For DAMA deadlines, occupations, and concessions, see the DAMA Navigator.", "records": [{"id": "nsw_190", "source_id": "nsw_190", "jurisdiction": "NSW", "subclass": "190", "program_year": null, "program_year_source": "unsaid", "badge": "unsaid", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "이 조회에서 2026–27 개방·마감 문장은 없음. 직접 신청 불가(초청 전용 · 초청 유효 14일, 연장 불가).", "summary_en": "No 2026–27 open/closed banner on page. Direct application is not permitted (invitation-only; 14-day non-extendable window).", "quote": "You cannot directly apply for NSW nomination.", "secondary_quote": "Your invitation to apply will be valid for 14 days only. When you apply, you need to provide valid documents to substantiate every claim made in your EOI. This 14-day window will not be extended.", "source_url": "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-nominated-visa-subclass-190", "source_title": "NSW Skilled Nominated visa (subclass 190)", "retrieved_on": "2026-11-18", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "b9b39fb72d63326dc195fae576ad5059eefb1012ac4d1b0b8cce83ec3e197924", "gaps_ko": ["2026–27 배정 자리 수 미기재", "접수 개시·마감 문장 없음", "주 정부 수수료 미기재"], "history": [], "consecutive_failures": 0}, {"id": "nsw_491", "source_id": "nsw_491", "jurisdiction": "NSW", "subclass": "491", "program_year": null, "program_year_source": "unsaid", "badge": "closed", "places": null, "places_quote": "", "places_claim_state": "absent", "pathway_1_status": "Currently Closed", "summary_ko": "현재 프로그램 연도(연도 숫자 미표기) 신청 마감 · 배정 자리 전량 소진. Pathway 1 상태: Currently Closed.", "summary_en": "Applications closed for the current program year (year number unstated; places fully allocated). Pathway 1: Currently Closed.", "quote": "applications are now closed for the current program year, as all available nomination places have been fully allocated.", "secondary_quote": "Apply For Nomination: Currently Closed.", "source_url": "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-work-regional-visa-subclass-491", "source_title": "NSW Skilled Work Regional visa (subclass 491)", "retrieved_on": "2026-11-18", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "23e8f0d43f95f4a3ad2f0bd9c23e0b372a8bacd0e9962ad5e1d3b24585cf2faa", "gaps_ko": ["프로그램 연도 숫자 미표기(current program year)", "배정 자리 수 미기재", "수수료 미기재"], "history": [], "consecutive_failures": 0}, {"id": "vic_190", "source_id": "vic_prog", "jurisdiction": "VIC", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "badge": "open", "places": 900, "places_quote": "For 2026–27, Victoria has been provided with 900 nomination places for the Skilled Nominated visa (subclass 190).", "places_claim_state": "current", "summary_ko": "2026–27 ROI 접수 중. 주 페이지 발표 자리 900석 (ROI $60/GST 포함 $66, 노미 $180/$198).", "summary_en": "2026–27 ROIs open for subclass 190. State-published places: 900.", "quote": "For 2026–27, Victoria has been provided with 900 nomination places for the Skilled Nominated visa (subclass 190).", "secondary_quote": "Victoria’s 2026–27 skilled visa nomination program is now open for Registrations of Interest for the Skilled Nominated visa (subclass 190).", "source_url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/2026-27-skilled-visa-nomination-program", "source_title": "2026-27 Skilled visa nomination program", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "1b2b1888880dcd1c61186b291c6a53f70c3003f90ae81442cdd0390236ced577", "gaps_ko": [], "history": [], "consecutive_failures": 1}, {"id": "vic_491", "source_id": "vic_prog", "jurisdiction": "VIC", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "badge": "closed", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "2026–27 491 배정 자리 미확정 · 현재 491 ROI 접수 중단.", "summary_en": "2026–27 subclass 491 places not yet finalised; 491 ROIs are not currently being accepted.", "quote": "Victoria’s 2026–27 nomination places for the Skilled Work Regional (Provisional) visa (subclass 491) have not yet been finalised.", "secondary_quote": "Registrations of Interest for subclass 491 nomination are not currently being accepted.", "source_url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/2026-27-skilled-visa-nomination-program", "source_title": "2026-27 Skilled visa nomination program", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "1b2b1888880dcd1c61186b291c6a53f70c3003f90ae81442cdd0390236ced577", "gaps_ko": ["2026–27 491 배정 자리 수 미확정", "491 재개 일정 미기재"], "history": [], "consecutive_failures": 1}, {"id": "qld_190", "source_id": "qld_home", "jurisdiction": "QLD", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "next_program_year_opening": "unsaid", "badge": "limited", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "2026–27 SNMP 발표 완료(2026-10-30) · 신규 ROI 접수 2026-11-06 개시. 온쇼어 지원자는 ROI 제출 전 2025–26 소득세 신고 및 ATO NOA 수령 필수(단일 서브클래스 택1 · 전 스트림 주 20시간+ 유급근무).", "summary_en": "2026–27 SNMP published (30 Oct 2026); ROIs opened 6 November 2026. Onshore applicants must hold their 2025–26 ATO Notice of Assessment (NOA) before submitting an ROI.", "quote": "Queensland's State Nominated Migration Program (SNMP) for 2026-27 is now published.", "secondary_quote": "Registrations of Interest (ROIs) will open on 6 November 2026. Onshore applicants must have lodged their 2025–26 tax return and received their ATO Notice of Assessment (NOA) before submitting an ROI.", "source_url": "https://www.migration.qld.gov.au/", "source_title": "Migration Queensland · Home", "retrieved_on": "2026-11-23", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "e69144ced46dd9d34373997204e02f48033086fe2d6f9438f310f6bc00183d34", "gaps_ko": ["홈페이지에 2026–27 배정 자리 수 미기재", "수수료($630.30/$573) 및 주 20시간+ 요건은 개별 세부 페이지에 기재"], "history": [{"field": "quote", "quote": "Queensland's Registrations of Interest (ROIs) for the 2025-26 State Nominated Migration Program (SNMP) are now closed.", "badge": "closed", "retrieved_on": "2026-10-28", "archived_at": "2026-11-02"}], "consecutive_failures": 1, "mentioned_date": "2026-11-06"}, {"id": "qld_491", "source_id": "qld_home", "jurisdiction": "QLD", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "next_program_year_opening": "unsaid", "badge": "limited", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "2026–27 SNMP 발표 완료(2026-10-30) · 신규 ROI 접수 2026-11-06 개시. 온쇼어 지원자는 ROI 제출 전 2025–26 소득세 신고 및 ATO NOA 수령 필수(단일 서브클래스 택1 · SBO는 2024.06.01~2025.09.19 창업분만 2027.04.30 전 ROI 가능).", "summary_en": "2026–27 SNMP published (30 Oct 2026); ROIs opened 6 November 2026. Onshore applicants must hold their 2025–26 ATO Notice of Assessment (NOA) before submitting an ROI.", "quote": "Queensland's State Nominated Migration Program (SNMP) for 2026-27 is now published.", "secondary_quote": "Registrations of Interest (ROIs) will open on 6 November 2026. Onshore applicants must have lodged their 2025–26 tax return and received their ATO Notice of Assessment (NOA) before submitting an ROI.", "source_url": "https://www.migration.qld.gov.au/", "source_title": "Migration Queensland · Home", "retrieved_on": "2026-11-23", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "e69144ced46dd9d34373997204e02f48033086fe2d6f9438f310f6bc00183d34", "gaps_ko": ["홈페이지에 2026–27 배정 자리 수 미기재", "수수료($630.30/$573) 및 주 20시간+ 요건은 개별 세부 페이지에 기재"], "history": [{"field": "quote", "quote": "Queensland's Registrations of Interest (ROIs) for the 2025-26 State Nominated Migration Program (SNMP) are now closed.", "badge": "closed", "retrieved_on": "2026-10-28", "archived_at": "2026-11-02"}], "consecutive_failures": 1, "mentioned_date": "2026-11-06"}, {"id": "wa_190", "source_id": "wa_snmp", "jurisdiction": "WA", "subclass": "190", "program_year": null, "program_year_source": "unsaid", "badge": "unsaid", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "이 조회에서 2026–27 개방·마감 문장은 없음(앵커·뉴스는 2025–26). 스트림: General(WASMOL Sch 1·2), Defence(Sch 3), Graduate(WA 2년 학업). 각주: WA 건설업 직종 초청자는 고용계약 면제.", "summary_en": "No 2026–27 open/closed statement on page (anchors/news reference 2025–26). Footnote: WA building & construction sector invitees do not need an employment contract.", "quote": "Applicants invited through a WA building and construction industry sector occupation (as per the WA State nomination occupation lists) do not need to have a contract of employment.", "secondary_quote": "for international students who have studied in Western Australia for at least two years and have attained a vocational education and training (VET) or higher education qualification in WA.", "source_url": "https://migration.wa.gov.au/our-services-support/state-nominated-migration-program", "source_title": "Migration WA · State Nominated Migration Program", "retrieved_on": "2026-11-30", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "1dad350e8f6a2b1df4ddc79c95dafd77fb2900b4974ef5e8af66f6e809fb4ddd", "gaps_ko": ["2026–27 개시·마감 문장 없음", "배정 자리 수 미기재", "수수료 문구 미확인", "요건 표 체크 표시 텍스트 미추출"], "history": [], "consecutive_failures": 0}, {"id": "wa_491", "source_id": "wa_snmp", "jurisdiction": "WA", "subclass": "491", "program_year": null, "program_year_source": "unsaid", "badge": "unsaid", "places": null, "places_quote": "", "places_claim_state": "absent", "summary_ko": "이 조회에서 2026–27 개방·마감 문장은 없음(앵커·뉴스는 2025–26). 스트림: General(WASMOL Sch 1·2), Defence(Sch 3), Graduate(WA 2년 학업). 각주: WA 건설업 직종 초청자는 고용계약 면제.", "summary_en": "No 2026–27 open/closed statement on page (anchors/news reference 2025–26). Footnote: WA building & construction sector invitees do not need an employment contract.", "quote": "Applicants invited through a WA building and construction industry sector occupation (as per the WA State nomination occupation lists) do not need to have a contract of employment.", "secondary_quote": "for international students who have studied in Western Australia for at least two years and have attained a vocational education and training (VET) or higher education qualification in WA.", "source_url": "https://migration.wa.gov.au/our-services-support/state-nominated-migration-program", "source_title": "Migration WA · State Nominated Migration Program", "retrieved_on": "2026-11-30", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "1dad350e8f6a2b1df4ddc79c95dafd77fb2900b4974ef5e8af66f6e809fb4ddd", "gaps_ko": ["2026–27 개시·마감 문장 없음", "배정 자리 수 미기재", "수수료 문구 미확인", "요건 표 체크 표시 텍스트 미추출"], "history": [], "consecutive_failures": 0}, {"id": "sa_190", "source_id": "sa_news", "jurisdiction": "SA", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "badge": "limited", "places": null, "places_quote": "", "places_claim_state": "absent", "mentioned_date": "2027-01-31", "summary_ko": "2026-10-22 공지: SA 거주·취업자 중 현 비자가 2027-01-31까지 만료되는 대상에 한해 온쇼어 ROI 개방. 해외 지원자는 ROI 없이 SkillSelect EOI로 선발(뉴스 우선 분야: building & construction, defence, education, engineering, health, manufacturing).", "summary_en": "22 Oct 2026 update: Onshore ROI open for SA residents working in SA with visas expiring by 31 Jan 2027; offshore selected directly via SkillSelect EOI.", "quote": "South Australia is now open for Registrations of Interest (ROI) for individuals living and working in South Australia whose current visas are due to expire by 31 January 2027.", "secondary_quote": "with a focus on candidates working in priority sectors, including building and construction, defence, education, engineering, health and manufacturing.", "source_url": "https://migration.sa.gov.au/news/south-australias-general-skilled-migration-program-update", "source_title": "South Australia’s General Skilled Migration Program Update (22 Oct 2026)", "retrieved_on": "2026-11-23", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "9e86c9b37f22c75c5d62800578e094b7bb6a53e600694247e25c0cac61871443", "gaps_ko": ["2026–27 배정 자리 수 미기재", "수수료 전용 표 미확인($394 단순 링크 문구는 수수료 레코드로 단정 안 함)"], "history": [], "consecutive_failures": 0}, {"id": "sa_491", "source_id": "sa_news", "jurisdiction": "SA", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "badge": "limited", "places": null, "places_quote": "", "places_claim_state": "absent", "mentioned_date": "2027-01-31", "summary_ko": "2026-10-22 공지: SA 거주·취업자 중 현 비자가 2027-01-31까지 만료되는 대상에 한해 온쇼어 ROI 개방. 해외 지원자는 ROI 없이 SkillSelect EOI로 선발(뉴스 우선 분야: building & construction, defence, education, engineering, health, manufacturing).", "summary_en": "22 Oct 2026 update: Onshore ROI open for SA residents working in SA with visas expiring by 31 Jan 2027; offshore selected directly via SkillSelect EOI.", "quote": "South Australia is now open for Registrations of Interest (ROI) for individuals living and working in South Australia whose current visas are due to expire by 31 January 2027.", "secondary_quote": "with a focus on candidates working in priority sectors, including building and construction, defence, education, engineering, health and manufacturing.", "source_url": "https://migration.sa.gov.au/news/south-australias-general-skilled-migration-program-update", "source_title": "South Australia’s General Skilled Migration Program Update (22 Oct 2026)", "retrieved_on": "2026-11-23", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "9e86c9b37f22c75c5d62800578e094b7bb6a53e600694247e25c0cac61871443", "gaps_ko": ["2026–27 배정 자리 수 미기재", "수수료 전용 표 미확인($394 단순 링크 문구는 수수료 레코드로 단정 안 함)"], "history": [], "consecutive_failures": 0}, {"id": "tas_190", "source_id": "tas_news", "jurisdiction": "TAS", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "badge": "open", "places": 1250, "total_state_places": 2050, "places_quote": "1,250 nomination places for subclass 190", "places_claim_state": "current", "mentioned_date": "2026-08-17", "summary_ko": "2026-08-17 개시 공지(갱신 2026-08-05, 이후 마감 공지 없음): 주 전체 2,050석 중 190 배정 1,250석. 8월 20일부터 주 단위 초청 · ROI 무료, 노미 수수료 $387(GST 포함 $425.70) · TSE Gold 단일 직장 주 30시간 · PIL $57,000/년 유지.", "summary_en": "2026–27 opening notice: 1,250 places for subclass 190 (of 2,050 total). Weekly invitations; ROI free, nomination fee $387 ($425.70 incl. GST).", "quote": "Tasmania has now received a total 2,050 nomination allocations for the 2026-27 program year.", "secondary_quote": "The service fee to apply for nomination has increased to $387 ($425.70 including GST). There remains no charge to submit a Registration of Interest.", "source_url": "https://www.migration.tas.gov.au/news/2024-25_program_open_to_rois", "source_title": "Migration Tasmania · 2026-27 Program Opening Notice", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "cached_last_good", "freshness": "cached_last_good", "content_sha256": "34a6d6c66583d4501f270d14878bc2e6fb17fc7bac4b921a0ddb360ef42a4685", "gaps_ko": [], "history": [], "consecutive_failures": 2}, {"id": "tas_491", "source_id": "tas_news", "jurisdiction": "TAS", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "badge": "open", "places": 800, "total_state_places": 2050, "places_quote": "800 nomination places for subclass 491.", "places_claim_state": "current", "osop_closed": true, "mentioned_date": "2026-08-17", "summary_ko": "2026-08-17 개시 공지: 주 전체 2,050석 중 491 배정 800석(ROI 접수 중). 단, 해외 491 Overseas Skilled Occupation Profiles(초청 전용 경로)는 2026–27 초청 미실시.", "summary_en": "2026–27 opening notice: 800 places for subclass 491 (of 2,050 total). Subclass 491 Overseas Skilled Occupation Profiles invitation-only pathway has no invitations planned for 2026–27.", "quote": "Tasmania has now received a total 2,050 nomination allocations for the 2026-27 program year.", "secondary_quote": "Subclass 491 Overseas Skilled Occupation Profiles - Invitation Only Pathway - No invitations planned for 2026-27", "source_url": "https://www.migration.tas.gov.au/news/2024-25_program_open_to_rois", "source_title": "Migration Tasmania · 2026-27 Program Opening Notice", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "cached_last_good", "freshness": "cached_last_good", "content_sha256": "34a6d6c66583d4501f270d14878bc2e6fb17fc7bac4b921a0ddb360ef42a4685", "gaps_ko": [], "history": [], "consecutive_failures": 2}, {"id": "act_190", "source_id": "act_round", "jurisdiction": "ACT", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "badge": "needs_review", "places": null, "places_quote": "", "places_claim_state": "absent", "mentioned_date": "2026-10-12", "summary_ko": "원문 페이지 본문이 변경되어 기존 확인 인용문이 사라졌습니다(수동 검토 필요 · 배지 자동 추정 없음).", "summary_en": "Source page text changed and previous verified quote is no longer present (manual review required; badge not inferred).", "quote": "", "secondary_quote": "", "source_url": "https://www.act.gov.au/migration/resources/canberra-matrix-invitation-round", "source_title": "Canberra Matrix Invitation Round", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "absent", "freshness": "live_verified", "content_sha256": "1f75e88a95d289425d0aeba6a16851fa0cf37e4d4be76b03cc8706473c6a7c38", "gaps_ko": ["2026–27 연간 배정 자리 수 미발표", "10월 12일 초청분의 배정 연도 미설명"], "history": [{"field": "quote", "quote": "The allocation for the 2026-27 financial year has not yet been announced.", "badge": "limited", "retrieved_on": "2026-10-28", "archived_at": "2026-11-16"}], "consecutive_failures": 0}, {"id": "act_491", "source_id": "act_round", "jurisdiction": "ACT", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "badge": "needs_review", "places": null, "places_quote": "", "places_claim_state": "absent", "mentioned_date": "2026-10-12", "summary_ko": "원문 페이지 본문이 변경되어 기존 확인 인용문이 사라졌습니다(수동 검토 필요 · 배지 자동 추정 없음).", "summary_en": "Source page text changed and previous verified quote is no longer present (manual review required; badge not inferred).", "quote": "", "secondary_quote": "", "source_url": "https://www.act.gov.au/migration/resources/canberra-matrix-invitation-round", "source_title": "Canberra Matrix Invitation Round", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "absent", "freshness": "live_verified", "content_sha256": "1f75e88a95d289425d0aeba6a16851fa0cf37e4d4be76b03cc8706473c6a7c38", "gaps_ko": ["2026–27 연간 배정 자리 수 미발표"], "history": [{"field": "quote", "quote": "The allocation for the 2026-27 financial year has not yet been announced.", "badge": "limited", "retrieved_on": "2026-10-28", "archived_at": "2026-11-16"}], "consecutive_failures": 0}, {"id": "nt_190", "source_id": "nt_nom", "jurisdiction": "NT", "subclass": "190", "program_year": "2026-27", "program_year_source": "page", "badge": "closed", "places": null, "places_quote": "", "places_claim_state": "absent", "offshore_closed": true, "summary_ko": "2026–27 충분한 신청 접수 완료: Subclass 190 및 모든 해외(Offshore) 스트림 신규 노미네이션 신청 접수 중단.", "summary_en": "Sufficient applications received for 2026–27: no new nomination applications accepted for subclass 190 or any offshore streams.", "quote": "No new nomination applications will be accepted at this time for Skilled Nominated (subclass 190) visa or any offshore streams.", "secondary_quote": "The NT Government has now received sufficient applications for the 2026-27 program year.", "source_url": "https://australiasnorthernterritory.com.au/move/migrate-to-work/nt-government-visa-nomination", "source_title": "NT Government Visa Nomination", "retrieved_on": "2026-11-18", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "cached_last_good", "freshness": "cached_last_good", "content_sha256": "f22f8536189d2fe2d6c8b9f5e0d23239657843d9386e1672d1edcf5bbe3e9b2a", "gaps_ko": ["2026–27 배정 자리 수 미기재", "주 정부 수수료 미기재"], "history": [], "consecutive_failures": 2}, {"id": "nt_491", "source_id": "nt_nom", "jurisdiction": "NT", "subclass": "491", "program_year": "2026-27", "program_year_source": "page", "badge": "limited", "places": null, "places_quote": "", "places_claim_state": "absent", "offshore_closed": true, "mentioned_date": "2027-09-30", "summary_ko": "2026–27 해외·일반 491 신규 접수 중단. 온쇼어 NT Graduate·NT Resident 중 2027-09-30 전 비자 만료(485 불가)·만 45세 도래·점수 65점 미달 예정자만 예외 접수(허가 후 3년 거주·취업 약속).", "summary_en": "2026–27 offshore 491 closed; new 491 applications accepted by exception only for onshore NT Graduate/Resident applicants facing visa/age/points deadlines before 30 Sep 2027.", "quote": "The NT Government has now received sufficient applications for the 2026-27 program year.", "secondary_quote": "", "source_url": "https://australiasnorthernterritory.com.au/move/migrate-to-work/nt-government-visa-nomination", "source_title": "NT Government Visa Nomination", "retrieved_on": "2026-11-18", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "cached_last_good", "freshness": "cached_last_good", "content_sha256": "f22f8536189d2fe2d6c8b9f5e0d23239657843d9386e1672d1edcf5bbe3e9b2a", "gaps_ko": ["2026–27 배정 자리 수 미기재", "주 정부 수수료 미기재"], "history": [], "consecutive_failures": 2}], "supplementary_records": [{"id": "vic_190_criteria", "source_id": "vic_190", "jurisdiction": "VIC", "kind": "criteria_note", "summary_ko": "VIC 190 요건 페이지 확인 항목: 빅토리아/해외 거주, 거주·취업 의사, ROI 선정, 45세 미만, Competent English+, 유효 기술심사, 65점+(주 5점 포함), 취업 필수 아님, 노미 신청 시 영어·기술심사 잔여 12주+, 노미 후 60일 내 비자 신청, 최소 2년 거주·취업, 평균 처리 20영업일.", "quote": "be living in Victoria or overseas, be committed to living and working in Victoria, have had your Registration of Interest (ROI) selected, be under 45 years of age, have at least Competent English", "secondary_quote": "The average processing time for skilled visa nomination applications is 20 business days.", "source_url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/skilled-nominated-visa-subclass-190", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "8f54999777871cbaa956077053fdac96a037cc631eef6a9e267ed55ce5bad47e", "history": [], "summary_en": "VIC 190 criteria page check: live in Victoria or overseas, commit to live/work in Victoria for ≥2 yrs, selected ROI, under 45, Competent English+, valid skills assessment, 65+ pts (incl. 5 state pts), employment not mandatory, ≥12 wks validity left on English/skills assessment, apply within 60 days, avg processing 20 business days."}, {"id": "vic_491_page", "source_id": "vic_491", "jurisdiction": "VIC", "kind": "status_corroboration", "summary_ko": "VIC 491 전용 페이지도 현재 미개방 및 491 ROI 미접수 명시.", "quote": "Victoria’s Skilled Work Regional (subclass 491) visa nomination program is not currently open, and Registrations of Interest for subclass 491 nomination are not being accepted.", "secondary_quote": "", "source_url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/491", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "cached_last_good", "freshness": "cached_last_good", "content_sha256": "3b8a61b0e3d99542e8536f98d93c87c94f144be8b47a617ef00ee15b6ed690bf", "history": [], "summary_en": "Dedicated VIC 491 page also confirms subclass 491 nomination is not currently open and 491 ROIs are not being accepted."}, {"id": "vic_fees", "source_id": "vic_fees", "jurisdiction": "VIC", "kind": "fee_table", "summary_ko": "VIC 2026–27 공식 수수료 표: ROI $60(GST 포함 $66, 프로그램 연도당 1회), 190 노미 $180($198), 491 노미 $180($198).", "quote": "2026-27 fees Excluding GST Including GST* Registration of Interest $60 $66", "secondary_quote": "The Registration of Interest fee is charged once per program year.", "source_url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/fees", "retrieved_on": "2026-11-30", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "f34fd43ca89fd221e09076adfcc21def82a9e054c57e55408fe1469320b8e842", "history": [], "summary_en": "Official VIC 2026–27 fee schedule: ROI $60 ($66 incl. GST, charged once per program year), 190 nomination $180 ($198 incl. GST), 491 nomination $180 ($198 incl. GST)."}, {"id": "qld_eligibility", "source_id": "qld_elig", "jurisdiction": "QLD", "kind": "criteria_note", "summary_ko": "QLD 자격 요건 허브: 호주 연방 이민성 비자 요건과 Migration Queensland 주정부 노미네이션 요건을 각각 별도로 모두 충족해야 함을 명시(세부 스트림별 주 20시간+·개월 수는 각 경로 페이지에 기재).", "quote": "To be considered for Queensland nomination, you need to meet the eligibility criteria of both the Australian Department of Home Affairs and Migration Queensland.", "secondary_quote": "Australian Government visa requirements and Migration Queensland nomination requirements are assessed separately, and both need to be satisfied.", "source_url": "https://www.migration.qld.gov.au/nomination-process/eligibility-criteria", "retrieved_on": "2026-11-23", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "48e3519aeee06b90d423f3e9356d6b6e375edde0f7237122d2baf1f2f95ead0e", "history": [{"field": "quote", "quote": "Eligibility criteria are specific for each visa stream.", "badge": null, "retrieved_on": "2026-10-28", "archived_at": "2026-11-02"}], "summary_en": "QLD Eligibility Criteria Hub: Both Department of Home Affairs visa criteria and Migration Queensland nomination criteria are assessed separately and must both be satisfied."}, {"id": "sa_offshore", "source_id": "sa_offshore", "jurisdiction": "SA", "kind": "offshore_criteria_and_sectors", "summary_ko": "SA 해외 페이지(뉴스 목록과 별도): 2026–27 우선 산업 Construction, Engineering, Manufacturing, Trades, Health, Education. 최근 5년 내 숙련 경력 3년, 풀타임 주 20시간(SkillSelect 기준), 초청 후 14일 내 신청.", "quote": "For the 2026-27 GSM program, South Australia will prioritise candidates working in the following industries: Construction Engineering Manufacturing Trades Health Education", "secondary_quote": "Have at least three years of skilled work experience in your nominated or closely related occupation (within the last 5 years)", "source_url": "https://migration.sa.gov.au/before-applying/visa-options-and-pathways/skilled-migrants/moving-to-south-australia-from-overseas", "retrieved_on": "2026-10-28", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "00bbafe7fa14b4a4e922c6f4575409c19081f757f6cb8c15a7714633946bd871", "history": [], "summary_en": "SA Offshore page (separate from news list): 2026–27 priority industries are Construction, Engineering, Manufacturing, Trades, Health, and Education; requires ≥3 yrs skilled work in last 5 yrs (20h/wk SkillSelect standard) and application within 14 days of invitation."}, {"id": "act_home_allocation", "source_id": "act_home", "jurisdiction": "ACT", "kind": "status_corroboration", "summary_ko": "ACT 홈: 2026–27 노미네이션 배정 자리는 연방 정부 미확정 상태.", "quote": "", "secondary_quote": "", "source_url": "https://www.act.gov.au/migration", "retrieved_on": "2026-11-09", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "absent", "freshness": "live_verified", "content_sha256": "dc6036932d55609157a68d32d9eaeaabd00e53008d0c56830267e5d461953e8f", "history": [{"field": "quote", "quote": "The ACT’s 2026-27 allocation of nomination places have not yet been confirmed by the Australian Government.", "badge": null, "retrieved_on": "2026-11-09", "archived_at": "2026-11-16"}], "summary_en": "ACT Migration Home: 2026–27 allocation of nomination places has not yet been confirmed by the Australian Government."}, {"id": "act_190_criteria", "source_id": "act_190", "jurisdiction": "ACT", "kind": "criteria_note", "summary_ko": "ACT 190 기준 페이지: 비자 허가일(해외는 캔버라 도착일)부터 최소 2년 캔버라 거주·취업 서약(항목별 세부 점수표는 본문 미기재).", "quote": "you must live and work in Canberra for at least two years from visa grant, or if you are moving from overseas, date of arrival in Canberra.", "secondary_quote": "", "source_url": "https://www.act.gov.au/migration/skilled-migrants/190-nomination-criteria", "retrieved_on": "2026-11-18", "last_checked": "2026-11-30T07:45:51+10:00", "claim_state": "current", "freshness": "live_verified", "content_sha256": "c209efbce92e989cf3602467ef1f276778b2a1725ad92efbcd3381a64b828c18", "history": [], "summary_en": "ACT 190 criteria page: commitment to live and work in Canberra for ≥2 years from visa grant (or arrival date in Canberra if offshore)."}], "source_health": {"vic_prog": {"url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/2026-27-skilled-visa-nomination-program", "content_sha256": "1b2b1888880dcd1c61186b291c6a53f70c3003f90ae81442cdd0390236ced577", "consecutive_failures": 1, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "transient_failure"}, "vic_190": {"url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/skilled-nominated-visa-subclass-190", "content_sha256": "8f54999777871cbaa956077053fdac96a037cc631eef6a9e267ed55ce5bad47e", "consecutive_failures": 1, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "transient_failure"}, "vic_491": {"url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/491", "content_sha256": "3b8a61b0e3d99542e8536f98d93c87c94f144be8b47a617ef00ee15b6ed690bf", "consecutive_failures": 2, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "cached_last_good"}, "vic_fees": {"url": "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas/fees", "content_sha256": "f34fd43ca89fd221e09076adfcc21def82a9e054c57e55408fe1469320b8e842", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "qld_home": {"url": "https://www.migration.qld.gov.au/", "content_sha256": "e69144ced46dd9d34373997204e02f48033086fe2d6f9438f310f6bc00183d34", "consecutive_failures": 1, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 429, "status": "transient_failure"}, "qld_elig": {"url": "https://www.migration.qld.gov.au/nomination-process/eligibility-criteria", "content_sha256": "48e3519aeee06b90d423f3e9356d6b6e375edde0f7237122d2baf1f2f95ead0e", "consecutive_failures": 1, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 429, "status": "transient_failure"}, "nsw_190": {"url": "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-nominated-visa-subclass-190", "content_sha256": "b9b39fb72d63326dc195fae576ad5059eefb1012ac4d1b0b8cce83ec3e197924", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "nsw_491": {"url": "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-work-regional-visa-subclass-491", "content_sha256": "23e8f0d43f95f4a3ad2f0bd9c23e0b372a8bacd0e9962ad5e1d3b24585cf2faa", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "wa_snmp": {"url": "https://migration.wa.gov.au/our-services-support/state-nominated-migration-program", "content_sha256": "1dad350e8f6a2b1df4ddc79c95dafd77fb2900b4974ef5e8af66f6e809fb4ddd", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "wa_home": {"url": "https://migration.wa.gov.au/", "content_sha256": "ce1504137a50cf5a1dec2c5c20375fcc0c3a083c1cb9839a5b2850d90053695e", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "sa_news": {"url": "https://migration.sa.gov.au/news/south-australias-general-skilled-migration-program-update", "content_sha256": "9e86c9b37f22c75c5d62800578e094b7bb6a53e600694247e25c0cac61871443", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "sa_offshore": {"url": "https://migration.sa.gov.au/before-applying/visa-options-and-pathways/skilled-migrants/moving-to-south-australia-from-overseas", "content_sha256": "00bbafe7fa14b4a4e922c6f4575409c19081f757f6cb8c15a7714633946bd871", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "sa_skilled": {"url": "https://migration.sa.gov.au/before-applying/visa-options-and-pathways/skilled-migrants", "content_sha256": "3bc3996ae08691b130e94c66c25d4cdf1831ed9a5d2f55607a50464de7240364", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "tas_news": {"url": "https://www.migration.tas.gov.au/news/2024-25_program_open_to_rois", "content_sha256": "34a6d6c66583d4501f270d14878bc2e6fb17fc7bac4b921a0ddb360ef42a4685", "consecutive_failures": 2, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "cached_last_good"}, "tas_home": {"url": "https://www.migration.tas.gov.au/", "content_sha256": "6d0f87ab8429d78ad7517d12e5a146ee6033d4914b1390e48cf4a1c5625dec71", "consecutive_failures": 1, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "transient_failure"}, "act_home": {"url": "https://www.act.gov.au/migration", "content_sha256": "dc6036932d55609157a68d32d9eaeaabd00e53008d0c56830267e5d461953e8f", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "act_round": {"url": "https://www.act.gov.au/migration/resources/canberra-matrix-invitation-round", "content_sha256": "1f75e88a95d289425d0aeba6a16851fa0cf37e4d4be76b03cc8706473c6a7c38", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "act_190": {"url": "https://www.act.gov.au/migration/skilled-migrants/190-nomination-criteria", "content_sha256": "c209efbce92e989cf3602467ef1f276778b2a1725ad92efbcd3381a64b828c18", "consecutive_failures": 0, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 200, "status": "live_verified"}, "nt_nom": {"url": "https://australiasnorthernterritory.com.au/move/migrate-to-work/nt-government-visa-nomination", "content_sha256": "f22f8536189d2fe2d6c8b9f5e0d23239657843d9386e1672d1edcf5bbe3e9b2a", "consecutive_failures": 2, "last_checked": "2026-11-30T07:45:51+10:00", "last_http_status": 403, "status": "cached_last_good"}}};

  const DEFAULT_VAC_SCHEDULE = {"effective_date": "2026-07-01", "authority": "Migration Regulations 1994 Compilation 290/291 (F2026C01179) Sch 1 items 1137/1138/1139/1241 & Home Affairs GetPriceList API", "superseded_fy25_26_note_ko": "직전 FY2025–26 기준($4,910 / 성인 $2,455 / 자녀 $1,230)은 2026년 7월 1일 연례 인상으로 대체됨", "superseded_fy25_26_note_en": "Prior FY2025–26 VACs ($4,910 / adult $2,455 / child $1,230) were superseded on 1 July 2026", "subclasses": {"189": {"item": "1137", "base": 6135, "adult": 3070, "child": 1540}, "190": {"item": "1138", "base": 6140, "adult": 3070, "child": 1535}, "491": {"item": "1241", "base": 6140, "adult": 3070, "child": 1535}, "191": {"item": "1139", "base": 630, "adult": 315, "child": 160}}};

  const KO_DOC_TITLE = "호주 일반기술이민 (189 · 190 · 491 Schedule 6D) 점수 계산기 & 8개 주정부 노미네이션 통합 네비게이터 | 법무법인 박앤코 (Park & Co Lawyers)";
  const EN_DOC_TITLE = "Australia GSM Points Calculator (189 · 190 · 491 Schedule 6D) & 8-State Nomination Navigator | Park & Co Lawyers";

  const ANZSCO_CODE_MAP = {
    "254411": { occ: "Nurse Practitioner", label: "Nurse Practitioner" },
    "254412": { occ: "Registered Nurse (Aged Care)", label: "Registered Nurse (Aged Care)" },
    "254413": { occ: "Registered Nurse (Child and Family Health)", label: "Registered Nurse (Child and Family Health)" },
    "254414": { occ: "Registered Nurse (Community Health)", label: "Registered Nurse (Community Health)" },
    "254415": { occ: "Registered Nurse (Critical Care and Emergency)", label: "Registered Nurse (Critical Care and Emergency)" },
    "254416": { occ: "Registered Nurse (Developmental Disability)", label: "Registered Nurse (Developmental Disability)" },
    "254417": { occ: "Registered Nurse (Disability and Rehabilitation)", label: "Registered Nurse (Disability and Rehabilitation)" },
    "254418": { occ: "Registered Nurse (Medical)", label: "Registered Nurse (Medical)" },
    "254421": { occ: "Registered Nurse (Medical Practice)", label: "Registered Nurse (Medical Practice)" },
    "254422": { occ: "Registered Nurse (Mental Health)", label: "Registered Nurse (Mental Health)" },
    "254423": { occ: "Registered Nurse (Perioperative)", label: "Registered Nurse (Perioperative)" },
    "254424": { occ: "Registered Nurse (Surgical)", label: "Registered Nurse (Surgical)" },
    "254425": { occ: "Registered Nurse (Paediatrics)", label: "Registered Nurse (Paediatrics)" },
    "254499": { occ: "Registered Nurses nec", label: "Registered Nurses nec" },
    "254111": { occ: "Midwife", label: "Midwife" },
    "262112": { occ: "ICT Security Specialist", label: "ICT Security Specialist" },
    "261211": { occ: "Multimedia Specialist", label: "Multimedia Specialist" },
    "261313": { occ: "", label: "Software Engineer" },
    "261312": { occ: "", label: "Developer Programmer" },
    "261311": { occ: "", label: "Analyst Programmer" },
    "261111": { occ: "", label: "ICT Business Analyst" },
    "263311": { occ: "Telecommunications Engineer", label: "Telecommunications Engineer" },
    "263312": { occ: "Telecommunications Network Engineer", label: "Telecommunications Network Engineer" },
    "233411": { occ: "Electronics Engineer", label: "Electronics Engineer" },
    "233111": { occ: "Chemical Engineer", label: "Chemical Engineer" },
    "233112": { occ: "Materials Engineer", label: "Materials Engineer" },
    "232111": { occ: "Architect", label: "Architect" },
    "133111": { occ: "Construction Project Manager", label: "Construction Project Manager" },
    "241111": { occ: "Early Childhood (Pre-primary School) Teacher", label: "Early Childhood (Pre-primary School) Teacher" },
    "241411": { occ: "Secondary School Teacher", label: "Secondary School Teacher" },
    "253111": { occ: "General Practitioner", label: "General Practitioner" },
    "252511": { occ: "Physiotherapist", label: "Physiotherapist" },
    "272511": { occ: "Social Worker", label: "Social Worker" },
    "271311": { occ: "Solicitor", label: "Solicitor" },
    "331212": { occ: "Carpenter", label: "Carpenter" },
    "341111": { occ: "Electrician (General)", label: "Electrician (General)" },
    "334111": { occ: "Plumber (General)", label: "Plumber (General)" }
  };

  const STATE = {
    lang: "ko",
    activeTab: "QLD",
    pts189: 65,
    pts190: 70,
    pts491: 80,
    ageBlocked: false,
    stemHovered: false,
    pointsInteracted: false,
    stateInteracted: false,
    costInteracted: false,
    sources: DEFAULT_SOURCES,
    skillselect: DEFAULT_SKILLSELECT_DATA,
    programStatus: DEFAULT_PROGRAM_STATUS,
    vacSchedule: DEFAULT_VAC_SCHEDULE,
    occMatrix: null,
    selectedAnzsco: "",
    selectedOcc: "Registered Nurses nec"
  };

  const KO_OCC_ALIASES = [
    { ko: ["간호", "간호사", "조산사"], en: ["nurse", "nursing", "midwife"] },
    { ko: ["의사", "전문의", "외과", "내과", "소아과", "정신과", "산부인과"], en: ["practitioner", "physician", "surgeon", "paediatrician", "psychiatrist", "obstetrician", "cardiologist", "radiologist", "oncologist"] },
    { ko: ["교사", "선생", "유아", "유치원", "특수교사", "교수", "강사"], en: ["teacher", "lecturer"] },
    { ko: ["엔지니어", "공학", "토목", "화공", "재료", "전자", "광산", "석유", "통신"], en: ["engineer", "engineering", "telecommunications"] },
    { ko: ["건축", "조경", "측량", "건설"], en: ["architect", "surveyor", "construction", "cartographer"] },
    { ko: ["목수", "가구", "캐비닛"], en: ["carpenter", "joiner", "cabinetmaker"] },
    { ko: ["배관", "가스"], en: ["plumber", "gasfitter", "drainer"] },
    { ko: ["전기", "자동차전기", "전장"], en: ["electrician", "electrical", "electronic", "automotive"] },
    { ko: ["용접", "기계", "금속", "판금", "열쇠", "정비"], en: ["welder", "fitter", "metal", "sheetmetal", "panelbeater", "locksmith", "mechanic"] },
    { ko: ["타일", "미장", "유리", "도장", "페인트", "벽돌", "석공"], en: ["tiler", "plasterer", "glazier", "painting", "bricklayer", "stonemason"] },
    { ko: ["물리치료", "방사선", "초음파", "검안", "청각", "언어치료", "심리"], en: ["physiotherapist", "radiographer", "sonographer", "optometrist", "audiologist", "speech", "psychologist", "chiropractor", "osteopath", "podiatrist"] },
    { ko: ["사회복지", "복지", "차일드케어", "보육"], en: ["social worker", "welfare", "child care"] },
    { ko: ["변호사", "법무", "솔리시터", "배리스터"], en: ["solicitor", "barrister"] },
    { ko: ["계리", "경제", "감정평가", "컨설턴트", "통계"], en: ["actuary", "economist", "valuer", "consultant", "statistician"] },
    { ko: ["보안", "사이버", "멀티미디어", "아이티", "it"], en: ["ict", "multimedia", "telecommunications"] }
  ];

  function getUniqueOccupationCutoffs(ss) {
    const src = ss || STATE.skillselect || DEFAULT_SKILLSELECT_DATA;
    const raw = Array.isArray(src?.occupation_cutoffs) ? src.occupation_cutoffs : [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < raw.length; i += 1) {
      const item = raw[i];
      if (!item || !item.occupation) continue;
      const key = String(item.occupation).trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    return out;
  }

  function matchesOccupationQuery(occName, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    if (!q) return true;
    const target = String(occName || "").toLowerCase();
    if (target.includes(q)) return true;
    const codeHit = ANZSCO_CODE_MAP[q];
    if (codeHit) {
      if (codeHit.occ && target === codeHit.occ.toLowerCase()) return true;
      if (codeHit.label && target.includes(codeHit.label.toLowerCase())) return true;
    }
    if (/^2544\d{0,2}$/.test(q) && target.includes("registered nurse")) {
      if (q.length < 6) return true;
    }
    for (let i = 0; i < KO_OCC_ALIASES.length; i += 1) {
      const grp = KO_OCC_ALIASES[i];
      if (grp.ko.some((k) => q.includes(k) || k.includes(q))) {
        if (grp.en.some((e) => target.includes(e))) return true;
      }
    }
    return false;
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTodayBneStr() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Brisbane" }).format(new Date());
    } catch (_) {
      return "2026-10-28";
    }
  }

  function getProgramRecord(jurisdiction, subclass) {
    const recs = STATE.programStatus?.records || [];
    return recs.find((r) => r.jurisdiction === jurisdiction && String(r.subclass) === String(subclass)) || null;
  }

  function getSupplementaryRecords(jurisdiction) {
    const recs = STATE.programStatus?.supplementary_records || [];
    return recs.filter((r) => r.jurisdiction === jurisdiction && r.claim_state === "current");
  }

  function isActiveCurrent(rec) {
    return Boolean(rec && (rec.claim_state === "current" || rec.claim_state === "cached_last_good"));
  }

  function formatBadgePill(rec, en) {
    const b = rec?.badge || "unsaid";
    const labels = {
      open: en ? "● OPEN" : "● 접수 개방 (open)",
      limited: en ? "◐ LIMITED" : "◐ 제한 접수 (limited)",
      closed: en ? "⛔ CLOSED" : "⛔ 접수 마감 (closed)",
      unsaid: en ? "○ UNSAID" : "○ 문장 없음 (unsaid)",
      needs_review: en ? "⚑ NEEDS REVIEW" : "⚑ 수동 확인 필요 (needs_review)"
    };
    const cachedTag = rec?.freshness === "cached_last_good"
      ? (en ? " · Cached Last OK" : " · 마지막 검증본 유지")
      : "";
    return `<span class="ps-badge ps-badge--${escHtml(b)}">${labels[b] || escHtml(b)}${cachedTag}</span>`;
  }

  function formatLiveStatusShort(badge, en) {
    const map = {
      open: en ? "Open" : "접수 진행(Open)",
      limited: en ? "Limited" : "제한 접수(Limited)",
      closed: en ? "Closed" : "마감(Closed)",
      unsaid: en ? "Awaiting notice" : "연방 배정·공지 대기",
      needs_review: en ? "Review" : "확인 필요"
    };
    return map[badge] || badge;
  }

  function formatStatePortalPlacesCell(stateCode, en) {
    const r190 = getProgramRecord(stateCode, "190");
    const r491 = getProgramRecord(stateCode, "491");
    if (!r190 && !r491) return `<span style="color:#64748B;">-</span>`;

    const parts = [];
    if (r190?.total_state_places && (r190.places_claim_state === "current" || r491?.places_claim_state === "current")) {
      const p190 = r190.places_claim_state === "current" && r190.places != null ? Number(r190.places).toLocaleString() : (en ? "unstated" : "미기재");
      const p491 = r491?.places_claim_state === "current" && r491?.places != null ? Number(r491.places).toLocaleString() : (en ? "unstated" : "미기재");
      parts.push(en
        ? `<strong>FY26–27 State Published: ${Number(r190.total_state_places).toLocaleString()}</strong> (190: ${p190} · 491: ${p491})`
        : `<strong>FY26–27 주 발표: 합계 ${Number(r190.total_state_places).toLocaleString()}석</strong> (190: ${p190} · 491: ${p491})`);
    } else {
      if (r190?.places_claim_state === "current" && r190.places != null) {
        parts.push(en
          ? `<strong>FY26–27 State 190: ${Number(r190.places).toLocaleString()} places</strong>`
          : `<strong>FY26–27 주 발표 190: ${Number(r190.places).toLocaleString()}석</strong>`);
      } else if (stateCode === "ACT" && isActiveCurrent(r190)) {
        parts.push(en
          ? `FY26–27 awaiting federal allocation <span style="color:#64748B;">(800+800 was FY25–26)</span>`
          : `FY26–27 연방 배정 대기·미발표 <span style="color:#64748B;">(800+800은 전년도)</span>`);
      } else if (stateCode === "NT" && isActiveCurrent(r190) && r190.badge === "closed") {
        parts.push(en
          ? `FY26–27 places unstated · 190 &amp; offshore closed`
          : `FY26–27 배정량 미기재 · 190·해외 접수 마감`);
      } else {
        parts.push(en
          ? `FY26–27 places: awaiting federal/state notice`
          : `FY26–27 배정량: 연방 배정·주 발표 대기(미기재)`);
      }
      if (r491?.places_claim_state === "current" && r491.places != null) {
        parts.push(en
          ? `<strong>FY26–27 State 491: ${Number(r491.places).toLocaleString()} places</strong>`
          : `<strong>FY26–27 주 발표 491: ${Number(r491.places).toLocaleString()}석</strong>`);
      } else if (stateCode === "VIC" && isActiveCurrent(r491) && r491.badge === "closed") {
        parts.push(en ? `491: awaiting federal allocation (ROI closed)` : `491: 연방 배정 미확정 (ROI 중단)`);
      }
    }
    const b190 = r190?.badge || "unsaid";
    const b491 = r491?.badge || "unsaid";
    parts.push(`<span style="font-size:11px;color:#334155;font-weight:700;">190: ${escHtml(formatLiveStatusShort(b190, en))} · 491: ${escHtml(formatLiveStatusShort(b491, en))}</span>`);
    return `<div style="font-size:12px;line-height:1.45;">${parts.join("<br/>")}</div>`;
  }

  function renderProgramStatusStrip(stateCode, compact) {
    const en = STATE.lang === "en";
    const r190 = getProgramRecord(stateCode, "190");
    const r491 = getProgramRecord(stateCode, "491");
    if (!r190 && !r491) return "";
    const todayBne = getTodayBneStr();
    const damaUrl = STATE.programStatus?.dama_navigator_url || "https://changa9090.github.io/parkco-dama-navigator/";

    const renderSubCard = (rec, subLabel) => {
      if (!rec) return "";
      const b = rec.badge || "unsaid";
      const yrText = rec.program_year_source === "page" && rec.program_year
        ? (en ? `Program Year ${rec.program_year}` : `프로그램 연도 ${rec.program_year}`)
        : (en ? "Program year unsaid on page" : "연도 숫자 미표기 (unsaid)");
      const pastTag = (rec.mentioned_date && rec.mentioned_date < todayBne && isActiveCurrent(rec))
        ? `<span style="font-size:11px;background:#F1F5F9;color:#475569;padding:1px 6px;border-radius:4px;font-weight:700;">${en ? "Past date still on page" : "원문 유지 중 · 지난 일정"}</span>`
        : "";
      const summaryText = en ? (rec.summary_en || rec.summary_ko || "") : (rec.summary_ko || "");
      const unsaidLine = b === "unsaid"
        ? `<div style="font-size:11.8px;color:#475569;font-weight:600;">${en ? "No 2026–27 opening/closing banner found in this check." : "이 조회에서 2026–27 개방·마감 문장은 없음."}</div>`
        : "";
      const placesLine = (rec.places_claim_state === "current" && rec.places != null)
        ? `<div style="font-size:12px;color:#166534;font-weight:800;">${en ? `State-published places: ${Number(rec.places).toLocaleString()}` : `주 페이지가 밝힌 자리: ${Number(rec.places).toLocaleString()}석`}</div>`
        : "";
      const quoteBlock = (!compact && rec.quote && isActiveCurrent(rec))
        ? `<blockquote class="ps-quote">“${escHtml(rec.quote)}”${rec.secondary_quote ? ` <span style="opacity:0.85;">“${escHtml(rec.secondary_quote)}”</span>` : ""}</blockquote>`
        : (compact && rec.quote && isActiveCurrent(rec)
          ? `<blockquote class="ps-quote">“${escHtml(rec.quote)}”</blockquote>`
          : "");
      const gapsLine = (!compact && Array.isArray(rec.gaps_ko) && rec.gaps_ko.length > 0 && !en)
        ? `<div style="font-size:11.5px;color:#6B4A1F;"><strong>이 페이지에 없음:</strong> ${rec.gaps_ko.map(escHtml).join(" · ")}</div>`
        : "";

      return `
        <div class="ps-card ps-card--${escHtml(b)}">
          <div class="ps-card-top">
            <span class="ps-subclass">${escHtml(stateCode)} · Subclass ${escHtml(subLabel)} <span style="font-weight:600;font-size:12px;color:#525866;">(${escHtml(yrText)})</span></span>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              ${pastTag}
              ${formatBadgePill(rec, en)}
            </div>
          </div>
          ${placesLine}
          <p class="ps-summary">${escHtml(summaryText)}</p>
          ${unsaidLine}
          ${quoteBlock}
          ${gapsLine}
          <div class="ps-meta">
            <span>Retrieved <code>${escHtml(rec.retrieved_on || "-")}</code></span>
            <a href="${escHtml(rec.source_url || "#")}" target="_blank" rel="noopener">${en ? "Official Source Page ↗" : "원문 출처 확인 ↗"}</a>
          </div>
        </div>
      `;
    };

    const supp = !compact ? getSupplementaryRecords(stateCode) : [];
    const suppHtml = supp.length > 0
      ? `<div style="margin-top:10px;display:grid;gap:6px;">
          ${supp.map((s) => `
            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:8px 12px;font-size:12px;color:#334155;">
              <div><strong>${en ? "Additional Verified Source Note" : "추가 원문 검증 항목"}</strong> (${escHtml(s.retrieved_on)} · <a href="${escHtml(s.source_url)}" target="_blank" rel="noopener" style="color:#7A1F2B;font-weight:700;">${en ? "Source ↗" : "출처 ↗"}</a>): ${escHtml(en ? (s.summary_en || s.summary_ko) : s.summary_ko)}</div>
              ${s.quote ? `<div style="margin-top:3px;font-style:italic;color:#475569;">“${escHtml(s.quote)}”</div>` : ""}
            </div>
          `).join("")}
        </div>`
      : "";

    return `
      <div class="program-status-strip" data-jurisdiction="${escHtml(stateCode)}">
        <div class="program-status-head">
          <span class="program-status-title">📡 ${en
            ? `${stateCode} Program-Year Official Intake Status (190 & 491 Verbatim Check)`
            : `${stateCode} 프로그램 연도 공식 접수 현황 (190 · 491 원문 문장 기준)`}</span>
          <span style="font-size:11.5px;color:#525866;">${en
            ? "Verified directly from official State/Territory pages · Separate from standing criteria below"
            : "주 정부 원문 인용 기반 · 아래 상설 요건(STATE_RULES)보다 우선 확인"}</span>
        </div>
        <div class="program-status-pair">
          ${renderSubCard(r190, "190")}
          ${renderSubCard(r491, "491")}
        </div>
        ${suppHtml}
        <div class="ps-dama-link">
          ${en
            ? `For DAMA deadlines, occupations, and concessions, see the <a href="${escHtml(damaUrl)}" target="_blank" rel="noopener">DAMA Navigator →</a>`
            : `DAMA 일정·직종·완화 기준은 <a href="${escHtml(damaUrl)}" target="_blank" rel="noopener">DAMA 네비게이터 →</a>에서 확인하시기 바랍니다.`}
        </div>
      </div>
    `;
  }

  const I18N = {
    ko: {
      ariaBrandHub: "법무법인 박앤코 통합 허브",
      ariaQuickNav: "핵심 도구 바로가기",
      navBrandTitle: "법무법인 박앤코 · 일반기술이민",
      navPoints: "6D 점수계산",
      navCutoffs: "직군별 컷오프",
      navStates: "8개 주정부 매칭",
      nav191Cost: "191·비자비용",
      navGsmHub: "60문항 지식허브",
      navFaq: "기술이민 FAQ",
      gkhTitle: "일반기술이민 · 주정부 노미네이션(189 · 190 · 491 · 191) 60문항 지식허브 · 핵심 판례 7선 · 8개 주 매트릭스 · 통념 대조표",
      gkhDesc: "2026-11-12 기준 1차 연방 법령(Migration Act 1958 s 93 · Migration Regulations 1994 Schedule 6D · LIN 25/016 · LIN 26/057 · Sch 1 item 1139(3)(c) · cl 191.221/191.222 · reg 2.12(1)(t)), 연방법원 및 2025–2026 행정재심기구(ART) 판례 7선(Thapa · Grewal · Yew · Thiede-Palmer · Toor · Ali · Trivedi), 8개 주·준주 노미네이션 매트릭스를 통합한 심층 지식 베이스입니다.",
      phGkhFaqSearch: "60문항 검색 (예: 189, 190, 491, 191, EOI, ROI, 초청, 영어, LIN 25/016, 배우자, Grewal, Yew, 8579, NOA, s 48)...",
      gkhTabFaqs: "60문항 핵심 Q&A (G01~G60)",
      gkhTabCases: "연방법원 · ART 핵심 판례 7선",
      gkhTabStates: "8개 주·준주 매트릭스 & ART 통계",
      gkhTabCurrentness: "과거 속설 vs 현행 법령 11대 대조 (GR01~GR11)",
      gkhTabChecklists: "단계별 실무 체크리스트 (GCL01~GCL05)",
      gkhBtnOpenPortal: "공식 FAQ 포털(71문항) 전체 보기 ↗",
      brandTag: "호주 기술이민 (189 · 190 · 491 Schedule 6D) & 8개 주정부 노미네이션 네비게이터",
      pollBtnLabel: "12/12 연방·8개 주정부 출처 스냅샷 무결성 확인됨",
      topCta: "공식 문의 허브",
      urgentBadge: "Schedule 6D 핵심 기준",
      urgentText: "법정 최소 65점(LIN 19/210) · 만 45세 미만 상한 · 경력 합산 최대 20점(Item 6D51) · WA 신청비 $0 · 491→191 소득하한 $0(NOA 3개 연도)",
      urgentLink: "주정부 쿼터·법적 근거 ↓",
      heroOverline: "GENERAL SKILLED MIGRATION (189 · 190 · 491 · 191) & 8-STATE NOMINATION NAVIGATOR",
      hero_title: "호주 일반기술이민 (189 · 190 · 491) Schedule 6D 점수 계산기 & 8개 주정부 노미네이션 통합 네비게이터",
      hero_lead: "연방 법정 점수표(Schedule 6D Item 6D51 경력 20점 상한 반영)와 직군별 실제 초청 컷오프·8개 주/준주(QLD~NT) 거주·근무·졸업생 자격 요건 및 491→191 영주권 전환 비용을 한 화면에서 즉시 점검합니다.",
      btnDemoFill: "예시 데이터 넣어보기",
      btnJumpCutoff: "직군별 189 컷오프 검색 ↓",
      btnJumpState: "8개 주정부 자격 매칭 ↓",
      btnCalcPoints: "내 Schedule 6D 점수 판정하기",
      btnCalcState: "8개 주정부 적격 여부 판정하기",
      btnCalcCost: "총비용 및 191 전환 판정하기",
      ptFormHeading: "Schedule 6D 11대 평가 항목 입력",
      lblPtAge: "1. 초청 시점 만 나이 (Part 6D.1)",
      lblPtDob: "생년월일 입력(선택 · 브리즈번 기준 만 나이 & 연령 감점 D-Day)",
      lblPtEnglish: "2. 영어 능력 (Part 6D.2 · 유효기간 3년)",
      btnPteRef: "ⓘ LIN 25/016 PTE 기준표",
      pteCardTitle: "📌 LIN 25/016 개정 PTE Academic 과목별 기준 (2025년 8월 7일 응시분부터 시행)",
      pteColTier: "영어 등급 (배점)",
      pteColIelts: "IELTS (L/R/W/S)",
      pteColPost: "PTE (2025.08.07 이후)",
      pteColPre: "2025.08.07 이전 응시",
      ptePreComp: "각 50점 (50 each)",
      ptePreProf: "각 65점 (65 each)",
      ptePreSup: "각 79점 (79 each)",
      lblPtOvExp: "3. 해외 숙련 경력 (Part 6D.3 · 최근 10년 내 주 20h+)",
      lblPtAuExp: "4. 호주 내 숙련 경력 (Part 6D.4 · 최근 10년 내 주 20h+)",
      lblPtEdu: "5. 최종 학력/자격 (Part 6D.7)",
      lblPtPartner: "6. 배우자/파트너 자격 또는 미혼 (Part 6D.11)",
      lblPtBonus: "7. 추가 가점 항목 (해당 항목 모두 체크 · Part 6D.6 / 6D.7A / 6D.8 / 6D.9 / 6D.10)",
      chkAuStudy: "호주 학업 요건 충족 (2년/92주 이상 CRICOS · Item 6D81 · <strong>+5점</strong>)",
      chkRegStudy: "호주 지정 지방(Regional) 캠퍼스 학업·거주 (Item 6D101 · <strong>+5점</strong>)",
      chkStem: "호주 STEM/ICT 연구석사(Research) 또는 박사 2년+ (Item 6D7A1 · LIN 26/057 · <strong>+10점</strong>)",
      chkPy: "호주 Professional Year (회계·IT·엔지니어링 1년 수료 · Item 6D61 · <strong>+5점</strong>)",
      chkCcl: "NAATI CCL 커뮤니티 언어 인증 취득 (Item 6D91 · <strong>+5점</strong>)",
      sec0_title: "호주 8개 주/준주 노미네이션 핵심 요건 & Schedule 6D 점수 구조 시각화",
      sec1_title: "호주 기술이민 Schedule 6D 법정 점수 정밀 계산기 (189 · 190 · 491 동시 산출)",
      sec1_desc: "초청 시점(Time of Invitation) 기준 나이·영어·해외 및 호주 숙련 경력(무경력·졸업생 0년 포함)·학력·파트너·추가 가점을 선택하면 Item 6D51 경력 합산 20점 상한과 만 45세 연령 상한을 반영해 189 · 190 · 491 점수를 동시에 산출합니다.",
      ssExplorerTitle: "SkillSelect 직군별 실제 초청 컷오프 검색 & 직전 연방 배정 참고치(FY25–26 20,350석) vs FY26–27 주별 실시간 접수 현황",
      ssExplorerDesc: "경력이 0년(무경력·졸업생)인 경우에도 전체 초청 직군을 제한 없이 검색하고 직전 라운드 189 최저 초청 점수·직전 회계연도(FY2025–26) 연방 배정 참고치 및 FY2026–27 각 주정부의 실시간 접수 개방/배정 대기 상태를 함께 대조할 수 있습니다.",
      ssFedRefBadge: "FY25–26 연방배정 참고: 20,350석 · FY26–27 주별 현황 대조",
      ssOccCardTitle: "1. 직군별 실제 초청 컷오프 점수 검색 & 189·190·491 전략 비교",
      lblSsOccSearch: "직군 영문·한글·ANZSCO 코드 실시간 검색",
      phSsOccSearch: "예: 254418, Nurse/간호, 261313, Engineer, Carpenter/목수...",
      thOccName: "직군명 (ANZSCO Occupation)",
      thOccCut189: "189 실제 컷오프",
      thOccVsMine: "내 189 점수 대비",
      thOccStateStrat: "190(+5) / 491(+15) 전략",
      ssQuotaCardTitle: "2. 직전 연방 배정 참고치(FY2025–26 20,350석) & SkillSelect YTD 발급 vs FY2026–27 주정부 실시간 접수 상태",
      kpi190Label: "직전 FY25–26 190 연방 배정 참고치",
      kpi190Val: "12,850석 (참고)",
      kpi190Sub: "SkillSelect 전년도 기준 · Direct PR",
      kpi491Label: "직전 FY25–26 491 연방 배정 참고치",
      kpi491Val: "7,500석 (참고)",
      kpi491Sub: "SkillSelect 전년도 기준 · 지방 5년→191",
      kpiTotalLabel: "FY25–26 합계 참고치 vs FY26–27 현황",
      kpiTotalVal: "20,350석 (FY25–26 Ref)",
      kpiTotalSub: "FY26–27 주별 개방·배정 대기 여부는 아래 표 확인",
      thQuotaState: "주/준주",
      thQuota190: "190 직전 연방배정 참고 (YTD)",
      thQuota491: "491 직전 연방배정 참고 (YTD)",
      thQuotaTotal: "직전 배정 합계 (참고)",
      thQuotaLiveStatus: "FY2026–27 주정부 실시간 접수 상태 & 발표 자리",
      thQuotaModel: "선발 모델 및 주별 컷오프·접수 조건",
      sec2_title: "8개 주/준주 노미네이션(190 · 491) 조건 검증 & 내 프로필 맞춤 매칭기",
      sec2_desc: "현재 거주 주(또는 해외)·거주 및 근무 개월 수(무경력 0개월 포함)·주당 유급 근무시간·주내 대학 졸업 여부·직군 분야(건설·보건·일반)를 선택하면 8개 주/준주의 현재 접수 상태와 상설 요건 충족 여부를 즉시 판정합니다.",
      lblScOcc: "0. (선택) ANZSCO 직종 코드 6자리 · 8개 주 직종 리스트(QSOL · WASMOL · SA · ACT · NSW) 대조",
      phScOcc: "예: 351311 (Chef) 또는 233211 (Civil Engineer) · 솔루션 가이드 연동 시 자동 입력",
      sec3_title: "491/494 → Subclass 191 영주권 전환 진단($0 소득하한) & 주정부+연방 비자비 계산기",
      sec3_desc: "Subclass 491 또는 494 비자 소지자가 3년 후 Subclass 191 영주권(Sch 1 item 1139(3)(c) · cl 191.221 / 191.222)으로 전환할 때 적용되는 최저소득 폐지($0 기준 · NOA 3개 연도 제출) 규정과 주정부 노미네이션 수수료 및 FY2026–27 연방 비자 신청비(VAC) 총합을 산출합니다.",
      exportCardTitle: "내 기술이민 점수(Schedule 6D) & 주정부 노미네이션 진단서 복사 · 인쇄(PDF) & 공식 상담 신청",
      stateEncycSubTitle: "8개 주/준주별 190·491 세부 스트림 · 거주/근무/고용계약 · 수수료 정리",
      stat191Sub: "최저소득 폐지 · ATO NOA 3개 연도 제출",
      chart1Sub: "WA는 491 고용계약·경력 면제 및 신청비 $0이 적용되며 QLD는 2026–27부터 전 스트림 주 20시간+ 유급근무(190 9개월 / 491 6개월 · 2025–26 NOA 필수) 기준이 적용됩니다.",
      chart2Sub: "나이(30점) + 영어(20점) + 경력합산(최대 20점) + 학력/STEM/호주학업/파트너 + 주정부 가점(+5/+15점) 구조입니다.",
      solCalloutTitle: "내 직군의 ANZSCO/OSCA 기술심사기관 확인 및 호주이민 실전 FAQ 안내",
      solCalloutDesc: "법무법인 박앤코 종합 비자 솔루션 가이드에서 통합 직업군 리스트(SOL)·기술심사기관 검색·이력서 기반 비자 매칭 및 호주이민 실전 FAQ 백과를 이어서 확인할 수 있습니다.",
      bioNameLink: "박창민 대표변호사 (Chang Min Park · QLS Accredited Specialist in Immigration Law)",
      bioSubHtml: "법무법인 박앤코 (PNC Legal Pty Ltd t/a Park &amp; Co Lawyers · Underwood QLD) · 공식 이메일 <a href='mailto:enquiry@parkcolawyers.com' style='color:#0E3A3E;font-weight:700;'>enquiry@parkcolawyers.com</a>",
      btnS57Diag: "🚨 s 57 · PIC 4020 통지서 진단 →",
      btnArtRev: "⚖️ 행정재심기구(ART) 재심 검토 →",
      disclaimerP1: "본 호주 일반기술이민(Subclasses 189 · 190 · 491 · 191) 및 8개 주정부 노미네이션 통합 네비게이터는 법무법인 박앤코(PNC Legal Pty Ltd t/a Park & Co Lawyers)가 1차 법령(Schedule 6D) 및 각 주정부 공식 가이드라인을 기반으로 제작한 정보 제공 도구입니다. 개별 사안에 대한 법률 자문을 대체하지 않습니다.",
      disclaimerP2Html: "주정부 할당량(Quota)과 우선 초청 직군은 수시로 변동됩니다. SkillSelect EOI에서 입증 불가능한 점수를 과장 청구(Over-claiming)할 경우 초청 시점 점수 미달(<code>cl 189.224 / 190.214 / 491.215</code>)로 비자가 거절될 수 있으므로 EOI 또는 ROI 접수 전 박창민 대표변호사(QLS Accredited Specialist in Immigration Law · 공식 문의 허브: <a class='parkco-svc-link' href='https://parklawyers.com.au/links/?lang=ko' data-ko-href='https://parklawyers.com.au/links/?lang=ko' data-en-href='https://parklawyers.com.au/links/' target='_blank' rel='noopener' style='color:#0E3A3E;font-weight:700;'>parklawyers.com.au/links</a> · 이메일: <a href='mailto:enquiry@parkcolawyers.com' style='color:#0E3A3E;font-weight:700;'>enquiry@parkcolawyers.com</a>)와 상담하시기 바랍니다.",
      footerFirmHtml: "<strong style='color:#FFFFFF;'>법무법인 박앤코 (PNC Legal Pty Ltd t/a Park &amp; Co Lawyers)</strong> · 박창민 대표변호사 (QLS Accredited Specialist in Immigration Law)",
      sec4_title: "1차 법령·8개 주정부 포털 스냅샷 바이트 무결성(SHA-256) 및 법률 면책공고 확인",
      sec4_hash_note: "아래 SHA-256 해시는 참조된 공식 법령·주정부 웹페이지 원문의 접속 상태 및 스냅샷 바이트 무결성(변조 여부)을 기록한 것이며 개별 점수 산식이나 주정부 잔여 할당량에 대한 실시간 자동 법률 보증을 의미하지 않습니다.",
      discStateTitle: "8개 주/준주(QLD~NT) 190·491 상설 요건 · 수수료 · 주의사항 백과사전 펼쳐보기",
      discChartsTitle: "배경 통계 · 8개 주 비교 차트 · Schedule 6D 배점 구조 펼쳐보기",
      discExpandHint: "클릭하여 열기"
    },
    en: {
      ariaBrandHub: "Park & Co Lawyers Unified Hub",
      ariaQuickNav: "Quick Navigation Tools",
      navBrandTitle: "Park & Co · Skilled Migration",
      navPoints: "6D Points",
      navCutoffs: "Cut-Offs",
      navStates: "8-State Match",
      nav191Cost: "191 & Fees",
      navGsmHub: "60-Q Hub",
      navFaq: "GSM FAQ",
      gkhTitle: "General Skilled Migration & State Nomination (189 · 190 · 491 · 191) 60-Question Hub · 7 Court/ART Cases · 8-State Matrix · Myth vs Law",
      gkhDesc: "Primary-source knowledge base verified as at 2026-11-12 integrating Migration Act 1958 s 93, Migration Regulations 1994 Schedule 6D, LIN 25/016, LIN 26/057, Sch 1 item 1139(3)(c), cl 191.221/191.222, reg 2.12(1)(t), 7 Federal Court & 2025–2026 ART decisions (Thapa · Grewal · Yew · Thiede-Palmer · Toor · Ali · Trivedi), and the 8-State/Territory Nomination Matrix.",
      phGkhFaqSearch: "Search 60 Q&As (e.g. 189, 190, 491, 191, EOI, ROI, invitation, LIN 25/016, partner, Grewal, Yew, 8579, NOA, s 48)...",
      gkhTabFaqs: "60 Core Q&As (G01–G60)",
      gkhTabCases: "7 Court & ART Precedents",
      gkhTabStates: "8-State Matrix & ART Stats",
      gkhTabCurrentness: "11 Legacy Myths vs Current Law (GR01–GR11)",
      gkhTabChecklists: "5 Stage Checklists (GCL01–GCL05)",
      gkhBtnOpenPortal: "Open Full GSM FAQ Portal (71 Q&As) ↗",
      brandTag: "Australia GSM Points (189 · 190 · 491 Schedule 6D) & 8-State Nomination Navigator",
      pollBtnLabel: "12/12 Federal & 8-State Snapshot Integrity Checked",
      topCta: "Official Hub",
      urgentBadge: "Schedule 6D Key Rules",
      urgentText: "65-pt Floor (LIN 19/210) · Under-45 Statutory Cap · Max 20-pt Combined Work Cap (Item 6D51) · WA $0 Fee · 491→191 $0 Min Income (3 ATO NOAs)",
      urgentLink: "State Quotas & Authority ↓",
      heroOverline: "GENERAL SKILLED MIGRATION (189 · 190 · 491 · 191) & 8-STATE NOMINATION NAVIGATOR",
      hero_title: "Australia General Skilled Migration (189 · 190 · 491) Schedule 6D Points & 8-State Nomination Navigator",
      hero_lead: "Calculate statutory Schedule 6D points (including the Item 6D51 20-point combined experience cap), search live occupation cut-offs, check onshore rules across all 8 States & Territories, and estimate Subclass 491 → 191 PR fees.",
      btnDemoFill: "Load Sample Profile",
      btnJumpCutoff: "Search 189 Cut-Offs ↓",
      btnJumpState: "8-State Eligibility Match ↓",
      btnCalcPoints: "Calculate Schedule 6D Points",
      btnCalcState: "Assess 8-State Eligibility",
      btnCalcCost: "Calculate Total Fees & 191 PR",
      ptFormHeading: "Schedule 6D 11-Factor Assessment Inputs",
      lblPtAge: "1. Age at Time of Invitation (Part 6D.1)",
      lblPtDob: "Optional Date of Birth (Auto Age & Birthday Cliff D-Day in Brisbane Time)",
      lblPtEnglish: "2. English Language Ability (Part 6D.2 · 3-Year Validity)",
      btnPteRef: "ⓘ LIN 25/016 PTE Table",
      pteCardTitle: "📌 LIN 25/016 Revised PTE Academic Component Thresholds (Effective 7 August 2025)",
      pteColTier: "English Tier (Points)",
      pteColIelts: "IELTS (L/R/W/S)",
      pteColPost: "PTE (On/After 7 Aug 2025)",
      pteColPre: "Pre-7 Aug 2025 Test",
      ptePreComp: "50 each",
      ptePreProf: "65 each",
      ptePreSup: "79 each",
      lblPtOvExp: "3. Overseas Skilled Employment (Part 6D.3 · 20h+/wk in last 10 yrs)",
      lblPtAuExp: "4. Australian Skilled Employment (Part 6D.4 · 20h+/wk in last 10 yrs)",
      lblPtEdu: "5. Educational Qualifications (Part 6D.7)",
      lblPtPartner: "6. Partner Skills or Single Status (Part 6D.11)",
      lblPtBonus: "7. Bonus Point Factors (Tick all that apply · Parts 6D.6–6D.10)",
      chkAuStudy: "Australian Study Requirement Met (≥2 academic yrs / 92 wks CRICOS · Item 6D81 · <strong>+5 pts</strong>)",
      chkRegStudy: "Study &amp; Residence in Designated Regional Australia (Item 6D101 · <strong>+5 pts</strong>)",
      chkStem: "Australian STEM/ICT Masters by Research or Doctorate ≥2 yrs (Item 6D7A1 · LIN 26/057 · <strong>+10 pts</strong>)",
      chkPy: "Australian Professional Year (Accounting / IT / Engineering 12m · Item 6D61 · <strong>+5 pts</strong>)",
      chkCcl: "NAATI CCL Credentialed Community Language (Item 6D91 · <strong>+5 pts</strong>)",
      sec0_title: "8-State Nomination Requirements & Schedule 6D Points Visual Dashboard",
      sec1_title: "Statutory Schedule 6D GSM Points Calculator (Simultaneous 189 · 190 · 491)",
      sec1_desc: "Select your age at invitation, English score, overseas/Australian skilled experience (including 0-year graduates), qualifications, partner skills, and bonus factors to compute 189, 190, and 491 scores simultaneously.",
      ssExplorerTitle: "SkillSelect Live Occupation Cut-Off Explorer & Prior FY25–26 Federal Allocation Ref (20,350) vs Live FY26–27 State Status",
      ssExplorerDesc: "Search all invited occupations·even with 0 years of experience·and compare latest 189 cut-offs, prior FY2025–26 federal allocation references, and live FY2026–27 State/Territory program intake status.",
      ssFedRefBadge: "Prior FY25–26 Fed Allocation Ref: 20,350 · Live FY26–27 State Status",
      ssOccCardTitle: "1. Live Occupation Cut-Off Search & 189 · 190 · 491 Strategy Comparison",
      lblSsOccSearch: "Live Search by Occupation Name or ANZSCO Code",
      phSsOccSearch: "e.g. 254418, Registered Nurse, 261313, Engineer, Carpenter...",
      thOccName: "Occupation (ANZSCO)",
      thOccCut189: "Latest 189 Cut-Off",
      thOccVsMine: "vs Your 189 Score",
      thOccStateStrat: "190 (+5) / 491 (+15) Strategy",
      ssQuotaCardTitle: "2. Prior FY2025–26 Federal Allocation Reference (20,350) & YTD Nominations vs Live FY2026–27 State Program Status",
      kpi190Label: "Prior FY25–26 190 Federal Ref",
      kpi190Val: "12,850 (FY25–26 Ref)",
      kpi190Sub: "Prior SkillSelect baseline · Direct PR",
      kpi491Label: "Prior FY25–26 491 Federal Ref",
      kpi491Val: "7,500 (FY25–26 Ref)",
      kpi491Sub: "Prior SkillSelect baseline · Regional 5-Yr",
      kpiTotalLabel: "FY25–26 Total Ref vs FY26–27 Live",
      kpiTotalVal: "20,350 (FY25–26 Ref)",
      kpiTotalSub: "Check live FY26–27 state status & published places below",
      thQuotaState: "State",
      thQuota190: "190 Prior FY25–26 Ref (YTD)",
      thQuota491: "491 Prior FY25–26 Ref (YTD)",
      thQuotaTotal: "Prior FY25–26 Total Ref",
      thQuotaLiveStatus: "Live FY2026–27 State Program Status & Published Places",
      thQuotaModel: "Selection Model & Live Intake Notes",
      sec2_title: "8-State & Territory (QLD–NT) Nomination Eligibility Combinator",
      sec2_desc: "Select your current jurisdiction (or offshore), residence/work months (0 allowed), weekly paid hours, local study, and industry sector to check live program intake status and standing eligibility.",
      lblScOcc: "0. (Optional) 6-Digit ANZSCO Code · Cross-Check 8-State Occupation Lists (QSOL, WASMOL, SA, ACT, NSW)",
      phScOcc: "e.g., 351311 (Chef) or 233211 (Civil Engineer) · Auto-filled via Solution Guide link",
      sec3_title: "491/494 → Subclass 191 PR Transition ($0 Min Income) & Total Fee Calculator",
      sec3_desc: "Assess Subclass 191 permanent residency transition rules ($0 minimum taxable income · 3 ATO NOAs) and total State Nomination + FY2026–27 Federal VAC charges.",
      exportCardTitle: "Copy, Print (PDF) & Enquire Online with Your GSM Points & State Nomination Brief",
      stateEncycSubTitle: "8-State/Territory 190 & 491 Streams, Residency/Work Rules & Nomination Fees",
      stat191Sub: "No min income · 3 yrs ATO NOAs required",
      chart1Sub: "WA waives nomination fees ($0) & 491 job offers; QLD 2026–27 requires ≥20 paid hrs/wk across all streams (9m 190 / 6m 491 + 2025–26 ATO NOA).",
      chart2Sub: "Age (30) + English (20) + Combined Work (max 20) + Qualifications/STEM/AU Study/Partner + State Nomination (+5/+15).",
      solCalloutTitle: "Check Your ANZSCO/OSCA Assessing Authority & Practical Immigration FAQs",
      solCalloutDesc: "Use the Park & Co Visa Solution Guide to search the unified Skilled Occupation List (SOL), verify assessing authorities, match your resume, and browse our Practical Immigration FAQ Portal.",
      bioNameLink: "Chang Min Park · Legal Practitioner Director (QLS Accredited Specialist in Immigration Law)",
      bioSubHtml: "PNC Legal Pty Ltd t/a Park &amp; Co Lawyers (Underwood QLD) · Official Email <a href='mailto:enquiry@parkcolawyers.com' style='color:#0E3A3E;font-weight:700;'>enquiry@parkcolawyers.com</a>",
      btnS57Diag: "🚨 s 57 · PIC 4020 Notice Triage →",
      btnArtRev: "⚖️ ART Tribunal Review Assessment →",
      disclaimerP1: "This Australia General Skilled Migration (Subclasses 189 · 190 · 491 · 191) and 8-State Nomination Navigator is a general legal information tool prepared by PNC Legal Pty Ltd t/a Park & Co Lawyers from primary legislation (Schedule 6D) and official State/Territory guidelines. It does not constitute legal advice for individual matters.",
      disclaimerP2Html: "State nomination allocations and priority occupations change without notice. Over-claiming unsubstantiated points in a SkillSelect EOI can lead to visa refusal for failing the invitation score test (<code>cl 189.224 / 190.214 / 491.215</code>). Before lodging an EOI or ROI, consult Chang Min Park (QLS Accredited Specialist in Immigration Law · Official Hub: <a class='parkco-svc-link' href='https://parklawyers.com.au/links/' data-ko-href='https://parklawyers.com.au/links/?lang=ko' data-en-href='https://parklawyers.com.au/links/' target='_blank' rel='noopener' style='color:#0E3A3E;font-weight:700;'>parklawyers.com.au/links</a> · Email: <a href='mailto:enquiry@parkcolawyers.com' style='color:#0E3A3E;font-weight:700;'>enquiry@parkcolawyers.com</a>).",
      footerFirmHtml: "<strong style='color:#FFFFFF;'>PNC Legal Pty Ltd t/a Park &amp; Co Lawyers</strong> · Chang Min Park, Legal Practitioner Director (QLS Accredited Specialist in Immigration Law)",
      sec4_title: "Primary Statutory & 8-State Portal Snapshot Byte-Integrity (SHA-256) & Legal Disclaimer",
      sec4_hash_note: "SHA-256 hashes below record HTTP reachability and fetched source snapshot byte-integrity only. They do not constitute automated legal certification of individual eligibility calculations or real-time state quota availability.",
      discStateTitle: "Expand 8-State/Territory (QLD–NT) Standing 190 & 491 Rules, Fees & Key Traps",
      discChartsTitle: "Expand Background Statistics, 8-State Comparison Charts & Schedule 6D Breakdown",
      discExpandHint: "Click to expand"
    }
  };

  const STATE_RULES = {
    QLD: {
      name: "Queensland (QLD · Migration Queensland)",
      portal: "https://www.migration.qld.gov.au/visa-options/skilled-visas",
      process: "SkillSelect EOI(715일 이내) + Migration Queensland 신규 단일 서브클래스(190 또는 491 택1) ROI 필수 (온쇼어는 2025–26 ATO NOA 필수)",
      process_en: "SkillSelect EOI (≤715 days old) + Mandatory New Single-Subclass (190 OR 491) Migration Queensland ROI (2025–26 ATO NOA required onshore)",
      fee: "$630.30 AUD (Onshore GST 포함) / $573.00 AUD (Offshore) · 초청 후 14일 내 납부",
      fee_en: "$630.30 AUD (Onshore incl. GST) / $573.00 AUD (Offshore) · payable within 14 days of invitation",
      minMonths190: 9,
      minMonths491: 6,
      minHours190: 20,
      minHours491: 20,
      streams: [
        "1. Skilled Workers Living in QLD (Onshore · QSOL 209개 직군): 전 스트림 최소 유급 근무시간이 주 30시간→주 20시간 이상(캐주얼 및 복수 적격 직장 합산 허용)으로 완화! 190은 ROI 직전 12개월 중 최소 9개월 QLD 거주·근무, 491은 직전 9개월 중 최소 6개월 지방(Regional) QLD 거주·근무 필요. 향후 별도 12개월 고용계약 의무는 폐지되었으나 노미네이션 승인까지 재직 유지 및 승인 후 거주 서약(190 2년 / 491 지방 3년) 필수. 온쇼어 전 지원자 2025–26 소득세 신고 및 ATO NOA 수령 후 ROI 제출 필수(테이크어웨이·패스트푸드 매장 Chef/Cook 제외).",
        "2. Queensland University Graduates (190 & 491): 2022년 7월 1일 이후 QLD 소재 대학에서 학사·석사·박사 학위를 100% 이수한 졸업생(학위 전공과 지명 직군 무관). 190은 직전 12개월 중 9개월, 491은 지방 QLD 직전 9개월 중 6개월간 주 20시간 이상 유급 근무 시 적격 · 특히 지명 직군·동일 ANZSCO 3자리 직군뿐만 아니라 모든 ANZSCO Skill Level 1 직무 근무도 인정!",
        "3. Building & Construction Workers in QLD (190 & 491): 건설 우선 직군 종사자는 ROI 직전 최소 3개월 연속 QLD 거주 및 주 20시간 이상 유급 근무만으로 적격하며 가능한 한 190 영주비자 지명을 우선 추진.",
        "4. Small Business Owners in Regional QLD (491 전용): 기존 사업체 인수(Pathway 1) 경로는 폐지. 창업(Start-up) 경로는 2024년 6월 1일~2025년 9월 19일 사이 창업한 수익성 사업체(본인 또는 배우자 합산 지분 100%, 직전 12개월 매출 $200,000 이상)에 한해 2027년 4월 30일 이전까지만 ROI 접수 가능(2025.05.01~09.19 등록분은 2년 운영기간 요건 면제).",
        "5. Skilled Workers Living Outside Australia (Offshore · QSOL 97개 직군): 학위·자격 취득 후 최근 3년 이내 최소 1년 이상 지명(또는 동일 3자리 ANZSCO) 직군 주 20시간 이상 경력 보유자 · ROI·초청·노미네이션 시점에 현재 재직 중일 필요 없음!"
      ],
      streams_en: [
        "1. Skilled Workers Living in QLD (Onshore · 209 QSOL Occupations): Minimum paid work reduced from 30h/wk to ≥20 paid hours/week (casual and combined eligible jobs accepted)! 190 requires living & working in QLD for ≥9 of the last 12 months; 491 requires living & working in Regional QLD for ≥6 of the last 9 months. Separate future 12m job-offer contract removed (must maintain employment through nomination + 2-yr QLD [190] / 3-yr Regional QLD [491] post-grant commitment). All onshore applicants must hold their 2025–26 ATO Notice of Assessment (NOA) before submitting an ROI (Chefs/Cooks excluded in takeaway/fast-food).",
        "2. Queensland University Graduates (190 & 491): Bachelor, Masters, or PhD 100% completed in QLD and graduated after 1 July 2022 (degree need not match nominated occupation). Requires ≥9 of last 12m (190) or ≥6 of last 9m in Regional QLD (491) at ≥20 paid hrs/wk in nominated occupation, same 3-digit ANZSCO, OR ANY Skill Level 1 occupation!",
        "3. Building & Construction Workers in QLD (190 & 491): Requires ≥3 continuous months living & working in QLD (≥20 paid hrs/wk) immediately before ROI; MQ aims to nominate for Subclass 190 wherever possible.",
        "4. Small Business Owners in Regional QLD (491 only): Business purchase pathway is closed. Start-up pathway is open only to profitable businesses started between 1 June 2024 and 19 September 2025 (100% owned alone or with spouse/de facto, ≥$200,000 turnover in prior 12m; ROIs must be lodged before 30 April 2027; businesses registered 1 May–19 Sep 2025 exempt from 2-yr operation rule).",
        "5. Skilled Workers Living Outside Australia (Offshore · 97 QSOL Occupations): ≥1 year post-qualification experience within the last 3 years (≥20 hrs/wk) in nominated or 3-digit ANZSCO occupation · NOT required to be currently employed at ROI, invitation, or nomination!"
      ],
      traps: "⚠️ [2026–27 MQ 핵심 변경 (2026.10.30 발표 · 11.06 ROI 개시)] ① 전년도 ROI는 이월되지 않으며 1인당 1개의 활성 ROI(190 또는 491 중 단일 선택, 제출 후 수정 불가)만 허용됩니다. ② 온쇼어 신청자는 반드시 2025–26 회계연도 세금신고 후 ATO NOA를 먼저 발급받아야 ROI 접수가 가능합니다. 주당 유급근무 기준은 전 스트림 주 20시간 이상으로 완화되었습니다.",
      traps_en: "⚠️ [2026–27 MQ Key Changes (Published 30 Oct 2026 · ROIs Open 6 Nov 2026)] ① Prior ROIs do not carry over · lodge one new single-subclass ROI (190 OR 491; cannot edit once submitted). ② Onshore applicants MUST hold their 2025–26 ATO Notice of Assessment (NOA) before submitting an ROI, and minimum paid work is now ≥20 hrs/wk across all streams."
    },
    NSW: {
      name: "New South Wales (NSW · Investment NSW)",
      portal: "https://www.nsw.gov.au/visas-and-migration/skilled-visas",
      process: "190 & 491 Path 2는 SkillSelect EOI 초청 전용 (별도 ROI 없음) / 491 Path 1 & Path 3는 Investment NSW 직접 신청(Direct Application)",
      process_en: "190 & 491 Path 2 by EOI Invitation Only (No ROI) / 491 Path 1 & Path 3 via Direct Application to Investment NSW",
      fee: "$346.50 AUD (Onshore GST 포함) / $315.00 AUD (Offshore)",
      fee_en: "$346.50 AUD (Onshore incl. GST) / $315.00 AUD (Offshore)",
      minMonths190: 6,
      minMonths491: 3,
      minHours190: 20,
      minHours491: 20,
      streams: [
        "1. Subclass 190 (EOI Invitation Only): NSW Skills List 대상 섹터(건설, 재생에너지, 케어경제, 디지털/사이버, 농업, 첨단제조) 직군 + NSW 내 최소 6개월 연속 거주(또는 해외 6개월 연속 거주).",
        "2. Subclass 491 · Pathway 1 (Work in Regional NSW · 직접 신청!): 지정 지방 NSW의 단일 고용주(Single Regional NSW Employer) 아래에서 지명 직군(주 20h+)으로 최소 6개월 연속 근무 + 연봉이 TSMIT/CSIT($76,515 / FY26–27 $79,423 비례 환산) 이상인 경우 초청 대기 없이 직접 노미네이션 신청 가능!",
        "3. Subclass 491 · Pathway 2 (Investment NSW EOI 초청): NSW(또는 해외) 3개월 연속 거주자 중 SkillSelect EOI에서 선발.",
        "4. Subclass 491 · Pathway 3 (Regional NSW Graduate · 직접 신청!): 최근 2년 이내에 지방 NSW 캠퍼스에서 학사(Bachelor) 이상 학위를 마친 졸업생 · 경력 및 잡오퍼 없이 직접 신청 가능!"
      ],
      streams_en: [
        "1. Subclass 190 (EOI Invitation Only): NSW Skills List target sectors (Construction, Renewables, Care Economy, Digital/Cyber, Agri, Advanced Manufacturing) + ≥6 months continuous residence in NSW (or offshore).",
        "2. Subclass 491 · Pathway 1 (Work in Regional NSW · Direct Application): ≥6 months continuous employment (≥20h/wk) with a single Regional NSW employer in your nominated/closely related occupation paid at or above TSMIT/CSIT ($76,515 / $79,423 pro-rata).",
        "3. Subclass 491 · Pathway 2 (Investment NSW EOI Invitation): Selected from SkillSelect EOI with ≥3 months continuous residence in NSW or offshore.",
        "4. Subclass 491 · Pathway 3 (Regional NSW Graduate · Direct Application): Completed a Bachelor or higher degree at a Regional NSW campus within the last 2 years · no work experience or job offer required!"
      ],
      traps: "💡 팁: 지방 NSW에서 6개월간 TSMIT/CSIT 이상 급여를 받으며 일하고 있다면 초청장을 기다리지 않고 491 Pathway 1로 직접 신청(Direct Application)할 수 있습니다.",
      traps_en: "💡 Tip: If you have worked 6 months in Regional NSW earning ≥TSMIT/CSIT or graduated from a Regional NSW university within 2 years, apply directly under 491 Pathway 1 or 3 without waiting for an EOI invitation!"
    },
    VIC: {
      name: "Victoria (VIC · Live in Melbourne)",
      portal: "https://liveinmelbourne.vic.gov.au/migrate/skilled-migration-visas",
      process: "SkillSelect EOI + Live in Melbourne ROI 필수 (Victorian Points Test 랭킹)",
      process_en: "SkillSelect EOI + Mandatory Live in Melbourne ROI (Ranked on Earnings & Priority Sectors)",
      fee: "$264.00 AUD 합계 (ROI 접수비 $66 [연 1회] + Nomination 신청비 $198 · GST 포함)",
      fee_en: "$264.00 AUD Total (ROI $66 + Nomination $198 incl. GST)",
      minMonths190: 0,
      minMonths491: 1,
      minHours190: 20,
      minHours491: 20,
      streams: [
        "1. Subclass 190 (Onshore & Offshore): 빅토리아 거주자 및 해외 신청자 모두 가능. 온쇼어 신청자는 빅토리아 내 물리적 사업장을 둔 고용주로부터 받는 숙련 직무(ANZSCO Skill Level 1–3) 연간 추정 소득(Estimated Annual Earnings)이 가장 핵심적인 선발 지표로 작용.",
        "2. Subclass 491 (Onshore Regional & Offshore): 온쇼어 신청자가 491 ROI를 제출하려면 반드시 지정 지방 빅토리아(Regional Victoria)에 거주하면서 동시에 지방 빅토리아 내 숙련 직무(ANZSCO 1–3)에 재직 중이어야 함.",
        "3. 우선 선발 섹터: 보건·의료(Health), 사회복지(Social Services), 교육(특히 유아교사 Early Childhood), 건설(Construction), 신에너지, 디지털 경제(190 온쇼어), 호스피탈리티·관광(491 지방)."
      ],
      streams_en: [
        "1. Subclass 190 (Onshore & Offshore): Open to VIC residents and offshore applicants. For onshore applicants, Estimated Annual Earnings from skilled employment (ANZSCO Skill Level 1–3) with a physically present VIC employer is a primary ranking factor.",
        "2. Subclass 491 (Onshore Regional & Offshore): Onshore applicants must live AND work in skilled employment (ANZSCO 1–3) in designated Regional Victoria to lodge a 491 ROI.",
        "3. Priority Sectors: Health, Social Services, Education (Early Childhood), Construction, New Energy, Digital Economy (190 onshore), and Hospitality/Tourism (491 regional)."
      ],
      traps: "⚠️ 빅토리아 온쇼어 190은 최소 근무 개월 수 제한은 없으나 ROI에 기재한 연간 소득(Earnings)을 급여명세서·고용계약서로 100% 입증하지 못하면 노미네이션이 즉시 거절됩니다.",
      traps_en: "⚠️ VIC onshore 190 has no minimum prior employment duration, but failure to substantiate the exact Estimated Annual Earnings claimed in your ROI results in immediate nomination refusal."
    },
    WA: {
      name: "Western Australia (WA · Migration WA)",
      portal: "https://migration.wa.gov.au/our-services-support/state-nominated-migration-program",
      process: "별도 ROI 없음 · 매월 SkillSelect EOI에서 직접 초청 (WA 거주자 최우선 선발)",
      process_en: "No separate ROI · Direct monthly invitations from SkillSelect EOI (WA residents ranked #1)",
      fee: "$0 AUD (서호주 주정부 노미네이션 수수료 전면 무료!)",
      fee_en: "$0 AUD (Zero State Nomination Application Fee!)",
      minMonths190: 0,
      minMonths491: 0,
      minHours190: 35,
      minHours491: 0,
      streams: [
        "1. General Stream · WASMOL Schedule 1 (보건·의료직군): 최근 10년 내 호주 또는 해외 경력 1년 이상(주 20h+). 190은 WA 내 6개월 이상 풀타임 고용계약(주 35h+, 최대 2개 계약 합산) 필요, 491은 고용계약 불요!",
        "2. General Stream · WASMOL Schedule 2 (일반 및 우선직군): WA 주정부 차원의 사전 경력 요건 없음(0개월)! 190은 WA 내 6개월 풀타임 고용계약이 필요하나 건축·건설(Building & Construction) 직군은 190 고용계약마저 전면 면제! 491은 전 직군 고용계약 불요!",
        "3. Graduate Stream (Higher Education & VET Cert III+): 서호주 내 대학 또는 VET(Cert III 이상)에서 2년(92주) 이상 대면 학업 수료 시 190·491 모두 경력 면제 & 고용계약 면제!",
        "4. 우선 선발 순위: WA 거주자(Onshore WA) > 타 주 거주자 및 해외 신청자. 4대 우선 산업(건설, 의료·사회복지, 호스피탈리티·관광, 교육)."
      ],
      streams_en: [
        "1. General Stream · WASMOL Schedule 1 (Health & Medical): ≥1 yr AU/overseas experience in last 10 yrs. 190 requires a 6-month full-time (≥35h/wk) WA employment contract; 491 requires NO employment contract!",
        "2. General Stream · WASMOL Schedule 2: Zero prior work experience required! 190 requires a 6-month WA full-time contract (waived completely for Building & Construction occupations!). 491 requires NO employment contract!",
        "3. Graduate Stream (Higher Education & VET Cert III+): 2 years (92 weeks) WA face-to-face study waives both work experience AND employment contracts for both 190 and 491!",
        "4. Ranking Priority: WA residents > Interstate/Offshore across 4 priority sectors (Building & Construction, Healthcare & Social Assistance, Hospitality & Tourism, Education & Training)."
      ],
      traps: "💡 서호주(WA)는 호주 8개 주 중 유일하게 신청비가 $0이고 정착자금(Settlement Funds) 증빙도 폐지되었습니다. WA 졸업생과 491 신청자에게 고용계약서를 요구하지 않아 조건이 가장 유리한 주입니다.",
      traps_en: "💡 Western Australia is the only state charging $0 nomination fee, has abolished settlement fund requirements, and waives job offers for WA Graduates and all 491 applicants."
    },
    SA: {
      name: "South Australia (SA · Skilled & Business Migration SA)",
      portal: "https://www.migration.sa.gov.au/visa-options/skilled-visas",
      process: "온쇼어 3개 스트림은 SA ROI 필수 (ROI 무료) / 오프쇼어는 SkillSelect EOI에서 직접 초청",
      process_en: "Onshore streams require SA ROI (free) / Offshore selected directly from SkillSelect EOI",
      fee: "$394.00 AUD (노미네이션 신청 시 납부)",
      fee_en: "$394.00 AUD (Payable upon full nomination application)",
      minMonths190: 12,
      minMonths491: 6,
      minHours190: 30,
      minHours491: 20,
      streams: [
        "1. Skilled Employment in SA (Onshore): SA 내 12개월 이상 거주 + 190은 통상 12개월(직군별 6~12개월) 주 30시간(격주 60시간) 이상 숙련 근무 / 491은 6개월 이상 주 20시간 이상 숙련 근무.",
        "2. South Australian Graduates: SA에서 CRICOS 과정의 75% 이상 이수(최소 12개월 거주). 190은 통상 6개월(주 30h+), 491은 3~6개월(주 20h+) 전공 관련 근무 시 우대.",
        "3. Outer Regional SA: 애들레이드 대도시권 외곽(Outer Regional SA)에서 거주·근무 시 190은 9개월(주 30h+), 491은 6개월(주 20h+)로 요건 완화.",
        "4. Offshore Stream: EOI 직접 초청. 최근 5년 내 3년 이상 경력(건설 기능직은 최근 3년 내 1년 경력) 보유자."
      ],
      streams_en: [
        "1. Skilled Employment in SA (Onshore): ≥12 months SA residence + 190 typically requires 12 months (6–12m by occupation) working ≥30h/wk (60h/fortnight); 491 requires ≥6 months working ≥20h/wk.",
        "2. South Australian Graduates: Completed ≥75% of CRICOS study in SA (≥12m residence). Concessional work thresholds (typically 6m @ 30h/wk for 190; 3–6m @ 20h/wk for 491).",
        "3. Outer Regional SA: Living and working outside Greater Adelaide reduces thresholds (9m @ 30h/wk for 190; 6m @ 20h/wk for 491).",
        "4. Offshore Stream: Direct EOI invitation with ≥3 years experience in last 5 years (1 year in last 3 years for construction trades)."
      ],
      traps: "⚠️ 남호주(SA) 온쇼어 190은 주당 30시간(격주 60시간) 이상 근무가 핵심 기준이므로 주 20~25시간 파트타임 근무자는 491 트랙으로 먼저 진입하거나 근무시간을 늘려야 합니다.",
      traps_en: "⚠️ SA onshore 190 strictly requires ≥30 hours/week (60h/fortnight); applicants working 20–25h/wk should target 491 or increase hours."
    },
    TAS: {
      name: "Tasmania (TAS · Migration Tasmania Gateway)",
      portal: "https://www.migration.tas.gov.au/skilled_migration",
      process: "Migration Tasmania Gateway (ROI) 필수 · Gold / Green / Orange-Plus / Orange Pass 4단계 우선순위 부여",
      process_en: "Migration Tasmania Gateway (ROI) Mandatory · Ranked via Gold / Green / Orange-Plus / Orange Pass",
      fee: "$425.70 AUD ($387 + GST $38.70, ROI 접수 자체는 무료)",
      fee_en: "$425.70 AUD ($387 + $38.70 GST; Gateway ROI is free)",
      minMonths190: 6,
      minMonths491: 6,
      minHours190: 20,
      minHours491: 20,
      streams: [
        "1. Tasmanian Skilled Employment (TSE): 주 20시간 이상 숙련 근무 기준 · 190은 보건·교육 직군(TOSL) 6개월, 일반 TOSL 직군 9개월, 비-TOSL 직군(연봉 $57k+ 충족) 15개월 근무 필요. 491은 Skill 1–3 직무 6개월(주 20h+) 근무로 충족!",
        "2. Tasmanian Skilled Graduate (TSG): 190은 TAS 내 2년(92주) 풀타임 학업·거주, 491은 TAS 내 1년(40주+) 풀타임 학업·거주 (기본 자격에는 취업 요건이 없으나 취업 시 Gold/Green Pass 획득).",
        "3. Tasmanian Established Resident (TER): TAS 내 장기 거주자 · 190은 3년 이상 거주(+12~18개월 근무), 491은 2년 이상 거주(+6~12개월 근무).",
        "4. Tasmanian Business Operator (491 전용): TAS 내 본인 사업체 12개월 이상 운영 + 개인 과세소득 $67,509(TSMIT 85%) 이상.",
        "5. Overseas Applicant (Job Offer / OSOP): 보건·교육 정식 잡오퍼 보유 시 해외에서도 190 가능, 일반 직군 잡오퍼는 491."
      ],
      streams_en: [
        "1. Tasmanian Skilled Employment (TSE): Working ≥20h/wk · 190 requires 6m (Health/Allied Health/Education TOSL), 9m (general TOSL), or 15m (non-TOSL earning ≥$57k). 491 requires 6m (≥20h/wk) in any ANZSCO Skill 1–3 role!",
        "2. Tasmanian Skilled Graduate (TSG): 190 requires 2 yrs (92 wks) TAS study & residence; 491 requires 1 yr (40 wks) TAS study & residence (skilled employment elevates pass to Gold/Green).",
        "3. Tasmanian Established Resident (TER): Long-term TAS residents · 3+ yrs residence for 190; 2+ yrs residence for 491.",
        "4. Tasmanian Business Operator (491 only): 12m qualifying TAS business operation yielding ≥$67,509 personal taxable income (85% of TSMIT).",
        "5. Overseas Applicant (Job Offer / OSOP): Formal job offer in Health/Education qualifies for 190 offshore; other occupations qualify for 491."
      ],
      traps: "💡 태즈메이니아는 Gateway에서 Gold Pass(즉시 초청) 또는 Green Pass(8주 내 초청 보장)에 해당하는 속성(Priority Attributes)을 몇 개 확보하는지가 당락을 좌우합니다.",
      traps_en: "💡 Securing Gold Pass (immediate invitation) or Green Pass (invitation within 8 weeks) priority attributes in the Migration Tasmania Gateway is decisive."
    },
    ACT: {
      name: "Australian Capital Territory (ACT · Canberra Matrix)",
      portal: "https://www.act.gov.au/migration/skilled-migrants",
      process: "SkillSelect EOI + Canberra Matrix (연방 점수와 별개인 캔버라 자체 배점표) 필수",
      process_en: "SkillSelect EOI + Mandatory Canberra Matrix (Separate territory scoring system)",
      fee: "$385.00 AUD 합계 (Matrix 제출비 $27.50 + Nomination 신청비 $357.50 / ACT 박사 스트림은 $0 무료)",
      fee_en: "$385.00 AUD Total ($27.50 Matrix + $357.50 Nomination / $0 for ACT Doctorate Stream)",
      minMonths190: 6,
      minMonths491: 3,
      minHours190: 30,
      minHours491: 15,
      streams: [
        "1. Canberra Resident · 190: 캔버라 6개월 이상 거주 + 직전 30주 중 최소 26주간 주 30시간 이상 유급 근무(최소 주급 $1,175 또는 시급 $31 이상) + Proficient(IELTS 7.0) 이상 영어 필수 (단, 요리사 351311 및 ANZSCO Skill Level 3–5 직군은 Competent 6.0 허용).",
        "2. Canberra Resident · 491: 캔버라 3개월 이상 거주 + 직전 15주 중 최소 13주간 주 15시간 이상 유급 근무(어워드 또는 시장 임금 이상 · 자영업자는 주 $610 이상 소득 기준, 기존 주 20시간에서 완화) + Competent 영어 가능.",
        "3. ACT Doctorate Streamlined Nomination: ACT 소재 대학 박사(PhD) 수료자는 ACT Critical Skills List, 취업·소득 요건, 영어 상향 요건 및 신청비($0)가 모두 면제!",
        "4. Small Business Owner (SBO) & 457/482 Holder Stream: ACT 사업체 지분 51%+ 보유·연매출 $200k·호주인 고용(190 6개월 / 491 3개월) 또는 ACT 스폰서 아래 482 비자로 6개월 이상 근무 시 Critical Skills List 면제."
      ],
      streams_en: [
        "1. Canberra Resident · 190: ≥6m ACT residence + paid work ≥30h/wk in at least 26 of the last 30 weeks (min $1,175/wk or $31/hr) + Proficient English (IELTS 7.0+), unless Chef 351311 or ANZSCO Skill 3–5.",
        "2. Canberra Resident · 491: ≥3m ACT residence + paid work ≥15h/wk in at least 13 of the last 15 weeks (award or market rate; the $610/wk test applies to self-employed applicants; reduced from 20h/wk) + Competent English.",
        "3. ACT Doctorate Streamlined Nomination: ANU/ACT PhD graduates are exempt from the ACT Critical Skills List, employment/income thresholds, higher English, and pay $0 fee!",
        "4. Small Business Owner (SBO) & 457/482 Holder Stream: 51%+ business ownership ($200k turnover) or 6m working in ACT on a 482 visa with an ACT sponsor waives the Critical Skills List requirement."
      ],
      traps: "⚠️ 캔버라(ACT) 거주자 스트림은 유급 휴가 한도 및 주당 근무시간(190은 30주 중 26주 주 30h+, 491은 15주 중 13주 주 15h+)을 단 1주라도 놓치면 Matrix 접수 자격이 박탈되므로 급여명세서 주수 계산을 꼼꼼히 확인해야 합니다.",
      traps_en: "⚠️ ACT strictly audits weekly payslips: missing even 1 qualifying week (26/30 weeks @ 30h+ for 190; 13/15 weeks @ 15h+ for 491) voids Canberra Matrix eligibility."
    },
    NT: {
      name: "Northern Territory (NT · MigrationNT)",
      portal: "https://theterritory.com.au/migrate/migrate-to-work/northern-territory-government-visa-nomination",
      process: "별도 ROI 대기열 없음 · SkillSelect EOI 후 MigrationNT 포털(visas.nt.gov.au)에 직접 노미네이션 신청 (점수순이 아닌 자격 심사제)",
      process_en: "No separate ROI queue · Direct application via MigrationNT portal (visas.nt.gov.au) after lodging EOI",
      fee: "$300.00 AUD (Direct Application)",
      fee_en: "$300.00 AUD (Direct Application)",
      minMonths190: 6,
      minMonths491: 6,
      minHours190: 35,
      minHours491: 35,
      streams: [
        "1. NT Graduates (Onshore): NT 소재 교육기관에서 2년(4학기) 이상 풀타임 학업 수료. 졸업 후 NT에서 6개월 이상 풀타임 취업 가능 비자로 거주하며 전공 관련 근무 시 190 신청 가능 (비자 기간 부족 시 즉시 491 신청 가능).",
        "2. Other NT Residents (Non-Graduate Onshore): NT 내 6개월 연속 거주 + 지명 직군에서 6개월 연속 풀타임(주 35시간 이상) 근무 + 향후 12개월 고용보장.",
        "3. Offshore Streams (491 전용 · 3대 트랙): ① Priority Occupations Stream (NTOMOL 직군 + 경력 1년+ + 정착자금 독신 $35k/부부 $50k), ② Family Stream (NT에 12개월 이상 거주 중인 시민권/영주권 친척 보유), ③ Job Offer Stream (NT 기업 12개월 풀타임 잡오퍼)."
      ],
      streams_en: [
        "1. NT Graduates (Onshore): Completed ≥2 years (4 semesters) full-time study in NT. Eligible for 190 after 6 months post-study full-time skilled residence/work in NT (or immediate 491 if visa expiring).",
        "2. Other NT Residents (Non-Graduate Onshore): ≥6 months continuous NT residence + ≥6 months full-time (≥35h/wk) employment in nominated occupation + 12 months ongoing job offer.",
        "3. Offshore Streams (491 only · 3 tracks): ① Priority Occupations (NTOMOL + 1yr exp + $35k single / $50k couple funds), ② Family Stream (eligible relative living in NT ≥12m), ③ Job Offer Stream (12m full-time NT job offer)."
      ],
      traps: "⚠️ 노던준주(NT)는 비자 승인 후 최소 3년간 NT에 거주·근무하겠다는 서약서(Commitment Declaration)를 받으며 타 주 이주 동의서(Release Letter)를 발급해 주지 않습니다.",
      traps_en: "⚠️ NT requires a formal 3-year post-grant NT residence/work Commitment Declaration and strictly refuses to issue interstate Release Letters."
    }
  };

  function fmtAUD(n) {
    return "$" + Number(n).toLocaleString("en-AU", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }

  /* 1. Render SVG Charts (Park & Co 2026 Rebrand Kit Palette) */
  function renderCharts() {
    const en = STATE.lang === "en";
    const stateChart = document.getElementById("svg-state-months-chart");
    if (stateChart) {
      stateChart.innerHTML = `
        <svg viewBox="0 0 680 275" width="100%" style="display:block;height:auto;font-family:'Pretendard Variable','Manrope',sans-serif;">
          <rect x="0" y="0" width="680" height="275" rx="10" fill="#FCFAF6"/>
          <line x1="55" y1="215" x2="655" y2="215" stroke="#DED6C8" stroke-width="1.5"/>
          <!-- QLD -->
          <rect x="68" y="98" width="22" height="117" rx="4" fill="#7A1F2B"/>
          <rect x="92" y="137" width="22" height="78" rx="4" fill="#B67A1E"/>
          <text x="79" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">9m</text>
          <text x="103" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">6m</text>
          <text x="91" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">QLD</text>
          <text x="91" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$630.30</text>

          <!-- NSW -->
          <rect x="142" y="137" width="22" height="78" rx="4" fill="#7A1F2B"/>
          <rect x="166" y="176" width="22" height="39" rx="4" fill="#B67A1E"/>
          <text x="153" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">6m</text>
          <text x="177" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">3–6m</text>
          <text x="165" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">NSW</text>
          <text x="165" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$346.50</text>

          <!-- VIC -->
          <rect x="216" y="195" width="22" height="20" rx="4" fill="#7A1F2B"/>
          <rect x="240" y="185" width="22" height="30" rx="4" fill="#B67A1E"/>
          <text x="227" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7A1F2B">${en ? "Salary" : "연봉심사"}</text>
          <text x="251" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6B4A1F">${en ? "Reg Job" : "재직필수"}</text>
          <text x="239" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">VIC</text>
          <text x="239" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$264.00</text>

          <!-- WA -->
          <rect x="290" y="198" width="22" height="17" rx="4" fill="#2E6B4F"/>
          <rect x="314" y="204" width="22" height="11" rx="4" fill="#2E6B4F"/>
          <text x="313" y="190" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2E6B4F">${en ? "0m (Contract/Waived)" : "0m (계약/면제)"}</text>
          <text x="313" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#2E6B4F">WA</text>
          <text x="313" y="250" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2E6B4F">${en ? "$0 (FREE!)" : "$0 (무료!)"}</text>

          <!-- SA -->
          <rect x="364" y="59" width="22" height="156" rx="4" fill="#7A1F2B"/>
          <rect x="388" y="137" width="22" height="78" rx="4" fill="#B67A1E"/>
          <text x="375" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">6–12m</text>
          <text x="399" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">6m</text>
          <text x="387" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">SA</text>
          <text x="387" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$394.00</text>

          <!-- TAS -->
          <rect x="438" y="98" width="22" height="117" rx="4" fill="#7A1F2B"/>
          <rect x="462" y="137" width="22" height="78" rx="4" fill="#B67A1E"/>
          <text x="449" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">6–15m</text>
          <text x="473" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">6m</text>
          <text x="461" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">TAS</text>
          <text x="461" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$425.70</text>

          <!-- ACT -->
          <rect x="512" y="137" width="22" height="78" rx="4" fill="#7A1F2B"/>
          <rect x="536" y="176" width="22" height="39" rx="4" fill="#B67A1E"/>
          <text x="523" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">6m(26w)</text>
          <text x="547" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">3m(13w)</text>
          <text x="535" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">ACT</text>
          <text x="535" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$385.00</text>

          <!-- NT -->
          <rect x="586" y="137" width="22" height="78" rx="4" fill="#7A1F2B"/>
          <rect x="610" y="137" width="22" height="78" rx="4" fill="#B67A1E"/>
          <text x="597" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#7A1F2B">6m FT</text>
          <text x="621" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#6B4A1F">6m FT</text>
          <text x="609" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#1A1211">NT</text>
          <text x="609" y="250" text-anchor="middle" font-size="9.5" fill="#47433E">$300.00</text>

          <!-- Legend -->
          <rect x="65" y="14" width="12" height="12" rx="2" fill="#7A1F2B"/>
          <text x="82" y="24" font-size="10.5" font-weight="700" fill="#7A1F2B">${en ? "Subclass 190 Min Onshore Work/Res" : "Subclass 190 온쇼어 최소 근무/거주"}</text>
          <rect x="295" y="14" width="12" height="12" rx="2" fill="#B67A1E"/>
          <text x="312" y="24" font-size="10.5" font-weight="700" fill="#6B4A1F">${en ? "Subclass 491 Min Onshore Work/Res" : "Subclass 491 온쇼어 최소 근무/거주"}</text>
        </svg>
      `;
    }

    const sch6dChart = document.getElementById("svg-sch6d-points-chart");
    if (sch6dChart) {
      sch6dChart.innerHTML = `
        <svg viewBox="0 0 680 275" width="100%" style="display:block;height:auto;font-family:'Pretendard Variable','Manrope',sans-serif;">
          <rect x="0" y="0" width="680" height="275" rx="10" fill="#FCFAF6"/>
          <text x="24" y="34" font-size="11.5" font-weight="700" fill="#2E2E2E">${en ? "1. Age (Peak at 25–32 yrs)" : "1. 연령 (만 25~32세 최고)"}</text>
          <rect x="235" y="20" width="240" height="20" rx="4" fill="#7A1F2B"/>
          <text x="485" y="35" font-size="11" font-weight="800" fill="#7A1F2B">${en ? "Max 30 pts (Part 6D.1)" : "최대 30점 (Part 6D.1)"}</text>

          <text x="24" y="68" font-size="11.5" font-weight="700" fill="#2E2E2E">${en ? "2. English (Superior IELTS 8.0 / LIN 25/016 PTE)" : "2. 영어 (Superior IELTS 8.0 / LIN 25/016 PTE)"}</text>
          <rect x="235" y="54" width="160" height="20" rx="4" fill="#1F5A5E"/>
          <text x="405" y="69" font-size="11" font-weight="800" fill="#1F5A5E">${en ? "Max 20 pts (Part 6D.2)" : "최대 20점 (Part 6D.2)"}</text>

          <text x="24" y="102" font-size="11.5" font-weight="800" fill="#530009">${en ? "3. Overseas (15) + AU (20) Employment" : "3. 해외(15점)+호주(20점) 경력 합산"}</text>
          <rect x="235" y="88" width="160" height="20" rx="4" fill="#530009"/>
          <text x="405" y="103" font-size="11" font-weight="800" fill="#530009">${en ? "20 pts Combined Cap! (Item 6D51)" : "최대 20점 상한! (Item 6D51)"}</text>

          <text x="24" y="136" font-size="11.5" font-weight="700" fill="#2E2E2E">${en ? "4. Qualifications (PhD 20 · Deg 15 · Trade 10)" : "4. 학력 (박사 20 · 학/석사 15 · 디플로마 10)"}</text>
          <rect x="235" y="122" width="160" height="20" rx="4" fill="#2E6B4F"/>
          <text x="405" y="137" font-size="11" font-weight="800" fill="#2E6B4F">${en ? "Max 20 pts (Part 6D.7)" : "최대 20점 (Part 6D.7)"}</text>

          <text x="24" y="170" font-size="11.5" font-weight="700" fill="#2E2E2E">${en ? "5. STEM Research (+10) · Partner/Single (+10)" : "5. STEM 연구석박사(+10) · 미혼/파트너(+10)"}</text>
          <rect x="235" y="156" width="160" height="20" rx="4" fill="#6B4A1F"/>
          <text x="405" y="171" font-size="11" font-weight="800" fill="#6B4A1F">${en ? "10 pts each (6D.7A / 6D.11)" : "각 10점 (6D.7A / 6D.11)"}</text>

          <text x="24" y="204" font-size="11.5" font-weight="700" fill="#2E2E2E">${en ? "6. AU Study · Regional · PY · NAATI CCL" : "6. 호주학업 · 지방학업 · PY · NAATI CCL"}</text>
          <rect x="235" y="190" width="160" height="20" rx="4" fill="#7D756D"/>
          <text x="405" y="205" font-size="11" font-weight="700" fill="#47433E">${en ? "5 pts each (up to 20 pts total)" : "각 5점씩 (최대 합산 20점)"}</text>

          <text x="24" y="242" font-size="11.5" font-weight="800" fill="#6B4A1F">${en ? "7. State 190 / Regional 491 Nomination" : "7. 주정부 190 / 지방 491 노미네이션 가점"}</text>
          <rect x="235" y="227" width="120" height="22" rx="4" fill="#B67A1E"/>
          <text x="365" y="243" font-size="11" font-weight="800" fill="#6B4A1F">${en ? "190: +5 pts (6D.12) / 491: +15 pts (6D.13)" : "190: +5점 (6D.12) / 491: +15점 (6D.13)"}</text>
        </svg>
      `;
    }
  }

  /* 2. Schedule 6D Prerequisite Guards, Birthday D-Day Countdown, PTE Ref & Points Calculator */
  function applySchedule6DGuards() {
    const en = STATE.lang === "en";
    const auStudyEl = document.getElementById("pt-au-study");
    const regStudyEl = document.getElementById("pt-reg-study");
    const pyEl = document.getElementById("pt-py");
    const stemEl = document.getElementById("pt-stem");
    const eduVal = document.getElementById("pt-edu")?.value || "15";

    const auStudyChecked = Boolean(auStudyEl?.checked);
    if (regStudyEl) {
      if (!auStudyChecked) regStudyEl.checked = false;
      regStudyEl.disabled = !auStudyChecked;
    }
    if (pyEl) {
      pyEl.disabled = false;
    }
    document.getElementById("lbl-wrap-reg-study")?.classList?.toggle("is-disabled", !auStudyChecked);
    document.getElementById("lbl-wrap-py")?.classList?.remove("is-disabled");

    const eduAllowsStem = eduVal === "20" || eduVal === "15";
    const stemAllowed = eduAllowsStem; // reg 2.26AC(5A): no Australian study prerequisite for 6D7A1
    if (stemEl) {
      if (!stemAllowed) stemEl.checked = false;
      stemEl.disabled = !stemAllowed;
    }
    document.getElementById("lbl-wrap-stem")?.classList?.toggle("is-disabled", !stemAllowed);

    const guardHintEl = document.getElementById("pt-au-study-guard-hint");
    if (guardHintEl) {
      if (!auStudyChecked) {
        guardHintEl.hidden = false;
        guardHintEl.innerHTML = en
          ? "🔒 <strong>Schedule 6D Prerequisite Guard (Items 6D81 · 6D101)</strong>: Regional Study (+5 pts · Item 6D101) requires meeting the <strong>Australian Study Requirement (+5 pts · Item 6D81 / reg 1.15F)</strong> first and is auto-zeroed until checked. Specialist education (+10 pts · Item 6D7A1, reg 2.26AC(5A)) has no such prerequisite. (Professional Year +5 pts · Item 6D61 / reg 2.26AC(6) may be claimed independently, e.g. by Subclass 476 holders.)"
          : "🔒 <strong>Schedule 6D 선행요건 자동 잠금 (Items 6D81 · 6D101)</strong>: 지방 캠퍼스 학업(+5점 · Item 6D101)은 먼저 <strong>호주 학업 요건 충족(+5점 · Item 6D81 / reg 1.15F)</strong>을 체크해야 활성화됩니다. STEM 연구석박사(+10점 · Item 6D7A1, reg 2.26AC(5A))에는 이 선행요건이 없습니다(Professional Year +5점 · Item 6D61 / reg 2.26AC(6)은 476 비자 등 호주 2년 학업 없이도 수료 인정 가능).";
      } else {
        guardHintEl.hidden = true;
        guardHintEl.innerHTML = "";
      }
    }

    const stemWarnEl = document.getElementById("pt-stem-guard-warning");
    if (stemWarnEl) {
      const stemChecked = Boolean(stemEl?.checked);
      const showStemWarn = stemChecked || STATE.stemHovered || eduVal === "15" || !eduAllowsStem;
      if (showStemWarn) {
        stemWarnEl.hidden = false;
        stemWarnEl.innerHTML = en
          ? `⚠️ <strong>Item 6D7A1 (LIN 26/057) Specialist Educational Qualification Warning</strong>: <strong>Coursework Masters and Bachelor (including Bachelor Honours) degrees do NOT qualify</strong>! Only an Australian <strong>Doctoral degree (PhD) or Masters degree by Research</strong> (at least 2 academic years CRICOS in an eligible STEM/ICT field under LIN 26/057) qualifies for +10 pts.${!eduAllowsStem ? " (Auto-disabled because current qualification is Diploma/Trade or None.)" : ""}`
          : `⚠️ <strong>Item 6D7A1 (LIN 26/057) STEM 전문학위(+10점) 주의</strong>: 일반 <strong>수업석사(Coursework Masters) 및 학사·우등학사(Bachelor Honours)는 절대 해당하지 않습니다!</strong> 호주 대학에서 최소 2학사연도(92주 CRICOS) 이상 이수한 <strong>박사(Doctoral degree) 또는 연구석사(Masters degree by Research · LIN 26/057 지정 STEM/ICT 분야)</strong>만 인정됩니다.${!eduAllowsStem ? " (현재 학력이 디플로마/기능직 이하이므로 자동 비활성화됨)" : ""}`;
      } else {
        stemWarnEl.hidden = true;
        stemWarnEl.innerHTML = "";
      }
    }

    return { auStudyChecked, eduAllowsStem, stemAllowed };
  }

  function mapAgeParamToBracket(rawAge) {
    const s = String(rawAge ?? "").trim();
    if (!s) return null;
    if (s === "18_24" || s === "25") return "25";
    if (s === "25_32" || s === "30") return "30";
    if (s === "33_39" || s === "25_33") return "25_33";
    if (s === "40_44" || s === "15") return "15";
    if (s === "45_49" || s === "45_plus" || s === "50_plus" || s === "0") return "0";
    if (!/^\d{1,3}$/.test(s)) return null;
    const n = parseInt(s, 10);
    if (n < 18) return "0";
    if (n <= 24) return "25";
    if (n <= 32) return "30";
    if (n <= 39) return "25_33";
    if (n <= 44) return "15";
    return "0";
  }

  function evaluateDobCountdown(dobStr, refBneStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dobStr || "").trim());
    const ref = String(refBneStr || getTodayBneStr()).trim();
    const rm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ref);
    if (!m || !rm) return null;

    const by = parseInt(m[1], 10), bm = parseInt(m[2], 10), bd = parseInt(m[3], 10);
    const ry = parseInt(rm[1], 10), rmo = parseInt(rm[2], 10), rd = parseInt(rm[3], 10);
    const dobUtc = Date.UTC(by, bm - 1, bd);
    const refUtc = Date.UTC(ry, rmo - 1, rd);
    if (Number.isNaN(dobUtc) || Number.isNaN(refUtc) || dobUtc > refUtc) return null;

    let age = ry - by;
    if (rmo < bm || (rmo === bm && rd < bd)) age -= 1;

    const ageOptionValue = mapAgeParamToBracket(age) || "0";
    const daysUntilAge = (targetAge) => Math.max(0, Math.round((Date.UTC(by + targetAge, bm - 1, bd) - refUtc) / 86400000));

    let cliffAge = null;
    let daysRemaining = 0;
    let blocked = false;
    let messageKo = "";
    let messageEn = "";

    if (age >= 45) {
      blocked = true;
      cliffAge = 45;
      daysRemaining = 0;
      messageKo = `❌ 브리즈번 현재 만 ${age}세 · 이미 만 45세 이상 도달 (GSM 189·190·491 초청 불가 · DAMA 만 50·55세 또는 186 면제 검토)`;
      messageEn = `❌ Current age ${age} (Brisbane) · Already 45+ · Ineligible for GSM 189/190/491 at invitation (check DAMA 50/55 or 186 exemptions)`;
    } else if (age < 18) {
      blocked = true;
      cliffAge = 18;
      daysRemaining = daysUntilAge(18);
      messageKo = `❌ 브리즈번 현재 만 ${age}세 · 만 18세 미만 신청 불가 (만 18세 도래까지 D-${daysRemaining})`;
      messageEn = `❌ Current age ${age} (Brisbane) · Under 18 ineligible (D-${daysRemaining} days until turning 18)`;
    } else if (age < 33) {
      cliffAge = 33;
      daysRemaining = daysUntilAge(33);
      const extra25Ko = age < 25 ? ` (참고: 만 25세 30점 승급까지 D-${daysUntilAge(25)})` : "";
      const extra25En = age < 25 ? ` (Note: D-${daysUntilAge(25)} until turning 25 for +5 pts: 25→30)` : "";
      messageKo = `⏳ 브리즈번 현재 만 ${age}세 · 만 33세 생일 감점 구간(-5점: 30→25점)까지 D-${daysRemaining}일 남음${extra25Ko}`;
      messageEn = `⏳ Current age ${age} (Brisbane) · D-${daysRemaining} days remaining before turning 33 (-5 pts cliff: 30→25)${extra25En}`;
    } else if (age < 40) {
      cliffAge = 40;
      daysRemaining = daysUntilAge(40);
      messageKo = `⏳ 브리즈번 현재 만 ${age}세 · 만 40세 생일 감점 구간(-10점: 25→15점)까지 D-${daysRemaining}일 남음`;
      messageEn = `⏳ Current age ${age} (Brisbane) · D-${daysRemaining} days remaining before turning 40 (-10 pts cliff: 25→15)`;
    } else {
      cliffAge = 45;
      daysRemaining = daysUntilAge(45);
      messageKo = `🚨 브리즈번 현재 만 ${age}세 · 만 45세 GSM 자격 상실(189·190·491 초청 마감)까지 D-${daysRemaining}일 남음!`;
      messageEn = `🚨 Current age ${age} (Brisbane) · D-${daysRemaining} days remaining before turning 45 (GSM 189/190/491 cutoff)!`;
    }

    return { age, ageOptionValue, cliffAge, daysRemaining, blocked, messageKo, messageEn };
  }

  function handleDobInput(markInteracted, refBneStr) {
    const dobEl = document.getElementById("pt-dob");
    const msgEl = document.getElementById("pt-dob-countdown");
    const ageEl = document.getElementById("pt-age");
    if (!dobEl || !msgEl) return null;
    const raw = (dobEl.value || "").trim();
    if (!raw) {
      msgEl.textContent = "";
      return null;
    }
    const res = evaluateDobCountdown(raw, refBneStr);
    if (!res) {
      msgEl.textContent = STATE.lang === "en"
        ? "Please enter a valid past Date of Birth (YYYY-MM-DD)."
        : "유효한 과거 생년월일(YYYY-MM-DD)을 입력해 주십시오.";
      msgEl.style.color = "#9E2A2B";
      return null;
    }
    if (ageEl && markInteracted !== false) {
      ageEl.value = res.ageOptionValue;
    }
    msgEl.textContent = STATE.lang === "en" ? res.messageEn : res.messageKo;
    msgEl.style.color = res.blocked ? "#9E2A2B" : (res.cliffAge === 45 ? "#946200" : "#0E3A3E");
    if (markInteracted === true) {
      updatePointsCalculator(true);
    }
    return res;
  }

  function togglePteReference(forceOpen) {
    const btn = document.getElementById("btn-pte-lin25016-ref");
    const card = document.getElementById("pte-lin25016-card");
    if (!card) return false;
    const nextOpen = typeof forceOpen === "boolean" ? forceOpen : Boolean(card.hidden);
    card.hidden = !nextOpen;
    btn?.setAttribute("aria-expanded", nextOpen ? "true" : "false");
    return nextOpen;
  }

  function computePointsSnapshot() {
    const guards = applySchedule6DGuards();
    const ageVal = document.getElementById("pt-age")?.value || "30";
    const agePts = ageVal === "25_33" ? 25 : parseInt(ageVal, 10);
    const engPts = parseInt(document.getElementById("pt-english")?.value || "10", 10);
    const ovExp = parseInt(document.getElementById("pt-overseas-exp")?.value || "0", 10);
    const auExp = parseInt(document.getElementById("pt-au-exp")?.value || "0", 10);
    const rawExp = ovExp + auExp;
    const cappedExp = Math.min(20, rawExp);
    const capTriggered = rawExp > 20;

    const eduPts = parseInt(document.getElementById("pt-edu")?.value || "15", 10);
    const partVal = document.getElementById("pt-partner")?.value || "10_single";
    const partPts = partVal.startsWith("10") ? 10 : (partVal.startsWith("5") ? 5 : 0);

    const auStudy = guards.auStudyChecked ? 5 : 0;
    const regStudy = (guards.auStudyChecked && document.getElementById("pt-reg-study")?.checked) ? 5 : 0;
    const stem = (guards.stemAllowed && document.getElementById("pt-stem")?.checked) ? 10 : 0;
    const py = document.getElementById("pt-py")?.checked ? 5 : 0;
    const ccl = document.getElementById("pt-ccl")?.checked ? 5 : 0;

    const ageBlocked = agePts === 0;
    const base189 = agePts + engPts + cappedExp + eduPts + partPts + auStudy + regStudy + stem + py + ccl;
    const score190 = base189 + 5;
    const score491 = base189 + 15;

    STATE.pts189 = base189;
    STATE.pts190 = score190;
    STATE.pts491 = score491;
    STATE.ageBlocked = ageBlocked;

    return {
      agePts, engPts, ovExp, auExp, rawExp, cappedExp, capTriggered,
      eduPts, partPts, auStudy, regStudy, stem, py, ccl,
      ageBlocked, base189, score190, score491
    };
  }

  function updatePointsCalculator(markInteracted) {
    if (markInteracted !== false) {
      STATE.pointsInteracted = true;
    }
    const en = STATE.lang === "en";
    const snap = computePointsSnapshot();
    const out = document.getElementById("points-calc-result");
    if (!out) return;

    if (!STATE.pointsInteracted) {
      out.innerHTML = `
        <div class="pk-empty-prompt">
          <div class="pk-empty-prompt__title">${en ? "Select your Schedule 6D items on the left to view your 189 · 190 · 491 points." : "좌측 항목을 선택하거나 아래 버튼으로 예시 프로필을 불러오면 189 · 190 · 491 법정 점수를 즉시 산출합니다."}</div>
          <p class="pk-empty-prompt__desc">${en ? "Zero-experience graduate profiles (0 yrs) and the Item 6D51 20-point combined employment cap are calculated automatically." : "무경력·졸업생(0년)부터 해외+호주 경력 합산 상한(Item 6D51 최대 20점) 및 만 45세 법정 연령 제한까지 자동 검증합니다."}</p>
          <div class="pk-empty-prompt__actions">
            <button type="button" class="btn-burgundy pk-demo-trigger" style="font-size:12.5px;padding:7px 14px;">${en ? "Load Sample Profile" : "예시 데이터 넣어보기"}</button>
          </div>
        </div>
      `;
      updateDiagnosticPreview();
      renderSkillSelectExplorer();
      return;
    }

    const { agePts, engPts, ovExp, auExp, rawExp, cappedExp, capTriggered, eduPts, partPts, auStudy, regStudy, stem, py, ccl, ageBlocked, base189, score190, score491 } = snap;
    const ageBlockSubKo = "❌ 신청 불가 (만 45세 미만 법정 상한 초과 · DAMA/186 특례 등 대체 경로 검토)";
    const ageBlockSubEn = "❌ Ineligible (Exceeds Under-45 Statutory Cap · Check DAMA 50/55 or Subclass 186 Exemptions)";

    out.innerHTML = `
      <div class="result-summary-grid">
        <div class="mini-kpi" style="border-top:3px solid ${base189 >= 65 && !ageBlocked ? "#1B6B4A" : "#B83227"};">
          <span>${en ? "Subclass 189 (Independent)" : "Subclass 189 (독립기술)"}</span>
          <strong style="color:${base189 >= 65 && !ageBlocked ? "#1B6B4A" : "#B83227"};">${ageBlocked ? (en ? "Ineligible (Age 45+)" : "신청 불가 (만 45세+)") : (en ? `${base189} pts` : `${base189}점`)}</strong>
          <small>${ageBlocked ? (en ? ageBlockSubEn : ageBlockSubKo) : (base189 >= 65 ? (en ? "✅ Meets 65-pt Statutory Pool Floor" : "✅ 법정 최소 65점 Pool 충족") : (en ? `❌ ${65 - base189} pts below 65-pt floor` : `❌ 법정 65점 대비 ${65 - base189}점 부족`))}</small>
        </div>
        <div class="mini-kpi" style="border-top:3px solid ${score190 >= 65 && !ageBlocked ? "#0E3A3E" : "#B83227"};">
          <span>${en ? "Subclass 190 (State +5 pts)" : "Subclass 190 (주정부 +5점)"}</span>
          <strong style="color:${score190 >= 65 && !ageBlocked ? "#0E3A3E" : "#B83227"};">${ageBlocked ? (en ? "Ineligible (Age 45+)" : "신청 불가 (만 45세+)") : (en ? `${score190} pts` : `${score190}점`)}</strong>
          <small>${ageBlocked ? (en ? ageBlockSubEn : ageBlockSubKo) : (score190 >= 65 ? (en ? "✅ Meets 65-pt Floor (State Rules Apply)" : "✅ 65점 하한 충족 (주별 요건 별도)") : (en ? `❌ ${65 - score190} pts below 65-pt floor` : `❌ 법정 65점 대비 ${65 - score190}점 부족`))}</small>
        </div>
        <div class="mini-kpi" style="border-top:3px solid ${score491 >= 65 && !ageBlocked ? "#8C651E" : "#B83227"};">
          <span>${en ? "Subclass 491 (Regional +15 pts)" : "Subclass 491 (지방 +15점)"}</span>
          <strong style="color:${score491 >= 65 && !ageBlocked ? "#8C651E" : "#B83227"};">${ageBlocked ? (en ? "Ineligible (Age 45+)" : "신청 불가 (만 45세+)") : (en ? `${score491} pts` : `${score491}점`)}</strong>
          <small>${ageBlocked ? (en ? ageBlockSubEn : ageBlockSubKo) : (score491 >= 65 ? (en ? "✅ Meets 65-pt Floor (Regional Rules Apply)" : "✅ 65점 하한 충족 (지방 주정부 요건 별도)") : (en ? `❌ ${65 - score491} pts below 65-pt floor` : `❌ 법정 65점 대비 ${65 - score491}점 부족`))}</small>
        </div>
      </div>

      ${capTriggered ? `
        <div class="alert-box alert-box--warn" style="margin-top:0.8rem;">
          ${en
            ? `<strong>⚠️ Item 6D51 Combined Employment Cap (20 pts) Applied</strong>: Overseas (${ovExp} pts) + Australian (${auExp} pts) raw sum is ${rawExp} pts. Under Schedule 6D Item 6D51, combined employment points are capped at <strong>20 points maximum (${rawExp - 20} pts deducted)</strong>.`
            : `<strong>⚠️ Item 6D51 경력 합산 상한(20점) 적용</strong>: 해외 경력(${ovExp}점)과 호주 경력(${auExp}점) 단순 합계는 ${rawExp}점이나 <em>Migration Regulations 1994</em> Schedule 6D Item 6D51에 따라 <strong>최대 20점까지만 인정(${rawExp - 20}점 차감)</strong>됩니다.`}
        </div>
      ` : ""}

      <div class="alert-box ${ageBlocked ? "alert-box--danger" : "alert-box--success"}" style="margin-top:0.8rem;">
        ${ageBlocked
          ? (en
            ? "<strong>❌ Ineligible for GSM 189 / 190 / 491 (Under-45 Statutory Age Cap Exceeded)</strong>: Even if other factors total 65+ points, Subclasses 189, 190, and 491 strictly require being under 45 at the time of invitation (<code>Sch 1 items 1137(4B), 1138(4), 1241(4), table item 3</code>). Please review alternative pathways such as the <a href='https://changa9090.github.io/parkco-dama-navigator/'><strong>13-Region DAMA Navigator (Age 50/55 PR Concessions)</strong></a> or <a href='https://changa9090.github.io/parkco-sid-ens-navigator/'><strong>SID 482 → ENS 186 Age Exemptions (High Income / Medical / Academic)</strong></a>."
            : "<strong>❌ 신청 불가 (만 45세 미만 법정 상한 초과 · DAMA/186 특례 등 대체 경로 검토)</strong>: 다른 항목 합계가 65점 이상이더라도 일반기술이민(189·190·491)은 초청 시점 만 45세 미만 요건(<code>Sch 1 items 1137(4B), 1138(4), 1241(4), table item 3</code>)을 충족하지 못하면 신청이 원천 불가합니다. 만 45~54세 구간은 <a href='https://changa9090.github.io/parkco-dama-navigator/'><strong>DAMA 13개 지역 네비게이터(만 50·55세 연령 상한 특례)</strong></a> 또는 <a href='https://changa9090.github.io/parkco-sid-ens-navigator/'><strong>SID 482 → ENS 186 고소득·의사·대학 교원 연령 면제 특례</strong></a>를 검토하시기 바랍니다.")
          : (en
            ? `<strong>📊 Statutory Breakdown</strong>: Age(${agePts}) + English(${engPts}) + Employment(${cappedExp}) + Education(${eduPts}) + Partner/Single(${partPts}) + Bonus(${auStudy + regStudy + stem + py + ccl}) = <strong>Base ${base189} pts</strong> (190: <strong>${score190} pts</strong> / 491: <strong>${score491} pts</strong>).`
            : `<strong>📊 항목별 합산 내역</strong>: 나이(${agePts}) + 영어(${engPts}) + 경력(${cappedExp}) + 학력(${eduPts}) + 파트너/미혼(${partPts}) + 추가가점(${auStudy + regStudy + stem + py + ccl}) = <strong>기본 ${base189}점</strong> (190: <strong>${score190}점</strong> / 491: <strong>${score491}점</strong>)입니다.`)}
      </div>
    `;
    updateDiagnosticPreview();
    renderSkillSelectExplorer();
    if (STATE.stateInteracted) {
      updateStateCombinator(false);
    }
  }

  function buildRealisticStateStrategy(cut, en) {
    if (!STATE.pointsInteracted) {
      if (cut >= 85) {
        return en
          ? "High-demand occupation (State 190 typically 80–90+ pts or onshore priority work; check Regional 491)"
          : "고경쟁 직군 (주별 190 통상 80~90점+ 또는 현지 숙련재직 필수 · 지방 491 병행 권장)";
      }
      if (cut >= 75) {
        return en
          ? "Moderate-high competition (State 190 typically 75–85 pts + state residence/work criteria)"
          : "중상 경쟁 직군 (주별 190 통상 75~85점 + 거주·근무 조건 충족 필요)";
      }
      return en
        ? "Priority trade/health tier (65–75 pts viable where state residence/sector rules met)"
        : "우선 초청 직군 (주별 거주·계약·우선섹터 충족 시 65~75점대 검토 가능)";
    }

    if (STATE.ageBlocked) {
      return en
        ? "❌ Ineligible (Exceeds under-45 cap · check DAMA 50/55 or 186)"
        : "❌ 신청 불가 (만 45세 미만 상한 초과 · DAMA/186 특례 검토)";
    }
    if (STATE.pts491 < 65) {
      return en
        ? `❌ ${STATE.pts491} pts even with 491 (+15) · Below 65-pt statutory floor`
        : `❌ 491(+15) 합산 ${STATE.pts491}점 · 법정 최소 65점 미달 (영어·경력·CCL 보완 필수)`;
    }
    if (STATE.pts190 < 65) {
      return en
        ? `190 ineligible (${STATE.pts190} < 65) · Only 491 (${STATE.pts491} pts) viable if state rules met`
        : `190 불가(${STATE.pts190}점 < 65점) · 491(${STATE.pts491}점) 지방·거주 요건 충족 주만 가능`;
    }

    const realistic190Min = cut >= 80 ? Math.max(75, cut - 5) : Math.max(65, cut);
    if (STATE.pts189 >= cut) {
      return en
        ? `189 Competitive (${STATE.pts189} pts) · Pair 190 (${STATE.pts190} pts, subject to state rules)`
        : `189 초청권(${STATE.pts189}점) · 190(${STATE.pts190}점, 주별 거주·재직 충족 시) 병행`;
    }
    if (STATE.pts190 < realistic190Min) {
      return en
        ? `⚠️ 190 (${STATE.pts190} pts) below typical state competitive range (${realistic190Min}+ pts without local work/earnings) · Target 491 (${STATE.pts491} pts) regional priority`
        : `⚠️ 190(${STATE.pts190}점) 단순 점수로 고경쟁(${cut}점) 돌파 난항 (주별 통상 ${realistic190Min}점+ 또는 현지 재직·연봉 필수) · 491(${STATE.pts491}점) 지방 트랙 권장`;
    }
    return en
      ? `190 (${STATE.pts190} pts) within state range (requires state residence/work/sector criteria) · Pair 491 (${STATE.pts491} pts)`
      : `190(${STATE.pts190}점) 주별 경쟁권 진입 (단 거주·재직·우선섹터 요건 충족 필수) · 491(${STATE.pts491}점) 병행`;
  }

  /* 2-B. SkillSelect Occupation Cut-Offs & 8-State Quota Explorer (F03) */
  function renderSkillSelectExplorer() {
    const en = STATE.lang === "en";
    const ss = STATE.skillselect || DEFAULT_SKILLSELECT_DATA;
    const occs = getUniqueOccupationCutoffs(ss);
    const allocs = Array.isArray(ss.state_allocations) ? ss.state_allocations : [];

    const selEl = document.getElementById("ss-occ-select");
    const selLbl = document.getElementById("ss-occ-select-label");
    const roundBadge = document.getElementById("ss-round-badge");
    const searchEl = document.getElementById("ss-occ-search");
    const verdictEl = document.getElementById("ss-occ-verdict");
    const cutoffTbody = document.getElementById("ss-cutoff-tbody");
    const quotaTbody = document.getElementById("ss-state-quota-tbody");

    if (roundBadge && ss.latest_round_date) {
      roundBadge.textContent = en
        ? `● Live Round: ${ss.latest_round_date} (${occs.length} Occupations)`
        : `● 직전 초청 라운드: ${ss.latest_round_date} (${occs.length}개 직군)`;
    }
    if (selLbl && occs.length > 0) {
      selLbl.textContent = en
        ? `Select Invited Occupation (${occs.length} Unique Occupations · 0-yr Search Enabled)`
        : `초청 직군 선택 (${occs.length}개 직군 · 무경력 0년 전체 열람 가능)`;
    }

    const occCacheKey = `${occs.length}-${en ? "en" : "ko"}`;
    if (selEl && occs.length > 0 && selEl.getAttribute("data-occ-len") !== occCacheKey) {
      selEl.setAttribute("data-occ-len", occCacheKey);
      selEl.innerHTML = occs.map((o) => {
        const isSel = o.occupation === STATE.selectedOcc ? "selected" : "";
        const cutLbl = en ? `189 Cut-off: ${o.min_score_189} pts` : `189 컷오프: ${o.min_score_189}점`;
        return `<option value="${escHtml(o.occupation)}" ${isSel}>${escHtml(o.occupation)} · ${cutLbl}</option>`;
      }).join("");
      if (STATE.selectedOcc) selEl.value = STATE.selectedOcc;
    }

    const qRaw = (searchEl?.value || "").trim();
    const filtered = qRaw ? occs.filter((o) => matchesOccupationQuery(o.occupation, qRaw)) : occs;

    let chosenName = STATE.selectedOcc || selEl?.value || (occs[0] && occs[0].occupation) || "";
    if (qRaw && filtered.length > 0 && !filtered.some((o) => o.occupation === chosenName)) {
      chosenName = filtered[0].occupation;
    }
    STATE.selectedOcc = chosenName;
    if (selEl && chosenName && filtered.some((o) => o.occupation === chosenName)) {
      selEl.value = chosenName;
    }
    const chosenObj = (qRaw && filtered.length === 0)
      ? null
      : (occs.find((o) => o.occupation === chosenName) || filtered[0] || occs[0]);

    if (verdictEl && !chosenObj && qRaw) {
      const codeInfo = ANZSCO_CODE_MAP[qRaw.toLowerCase()];
      const occTitle = codeInfo ? `ANZSCO ${qRaw} (${codeInfo.label})` : qRaw;
      verdictEl.innerHTML = `
        <div class="alert-box alert-box--warn" style="margin:0;">
          <strong>ℹ️ [${escHtml(occTitle)}] ${en ? "Not Invited in Latest Federal 189 Round · Target State 190 / Regional 491" : "직전 연방 189 라운드 미초청 직군 · 주정부 190 / 지방 491 우선 검토"}</strong><br/>
          ${en
            ? `This occupation was not included in the ${escHtml(ss.latest_round_date || "latest")} Subclass 189 round. ${STATE.pointsInteracted ? (STATE.ageBlocked ? "Note: Age 45+ exceeds GSM statutory cap." : `Compare your State 190 (<strong>${STATE.pts190} pts</strong>) and Regional 491 (<strong>${STATE.pts491} pts</strong>) scores in the 8-State Combinator below.`) : "Check State 190 (+5) and Regional 491 (+15) eligibility in the 8-State Combinator below."}`
            : `해당 직군은 직전(${escHtml(ss.latest_round_date || "최근")}) 연방 189 초청 라운드 대상에 포함되지 않았습니다. ${STATE.pointsInteracted ? (STATE.ageBlocked ? "❌ 만 45세 이상은 GSM 신청 불가합니다." : `산출된 주정부 190(<strong>${STATE.pts190}점</strong>) 및 지방 491(<strong>${STATE.pts491}점</strong>) 점수로 아래 8개 주정부 매칭기를 확인하십시오.`) : "아래 8개 주정부 노미네이션(190 +5점 / 491 +15점) 매칭기에서 주별 대상 여부를 확인하십시오."}`}
        </div>
      `;
    } else if (verdictEl && chosenObj) {
      const cut189 = Number(chosenObj.min_score_189) || 85;
      if (!STATE.pointsInteracted) {
        verdictEl.innerHTML = `
          <div class="alert-box alert-box--warn" style="margin:0;">
            <strong>📌 [${escHtml(chosenObj.occupation)}] ${en ? `Latest 189 Invitation Cut-Off: ${cut189} pts` : `직전 라운드 189 실제 초청 커트라인: ${cut189}점`}</strong><br/>
            ${en
              ? `Calculate your Schedule 6D points above (or click "Load Sample Profile") to compare your 189, 190, and 491 scores against this occupation's cut-off. All ${occs.length} occupations remain searchable even with 0 years of experience.`
              : `위 Schedule 6D 점수 계산기에서 항목을 선택하면 내 189·190·491 점수와 이 직군의 커트라인(${cut189}점)을 즉시 비교합니다. 경력이 0년(무경력·졸업생)이더라도 전체 ${occs.length}개 직군 검색이 모두 열려 있습니다.`}
          </div>
        `;
      } else if (STATE.ageBlocked) {
        verdictEl.innerHTML = `
          <div class="alert-box alert-box--danger" style="margin:0;">
            <strong>❌ [${escHtml(chosenObj.occupation)}] ${en ? "Ineligible (Exceeds Under-45 Statutory Cap · Check DAMA / 186 Exemptions)" : "신청 불가 (만 45세 미만 법정 상한 초과 · DAMA/186 특례 등 대체 경로 검토)"}</strong><br/>
            ${en
              ? `Subclasses 189, 190, and 491 cannot be invited at age 45 or above regardless of points. Explore DAMA (Age 50/55 concessions) or Subclass 186 age exemptions.`
              : `만 45세 이상은 점수와 무관하게 189·190·491 초청 대상에서 제외됩니다. DAMA 연령 상한 특례(만 50·55세) 또는 ENS 186 연령 면제 경로를 검토하시기 바랍니다.`}
          </div>
        `;
      } else {
        const diff189 = STATE.pts189 - cut189;
        const ok189 = diff189 >= 0;
        const stratSummary = buildRealisticStateStrategy(cut189, en);
        verdictEl.innerHTML = `
          <div class="alert-box ${ok189 ? "alert-box--success" : "alert-box--warn"}" style="margin:0;">
            <strong>${ok189 ? "✅" : "💡"} [${escHtml(chosenObj.occupation)}] ${en ? `Latest 189 Cut-Off: ${cut189} pts` : `직전 라운드 189 실제 초청 커트라인: ${cut189}점`}</strong><br/>
            ${ok189
              ? (en
                ? `Your 189 score (<strong>${STATE.pts189} pts</strong>) meets or exceeds the latest 189 cut-off (${cut189} pts, <strong>+${diff189} pts</strong>). State scores: 190 (<strong>${STATE.pts190} pts</strong>) · 491 (<strong>${STATE.pts491} pts</strong>).`
                : `산출된 189 점수(<strong>${STATE.pts189}점</strong>)가 직전 라운드 컷오프(${cut189}점) 대비 <strong>${diff189 === 0 ? "동점" : "+" + diff189 + "점 여유"}</strong> 수준입니다. (주정부 190: <strong>${STATE.pts190}점</strong> · 지방 491: <strong>${STATE.pts491}점</strong>)`)
              : (en
                ? `Your 189 score (<strong>${STATE.pts189} pts</strong>) is <strong>${Math.abs(diff189)} pts short</strong> of the 189 cut-off (${cut189} pts). Strategy: ${stratSummary}.`
                : `산출된 189 점수(<strong>${STATE.pts189}점</strong>)는 직전 189 컷오프(${cut189}점) 대비 <strong>${Math.abs(diff189)}점 부족</strong>합니다. 현실 전략: ${stratSummary}`)}
          </div>
        `;
      }
    }

    if (cutoffTbody) {
      if (filtered.length === 0) {
        cutoffTbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#4A5D60;padding:18px;">${en ? "No matching invited occupation in this SkillSelect round. Check the full CSOL / State Occupation Lists via the Visa Solution Guide." : "해당 검색어와 일치하는 직전 189 라운드 초청 직군이 없습니다. 주정부 전용 직군(CSOL/QSOL/WASMOL 등)은 아래 8개 주 매칭기 또는 종합 비자 가이드를 확인하십시오."}</td></tr>`;
      } else {
        cutoffTbody.innerHTML = filtered.map((o) => {
          const cut = Number(o.min_score_189) || 85;
          let badge = `<span class="badge badge-burgundy">${en ? "Select Points Above" : "점수 입력 전"}</span>`;
          if (STATE.pointsInteracted) {
            if (STATE.ageBlocked) {
              badge = `<span class="badge badge-burgundy">${en ? "❌ Age 45+ Bar" : "❌ 신청 불가 (만 45세+)"}</span>`;
            } else {
              const delta = STATE.pts189 - cut;
              badge = delta >= 0
                ? `<span class="badge-ok">${en ? `189 Met (${delta === 0 ? "Tie" : "+" + delta})` : `189 충족 (${delta === 0 ? "동점" : "+" + delta + "점"})`}</span>`
                : `<span class="badge badge-burgundy">${en ? `${delta} pts` : `${delta}점 부족`}</span>`;
            }
          }
          const strat = buildRealisticStateStrategy(cut, en);
          return `
            <tr style="${o.occupation === chosenName ? "background:#F4F7F7;" : ""}">
              <td><strong>${escHtml(o.occupation)}</strong></td>
              <td><strong>${cut}${en ? " pts" : "점"}</strong></td>
              <td>${badge}</td>
              <td style="font-size:12.5px;">${strat}</td>
            </tr>
          `;
        }).join("");
      }
    }

    if (quotaTbody && allocs.length > 0) {
      quotaTbody.innerHTML = allocs.map((a) => {
        const r190 = getProgramRecord(a.state, "190");
        const r491 = getProgramRecord(a.state, "491");
        let noteText = en ? a.min_cutoff_note_en : a.min_cutoff_note_ko;
        if (a.state === "NSW" && isActiveCurrent(r491) && r491.badge === "closed") {
          noteText = en
            ? "190: Priority sectors EOI invite / 491: Closed for current program year (Pathway 1 Currently Closed)"
            : "190: 우선 섹터 EOI 초청 / 491: 현재 연도 신청 마감 (Pathway 1 Currently Closed)";
        } else if (a.state === "NT" && isActiveCurrent(r190) && r190.badge === "closed") {
          noteText = en
            ? "190 & Offshore: Closed for 2026–27 / Onshore 491: Deadline exceptions (<30 Sep 2027) only"
            : "190·해외 신규 중단 / 온쇼어 491: 2027-09-30 전 만료·연령·점수 예외 대상만 접수";
        } else if (a.state === "QLD" && isActiveCurrent(r190)) {
          if (r190.badge === "open") {
            noteText = en
              ? "2026–27 ROIs open (single-subclass ROI · ≥20h/wk · onshore 2025–26 ATO NOA required · Construction 3m)"
              : "2026–27 ROI 접수 중 (단일 서브클래스 ROI · 주 20h+ · 온쇼어 2025–26 NOA 필수 · 건설 3개월)";
          } else if (r190.badge === "limited") {
            noteText = en
              ? "2026–27 SNMP published · ROIs open 6 Nov 2026 (≥20h/wk · onshore 2025–26 ATO NOA required · Construction 3m)"
              : "2026–27 SNMP 발표 · 2026-11-06 ROI 개시 (주 20h+ 완화 · 온쇼어 2025–26 NOA 필수 · 건설 3개월)";
          } else if (r190.badge === "closed") {
            noteText = en
              ? "ROIs currently closed · Standing rule: 190 9m / 491 6m (≥20h/wk)"
              : "현재 ROI 마감 · 상설 기준: 190 9개월 / 491 6개월 (주 20h+)";
          }
        } else if (a.state === "VIC" && isActiveCurrent(r491) && r491.badge === "closed") {
          noteText = en
            ? "190 ROI open (900 state places) / 491 places unfinalised & ROI currently closed"
            : "190 ROI 접수 중(주 발표 900석) / 491 자리 미확정·현재 ROI 접수 중단";
        } else if (a.state === "ACT" && isActiveCurrent(r190) && r190.badge === "limited") {
          noteText = en
            ? "2026–27 allocation unannounced (SkillSelect 800/800 is separate source; 12 Oct round invited 190 only)"
            : "2026–27 배정 미발표 (좌측 800/800은 SkillSelect 출처 · 별도: 10월 12일 라운드 190만 초청)";
        }
        return `
          <tr>
            <td><strong>${a.state}</strong></td>
            <td><strong>${Number(a.quota_190).toLocaleString()}</strong> <span style="font-size:11px;color:#525866;">(${en ? "FY25–26 Ref · YTD" : "전년도 참고 · YTD"}: ${a.ytd_190})</span></td>
            <td><strong>${Number(a.quota_491).toLocaleString()}</strong> <span style="font-size:11px;color:#525866;">(${en ? "FY25–26 Ref · YTD" : "전년도 참고 · YTD"}: ${a.ytd_491})</span></td>
            <td><strong style="color:#7A1F2B;">${Number(a.total_quota).toLocaleString()}</strong><div style="font-size:10.5px;color:#64748B;">${en ? "FY25–26 Ref" : "전년도 참고"}</div></td>
            <td>${formatStatePortalPlacesCell(a.state, en)}</td>
            <td style="font-size:12px;line-height:1.4;">${noteText}</td>
          </tr>
        `;
      }).join("");
    }
  }

  function extractAnzsco6(raw) {
    const m = String(raw || "").match(/\b(\d{6})\b/);
    return m ? m[1] : "";
  }

  function assessOccAcrossStates(rawCode, isOffshore, en) {
    const code = extractAnzsco6(rawCode);
    const matrix = STATE.occMatrix;
    if (!code || !matrix) return null;
    const rec = (matrix.by_anzsco && matrix.by_anzsco[code]) || {};
    const ugCode = code.slice(0, 4);
    const ugRec = (matrix.by_nsw_unit_group && matrix.by_nsw_unit_group[ugCode]) || null;
    const pol = matrix.policy_states || {};
    const states = [];

    // 1. QLD
    const q = rec.QLD;
    if (q) {
      const subs = isOffshore ? (q.off || []) : (q.on || []);
      const ok = subs.length > 0;
      const constTag = !isOffshore && q.const ? (en ? " · Construction 3m" : " · 건설 3개월 특례") : "";
      states.push({
        state: "QLD",
        tone: ok ? "yes" : "no",
        status: ok
          ? (en ? `${isOffshore ? "Offshore" : "Onshore"} QSOL: ${subs.join("/")}${constTag}` : `${isOffshore ? "해외" : "온쇼어"} QSOL: ${subs.join("/")}${constTag}`)
          : (en ? `Not on ${isOffshore ? "Offshore" : "Onshore"} QSOL` : `${isOffshore ? "해외" : "온쇼어"} QSOL 미등재`),
        note: q.note || (en ? `As at ${q.as_at || "2026-11-17"}` : `기준일 ${q.as_at || "2026-11-17"}`)
      });
    } else {
      states.push({
        state: "QLD",
        tone: "no",
        status: en ? "Not on QSOL Onshore/Offshore" : "QLD QSOL 미등재",
        note: en ? "Check DAMA or other state" : "DAMA 또는 타 주 검토"
      });
    }

    // 2. WA
    const w = rec.WA;
    if (w && Array.isArray(w.subs) && w.subs.length) {
      const pTag = w.priority ? (en ? " · Priority" : " · 우선직종") : "";
      const rTag = w.regional ? (en ? " · Regional WA only" : " · 지방 WA 전용") : "";
      states.push({
        state: "WA",
        tone: "yes",
        status: `WA ${w.subs.join("/")}${pTag}${rTag}`,
        note: (w.streams || []).slice(0, 2).join(" / ") + (w.as_at ? ` (${w.as_at})` : "")
      });
    } else {
      states.push({
        state: "WA",
        tone: "no",
        status: en ? "Not on WASMOL / Graduate" : "WA WASMOL·졸업생 리스트 미등재",
        note: en ? "Verified WA snapshot 2026-11-17" : "서호주 스냅샷 2026-11-17 기준"
      });
    }

    // 3. SA
    const s = rec.SA;
    if (s) {
      const subs = isOffshore ? (s.off || []) : (s.on || []);
      const ok = subs.length > 0;
      const streamsTxt = (isOffshore ? s.off_streams : s.on_streams) || [];
      states.push({
        state: "SA",
        tone: ok ? "yes" : "no",
        status: ok
          ? (en ? `SA ${isOffshore ? "Offshore" : "Onshore"}: ${subs.join("/")}` : `SA ${isOffshore ? "해외" : "온쇼어"}: ${subs.join("/")}`)
          : (en ? `SA ${isOffshore ? "Offshore Unavailable" : "Onshore Unavailable"}` : `SA ${isOffshore ? "해외 신청 불가" : "온쇼어 미제공"}`),
        note: ok
          ? (streamsTxt[0] || "") + (s.as_at ? ` (${s.as_at})` : "")
          : (s.off_note || (en ? "Onshore SA stream only" : "온쇼어 SA 스트림만 해당"))
      });
    } else {
      states.push({
        state: "SA",
        tone: "no",
        status: en ? "Not on SA Skilled List" : "SA 숙련직종 리스트 미등재",
        note: en ? "Verified SA snapshot 2026-11-17" : "남호주 스냅샷 2026-11-17 기준"
      });
    }

    // 4. ACT
    const a = rec.ACT;
    if (a && Array.isArray(a.subs) && a.subs.length) {
      states.push({
        state: "ACT",
        tone: "yes",
        status: `ACT Critical List: ${a.subs.join("/")}`,
        note: a.note ? a.note : (en ? `Verified ${a.as_at || "2026-11-17"}` : `기준일 ${a.as_at || "2026-11-17"}`)
      });
    } else {
      states.push({
        state: "ACT",
        tone: "no",
        status: en ? "Not on ACT Critical List" : "ACT Critical List 미등재",
        note: en ? "Check ACT Skills List updates" : "캔버라 리스트 갱신 확인"
      });
    }

    // 5. NSW (4-digit Unit Group)
    if (ugRec) {
      states.push({
        state: "NSW",
        tone: "warn",
        status: en ? `Unit Group ${ugCode} Match` : `유닛그룹 ${ugCode} 일치`,
        note: en
          ? `${ugRec.unit_group_name} (4-digit group: verify 6-digit inclusion)`
          : `${ugRec.unit_group_name} (4자리 그룹 기준: NSW 세부 6자리 포함 여부 최종 확인)`
      });
    } else {
      states.push({
        state: "NSW",
        tone: "no",
        status: en ? `Unit Group ${ugCode} Not Listed` : `NSW 유닛그룹 ${ugCode} 미등재`,
        note: en ? "NSW 78 Skills List unit groups" : "NSW 78개 4자리 유닛그룹 리스트 대조"
      });
    }

    // 6. VIC (SOL-wide policy)
    states.push({
      state: "VIC",
      tone: "warn",
      status: en ? "SOL-Wide · 190 Open / 491 Closed" : "SOL 전체 대상 · 190 개방 / 491 중단",
      note: en ? (pol.VIC?.summary_en || "Federal SOL occupation subject to ROI selection") : (pol.VIC?.summary_ko || "연방 SOL 포함 시 ROI 선발 대상")
    });

    // 7. NT (Policy gated)
    states.push({
      state: "NT",
      tone: isOffshore ? "no" : "warn",
      status: isOffshore
        ? (en ? "Offshore & 190 Closed (2026–27)" : "해외 · 190 접수 중단 (2026–27)")
        : (en ? "190 Closed · Onshore 491 Exceptions Only" : "190 중단 · 온쇼어 491 예외만 접수"),
      note: en ? (pol.NT?.summary_en || "") : (pol.NT?.summary_ko || "")
    });

    // 8. TAS (WAF portal check)
    states.push({
      state: "TAS",
      tone: "warn",
      status: isOffshore
        ? (en ? "491 OSOP No Invites · Verify Portal" : "해외 491 OSOP 미실시 · 포털 직접 확인")
        : (en ? "Verify TOSOL on Migration TAS Portal" : "태즈메이니아 포털(TOSOL) 직접 확인"),
      note: en ? (pol.TAS?.summary_en || "") : (pol.TAS?.summary_ko || "")
    });

    return { code, states };
  }

  function renderStateOccSummaryHtml(rawCode, isOffshore, en) {
    const assessed = assessOccAcrossStates(rawCode, isOffshore, en);
    if (!assessed) return "";
    const metaCounts = STATE.occMatrix?.meta?.summary_counts || {};
    const chipsHtml = assessed.states.map((st) => `
      <div class="occ-state-chip occ-state-chip--${escHtml(st.tone)}">
        <div style="font-weight:800;color:#1A1211;">${escHtml(st.state)} · ${escHtml(st.status)}</div>
        <div style="font-size:11.3px;color:#47433E;margin-top:2px;">${escHtml(st.note)}</div>
      </div>
    `).join("");
    return `
      <div class="occ-matrix-card" id="sc-occ-matrix-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
          <strong style="font-size:13.5px;color:#7A1F2B;">
            🔎 ${en ? `ANZSCO ${assessed.code} · 8-State Occupation Matrix (${isOffshore ? "Offshore" : "Onshore"} View)` : `ANZSCO ${assessed.code} 기준 8개 주/준주 직종 리스트 대조 (${isOffshore ? "해외 Offshore" : "호주 내 Onshore"} 기준)`}
          </strong>
          <span style="font-size:11px;color:#525866;">
            ${en ? `QLD On ${metaCounts.qld_onshore || 209}/Off ${metaCounts.qld_offshore || 97} · ACT ${metaCounts.act || 279} · WA ${metaCounts.wa_unique || 384} · SA ${metaCounts.sa_unique || 351} · NSW ${metaCounts.nsw_unit_groups || 78} UG` : `QLD 온${metaCounts.qld_onshore || 209}/해외${metaCounts.qld_offshore || 97} · ACT ${metaCounts.act || 279} · WA ${metaCounts.wa_unique || 384} · SA ${metaCounts.sa_unique || 351} · NSW ${metaCounts.nsw_unit_groups || 78}그룹`}
          </span>
        </div>
        <div class="occ-matrix-grid">${chipsHtml}</div>
      </div>
    `;
  }

  function buildGsmCrossLinksHtml(rawCode, loc, en) {
    const code = extractAnzsco6(rawCode);
    const isOff = loc === "OFFSHORE";
    const ageVal = document.getElementById("pt-age")?.value || "25_33";
    const ageMap = { "30": 29, "25_33": 35, "15": 42, "0": 47, "25": 23 };
    const ageNum = ageMap[ageVal] || 32;
    const langQ = en ? "&lang=en" : "";
    const solHref = code
      ? `https://changa9090.github.io/parkco-visa-solution-guide/?occ=${encodeURIComponent(code)}&loc=${isOff ? "offshore" : "onshore"}&age=${ageNum}${langQ}#module-sol`
      : `https://changa9090.github.io/parkco-visa-solution-guide/${en ? "?lang=en" : ""}#module-sol`;
    const damaHref = code
      ? `https://changa9090.github.io/parkco-dama-navigator/?anzsco=${encodeURIComponent(code)}&age=${ageNum}${langQ}`
      : `https://changa9090.github.io/parkco-dama-navigator/${en ? "?lang=en" : ""}`;
    const sidHref = code
      ? `https://changa9090.github.io/parkco-sid-ens-navigator/?anzsco=${encodeURIComponent(code)}&age=${ageNum}${langQ}`
      : `https://changa9090.github.io/parkco-sid-ens-navigator/${en ? "?lang=en" : ""}`;
    return `
      <div class="pk-cross-links-row">
        <a href="${escHtml(solHref)}" target="_blank" rel="noopener" class="pk-cross-link-btn">🧭 ${en ? "All Visas & Caveats in Solution Guide ↗" : "솔루션 가이드에서 전체 비자·Caveat 보기 ↗"}</a>
        <a href="${escHtml(damaHref)}" target="_blank" rel="noopener" class="pk-cross-link-btn">🗺️ ${en ? "Check 13 DAMA Age/Salary Concessions ↗" : "13개 DAMA 연령·연봉 특례 조회 ↗"}</a>
        <a href="${escHtml(sidHref)}" target="_blank" rel="noopener" class="pk-cross-link-btn">💼 ${en ? "Compare 482 SID / 186 Sponsor Options ↗" : "482 SID · 186 고용주 스폰서 비교 ↗"}</a>
      </div>
    `;
  }

  /* 3. 8-State Combinator */
  function updateStateCombinator(markInteracted) {
    if (markInteracted !== false) {
      STATE.stateInteracted = true;
    }
    const en = STATE.lang === "en";
    const loc = document.getElementById("sc-current-loc")?.value || "QLD";
    const occInputEl = document.getElementById("sc-occ-code");
    if (occInputEl && occInputEl.value !== undefined) {
      const typedCode = extractAnzsco6(occInputEl.value);
      if (typedCode || occInputEl.value.trim() === "") {
        STATE.selectedAnzsco = typedCode;
      }
    }
    const sector = document.getElementById("sc-sector")?.value || "general";
    const resM = Math.max(0, parseFloat(document.getElementById("sc-res-months")?.value || "0") || 0);
    const workM = Math.max(0, parseFloat(document.getElementById("sc-work-months")?.value || "0") || 0);
    const hrs = parseInt(document.getElementById("sc-work-hours")?.value || "35", 10);
    const grad = document.getElementById("sc-graduate")?.value || "no";
    const out = document.getElementById("state-combinator-result");
    if (STATE_RULES[loc]) {
      renderStateDeepDive(loc);
    }
    if (!out) return;

    if (!STATE.stateInteracted) {
      out.innerHTML = `
        <div class="pk-empty-prompt">
          <div class="pk-empty-prompt__title">${en ? "Choose your residence, work months (0 allowed), hours, and sector on the left to assess 8-State 190 & 491 eligibility." : "좌측에서 거주 주·근무 개월(무경력 0개월 가능)·주당 근무시간·직군 분야를 선택하면 8개 주/준주 190·491 적격 여부를 판정합니다."}</div>
          <p class="pk-empty-prompt__desc">${en ? "Live program-year intake status (Open / Limited / Closed / Unsaid) is checked first before standing stream criteria." : "주정부 원문 페이지의 당해 연도 실제 접수 개방 여부(Open / Limited / Closed)를 상설 기준보다 우선 대조합니다."}</p>
          <div class="pk-empty-prompt__actions">
            <button type="button" class="btn-burgundy pk-demo-trigger" style="font-size:12.5px;padding:7px 14px;">${en ? "Load Sample Profile" : "예시 데이터 넣어보기"}</button>
          </div>
        </div>
      `;
      updateDiagnosticPreview();
      return;
    }

    let findings = [];
    if (STATE.selectedAnzsco) {
      const occBoxHtml = renderStateOccSummaryHtml(STATE.selectedAnzsco, loc === "OFFSHORE", en);
      if (occBoxHtml) findings.push(occBoxHtml);
    }
    if (STATE.pointsInteracted && STATE.ageBlocked) {
      findings.push(en
        ? `<div class="alert-box alert-box--danger" style="margin-bottom:0.65rem;"><strong>❌ Ineligible for State Nomination 190 &amp; 491 (Exceeds Under-45 Statutory Cap)</strong>: Even if state residence or contract criteria below are met, Subclasses 190 and 491 cannot be invited at age 45+. Check DAMA (Age 50/55) or Subclass 186 exemptions.</div>`
        : `<div class="alert-box alert-box--danger" style="margin-bottom:0.65rem;"><strong>❌ 신청 불가 (만 45세 미만 법정 상한 초과 · DAMA/186 특례 등 대체 경로 검토)</strong>: 아래 주정부 거주·근무 기준을 충족하더라도 초청 시점 만 45세 이상은 190·491 노미네이션 신청이 원천 불가합니다.</div>`);
    }

    if (loc === "OFFSHORE") {
      const nt190 = getProgramRecord("NT", "190");
      const nsw491 = getProgramRecord("NSW", "491");
      const vic491 = getProgramRecord("VIC", "491");
      const tas491 = getProgramRecord("TAS", "491");
      const qld190 = getProgramRecord("QLD", "190");

      const ntLineKo = (isActiveCurrent(nt190) && nt190.offshore_closed)
        ? `• <strong>NT (노던준주)</strong>: ⛔ <strong>현재 190 및 모든 해외(Offshore) 스트림 신규 신청 접수 중단</strong> (2026–27 충분한 신청 접수 완료).`
        : `• <strong>NT (노던준주)</strong>: 상설 해외 491 스트림 공고 확인 필요.`;
      const ntLineEn = (isActiveCurrent(nt190) && nt190.offshore_closed)
        ? `• <strong>NT (Northern Territory)</strong>: ⛔ <strong>Closed to subclass 190 and all offshore streams</strong> for 2026–27.`
        : `• <strong>NT (Northern Territory)</strong>: Check current offshore 491 stream availability.`;

      const tasLineKo = (isActiveCurrent(tas491) && tas491.osop_closed)
        ? `• <strong>TAS (태즈메이니아)</strong>: 491 Overseas Skilled Occupation Profiles(초청 전용)는 <strong>2026–27 초청 미실시</strong> (단, 태즈메이니아 보건·학교 잡오퍼 보유 시 190 경로는 유지).`
        : `• <strong>TAS (태즈메이니아)</strong>: 해외 경로 개방 공지 확인.`;
      const tasLineEn = (isActiveCurrent(tas491) && tas491.osop_closed)
        ? `• <strong>TAS (Tasmania)</strong>: Subclass 491 Overseas Skilled Occupation Profiles has <strong>no invitations planned for 2026–27</strong> (190 Health/Education Job Offer pathway remains).`
        : `• <strong>TAS (Tasmania)</strong>: Check current offshore pathways.`;

      const vicNswKo = `• <strong>VIC / NSW</strong>: VIC <strong>190 ROI 접수 중(주 발표 900석)</strong>${isActiveCurrent(vic491) && vic491.badge === "closed" ? " · <strong>VIC 491 현재 ROI 중단</strong>" : ""} / NSW 190 초청 전용(개방·마감 문구 unsaid)${isActiveCurrent(nsw491) && nsw491.badge === "closed" ? " · <strong>NSW 491 현재 연도 마감</strong>" : ""}.`;
      const vicNswEn = `• <strong>VIC / NSW</strong>: VIC <strong>190 ROI open (900 places)</strong>${isActiveCurrent(vic491) && vic491.badge === "closed" ? " · <strong>VIC 491 ROI closed</strong>" : ""} / NSW 190 invitation-only${isActiveCurrent(nsw491) && nsw491.badge === "closed" ? " · <strong>NSW 491 closed</strong>" : ""}.`;

      const qldLineKo = (isActiveCurrent(qld190) && qld190.badge === "closed")
        ? `• <strong>QLD (퀸즐랜드)</strong>: ⛔ <strong>현재 SNMP ROI 마감</strong>.`
        : `• <strong>QLD (퀸즐랜드)</strong>: <strong>2026–27 SNMP 발표 (2026-11-06 ROI 개시)</strong> · 해외 QSOL(97개 직군) 대상 최근 3년 내 최소 1년 경력(주 20h+) · 현재 재직 요건 폐지(단일 서브클래스 190/491 택1).`;
      const qldLineEn = (isActiveCurrent(qld190) && qld190.badge === "closed")
        ? `• <strong>QLD (Queensland)</strong>: ⛔ <strong>SNMP ROIs currently closed</strong>.`
        : `• <strong>QLD (Queensland)</strong>: <strong>2026–27 SNMP published (ROIs open 6 Nov 2026)</strong> · Offshore QSOL (97 occupations), ≥1 yr experience in last 3 yrs (≥20h/wk), current employment NOT required (single-subclass ROI).`;

      findings.push(en
        ? `<div class="alert-box alert-box--warn"><strong>🌏 Offshore Applicant Program-Year Intake &amp; Standing Summary</strong>:<br/>
        • <strong>SA (South Australia)</strong>: Direct SkillSelect EOI invitations (no ROI needed offshore; ≥3 yrs experience in last 5 yrs; offshore page priority industries: Construction, Engineering, Manufacturing, Trades, Health, Education).<br/>
        ${vicNswEn}<br/>
        • <strong>ACT (Canberra)</strong>: 2026–27 allocation unannounced; separate fact: 12 Oct 2026 round issued 63 Overseas Critical Skill 190 invitations (491: 0).<br/>
        • <strong>WA (Western Australia)</strong>: 2026–27 opening/closing unsaid on SNMP page (anchors show 2025–26; WA construction sector invitees exempt from job contract).<br/>
        ${tasLineEn}<br/>
        ${qldLineEn}<br/>
        ${ntLineEn}</div>`
        : `<div class="alert-box alert-box--warn"><strong>🌏 해외 거주자(Offshore) 주별 현재 접수 상태 &amp; 상설 기준 요약</strong>:<br/>
        • <strong>SA (남호주)</strong>: 해외 지원자는 별도 ROI 없이 SkillSelect EOI로 선발 (최근 5년 내 숙련 경력 3년 · 해외 페이지 2026–27 우선 산업: Construction, Engineering, Manufacturing, Trades, Health, Education).<br/>
        ${vicNswKo}<br/>
        • <strong>ACT (캔버라)</strong>: 2026–27 배정 미발표 (참고: 2026-10-12 라운드에서 해외 Critical Skill 190 63건 초청 · 491 0건).<br/>
        • <strong>WA (서호주)</strong>: 이 조회에서 2026–27 개방·마감 문장 없음(unsaid · 각주상 WA 건설업 직종 초청자는 고용계약 면제).<br/>
        ${tasLineKo}<br/>
        ${qldLineKo}<br/>
        ${ntLineKo}</div>`);
    } else {
      const rule = STATE_RULES[loc];
      const rec190 = getProgramRecord(loc, "190");
      const rec491 = getProgramRecord(loc, "491");
      const closed190 = isActiveCurrent(rec190) && rec190.badge === "closed";
      const closed491 = isActiveCurrent(rec491) && rec491.badge === "closed";

      findings.push(renderProgramStatusStrip(loc, true));

      let status190 = "";
      let status491 = "";

      if (loc === "QLD") {
        const req190 = sector === "construction" ? 3 : 9;
        const req491 = sector === "construction" ? 3 : 6;
        const gradNoteKo = (grad === "bachelor_master" || grad === "phd")
          ? " · QLD 대학 졸업생(2022.07.01 이후 수료)은 모든 Skill Level 1 직무 근무도 인정"
          : "";
        const gradNoteEn = (grad === "bachelor_master" || grad === "phd")
          ? " · QLD Uni Graduates (post-1 Jul 2022) may count ANY Skill Level 1 work"
          : "";
        const stand190 = (resM >= req190 && workM >= req190 && hrs >= 20)
          ? (en ? `2026–27 criteria met (≥${req190}m res & work @ ≥20h/wk${gradNoteEn}; 2025–26 ATO NOA required)` : `2026–27 기준(${req190}개월 · 주 20h+ 유급근무${gradNoteKo} · 2025–26 ATO NOA 필수) 충족`)
          : (en ? `2026–27 criteria shortfall (needs ≥${req190}m @ ≥20h/wk${gradNoteEn})` : `2026–27 기준 미달 (최소 ${req190}개월 · 주 20h+ 필요${gradNoteKo})`);
        const stand491 = (resM >= req491 && workM >= req491 && hrs >= 20)
          ? (en ? `2026–27 Regional QLD criteria met (≥${req491}m @ ≥20h/wk${gradNoteEn}; 2025–26 ATO NOA required)` : `2026–27 지방 QLD 기준(${req491}개월 · 주 20h+${gradNoteKo} · 2025–26 ATO NOA 필수) 충족`)
          : (en ? `2026–27 Regional QLD shortfall (needs ≥${req491}m @ ≥20h/wk${gradNoteEn})` : `2026–27 지방 QLD 기준 미달 (${req491}개월 · 주 20h+ 필요${gradNoteKo})`);
        const gateTagKo = rec190?.badge === "limited" ? "[2026–27 SNMP 발표 · 2026-11-06 신규 ROI 개시]" : (rec190?.badge === "open" ? "[2026–27 신규 ROI 접수 중]" : "");
        const gateTagEn = rec190?.badge === "limited" ? "[2026–27 Published · ROIs Open 6 Nov 2026]" : (rec190?.badge === "open" ? "[2026–27 ROIs Open]" : "");
        status190 = closed190
          ? (en ? `⛔ <strong>QLD 190 [ROIs Closed]</strong> · ${stand190}` : `⛔ <strong>QLD 190 [ROI 마감]</strong> · (${stand190})`)
          : (en ? `✅ <strong>QLD 190 ${gateTagEn}</strong>: ${stand190}` : `✅ <strong>QLD 190 ${gateTagKo}</strong>: ${stand190}`);
        status491 = closed491
          ? (en ? `⛔ <strong>QLD 491 [ROIs Closed]</strong> · ${stand491}` : `⛔ <strong>QLD 491 [ROI 마감]</strong> · (${stand491})`)
          : (en ? `✅ <strong>QLD 491 ${gateTagEn}</strong>: ${stand491}` : `✅ <strong>QLD 491 ${gateTagKo}</strong>: ${stand491}`);
      } else if (loc === "NSW") {
        status190 = resM >= 6
          ? (en ? `ℹ️ <strong>NSW 190 (EOI Invite Only · Status Unsaid)</strong>: ≥6m NSW residence met (cannot apply directly; 14-day invite window)` : `ℹ️ <strong>NSW 190 (초청 전용 · 개방/마감 문장 unsaid)</strong>: NSW 6개월 연속 거주 상설 요건 충족 (직접 신청 불가 · 초청 유효 14일)`)
          : (en ? `⏳ <strong>NSW 190</strong>: Requires 6m continuous NSW residence (or paid ≥20h/wk in nominated role)` : `⏳ <strong>NSW 190</strong>: NSW 6개월 연속 거주 또는 지명직군 주 20h+ 재직 필요 (직접 신청 불가)`);
        const standNsw491Ko = (grad === "bachelor_master" || grad === "phd")
          ? "상설 Pathway 3(지방 NSW 졸업생) 요건 해당"
          : ((workM >= 6 && hrs >= 20) ? "상설 Pathway 1(지방 NSW 6개월 근무) 요건 해당" : (resM >= 3 ? "상설 Pathway 2(3개월 거주) 요건 해당" : "상설 최소 거주/근무 미달"));
        const standNsw491En = (grad === "bachelor_master" || grad === "phd")
          ? "Meets standing Pathway 3 criteria"
          : ((workM >= 6 && hrs >= 20) ? "Meets standing Pathway 1 criteria" : (resM >= 3 ? "Meets standing Pathway 2 residence" : "Below standing residence/work threshold"));
        status491 = closed491
          ? (en
            ? `⛔ <strong>NSW 491 Closed for Current Program Year (Pathway 1: Currently Closed)</strong> · Direct applications are NOT open (${standNsw491En} for future reopening)`
            : `⛔ <strong>NSW 491 현재 프로그램 연도 신청 마감 (Pathway 1: Currently Closed)</strong> · 현재 직접 신청 불가 (${standNsw491Ko} · 차기 개방 시 참고)`)
          : ((grad === "bachelor_master" || grad === "phd")
            ? (en ? `✅ <strong>NSW 491 Pathway 3 Eligible</strong>` : `✅ <strong>NSW 491 Pathway 3 직접 신청 가능!</strong>`)
            : ((workM >= 6 && hrs >= 20)
              ? (en ? `✅ <strong>NSW 491 Pathway 1 Eligible</strong>` : `✅ <strong>NSW 491 Pathway 1 직접 신청 가능!</strong>`)
              : (en ? `⏳ NSW 491: ${standNsw491En}` : `⏳ NSW 491: ${standNsw491Ko}`)));
      } else if (loc === "VIC") {
        status190 = en
          ? `✅ <strong>VIC 190 ROI Open (900 State Places)</strong>: Living in VIC or overseas; no minimum employment required on 190 criteria page`
          : `✅ <strong>VIC 190 ROI 접수 중 (주 페이지 발표 900석)</strong>: 빅토리아/해외 거주 가능 · 190 요건 페이지상 취업 필수 아님`;
        const standVic491Ko = (hrs >= 20 && workM >= 1)
          ? "상설 온쇼어 요건(지방 VIC 거주·숙련 재직) 해당"
          : "상설 온쇼어 요건은 지방 VIC 거주·재직 필요";
        const standVic491En = (hrs >= 20 && workM >= 1)
          ? "Meets standing Regional VIC work rule"
          : "Standing onshore rule requires Regional VIC work";
        status491 = closed491
          ? (en
            ? `⛔ <strong>VIC 491 ROIs Not Currently Accepted (2026–27 Places Not Finalised)</strong> · (${standVic491En})`
            : `⛔ <strong>VIC 491 현재 ROI 접수 중단 (2026–27 배정 자리 미확정)</strong> · (${standVic491Ko})`)
          : (en ? `✅ <strong>VIC 491</strong>: ${standVic491En}` : `✅ <strong>VIC 491</strong>: ${standVic491Ko}`);
      } else if (loc === "WA") {
        if (grad !== "no") {
          status190 = en
            ? `ℹ️ <strong>WA 190 (2026–27 Status Unsaid · WA Graduate Stream Met)</strong>: 2+ yrs WA study waives both prior work experience (0m allowed) and the 6m employment contract ($0 fee)`
            : `ℹ️ <strong>WA 190 (2026–27 개방·마감 문구 unsaid · WA Graduate 스트림 충족)</strong>: 서호주 2년+ 대면 학업 수료 시 사전 경력(0개월 허용) 및 6개월 고용계약 모두 면제 ($0 수수료)`;
          status491 = en
            ? `ℹ️ <strong>WA 491 (2026–27 Status Unsaid · WA Graduate Stream Met)</strong>: 0m prior work &amp; no employment contract required ($0 fee)`
            : `ℹ️ <strong>WA 491 (2026–27 개방·마감 문구 unsaid · WA Graduate 스트림 충족)</strong>: 사전 경력(0개월) 및 고용계약 전면 면제 ($0 수수료)`;
        } else if (sector === "construction") {
          status190 = en
            ? `ℹ️ <strong>WA 190 (2026–27 Status Unsaid · WA Building &amp; Construction Contract Waiver Met)</strong>: Official WA footnote waives the 6-month employment contract for Building &amp; Construction occupations even with 0m local work ($0 fee)`
            : `ℹ️ <strong>WA 190 (2026–27 개방·마감 문구 unsaid · WA 건설업 고용계약 면제 충족)</strong>: 서호주 원문 각주상 건축·건설(Building &amp; Construction) 직종 초청자는 6개월 고용계약 및 사전 WA 근무 요건이 모두 면제됩니다 ($0 수수료)`;
          status491 = en
            ? `ℹ️ <strong>WA 491 (2026–27 Status Unsaid · WA Building &amp; Construction Met)</strong>: No employment contract and 0m prior WA work required ($0 fee)`
            : `ℹ️ <strong>WA 491 (2026–27 개방·마감 문구 unsaid · WA 건설업 기준 충족)</strong>: 고용계약 및 사전 WA 경력 요건 없음 ($0 수수료)`;
        } else if (sector === "health_edu") {
          status190 = hrs >= 35
            ? (en
              ? `ℹ️ <strong>WA 190 (Status Unsaid · WASMOL Sch 1/2 Health &amp; Teaching)</strong>: 6m full-time (≥35h/wk) WA contract met (note WASMOL Sch 1 Health/Medical also requires ≥1 yr AU/overseas experience in last 10 yrs)`
              : `ℹ️ <strong>WA 190 (개방·마감 문구 unsaid · 보건·교육 스트림)</strong>: WA 6개월 풀타임(주 35h+) 고용계약 기준 충족 (단 WASMOL Sch 1 의료직군은 최근 10년 내 국내·외 경력 1년 이상 별도 확인 필요)`)
            : (en
              ? `⏳ <strong>WA 190 (Status Unsaid)</strong>: Non-graduate Health/Teaching 190 requires a 6m full-time (≥35h/wk) WA contract (waived for WA 491)`
              : `⏳ <strong>WA 190 (개방·마감 문구 unsaid)</strong>: 비졸업생 보건·교육 190은 WA 6개월 풀타임(주 35h+) 고용계약 필요 (WA 491은 고용계약 면제)`);
          status491 = en
            ? `ℹ️ <strong>WA 491 (2026–27 Status Unsaid)</strong>: No WA employment contract required ($0 fee; WASMOL Sch 1 Health/Medical requires ≥1 yr AU/overseas experience in last 10 yrs)`
            : `ℹ️ <strong>WA 491 (2026–27 개방·마감 문구 unsaid)</strong>: 고용계약 불요 ($0 수수료 · 단 WASMOL Sch 1 의료직군은 최근 10년 내 국내·외 경력 1년 필요)`;
        } else {
          status190 = hrs >= 35
            ? (en
              ? `ℹ️ <strong>WA 190 (2026–27 Status Unsaid · WASMOL Sch 2 General)</strong>: Standing 6m full-time (≥35h/wk) WA employment contract rule met (0m prior work required by WA)`
              : `ℹ️ <strong>WA 190 (2026–27 개방·마감 문구 unsaid · WASMOL Sch 2 일반)</strong>: 상설 WA 6개월 풀타임(주 35h+) 고용계약 기준 충족 (사전 근무 개월 요건 없음)`)
            : (en
              ? `⏳ <strong>WA 190 (Status Unsaid)</strong>: General stream standing rule requires a 6m FT (≥35h/wk) WA contract (waived for WA Construction, WA Graduates &amp; all WA 491)`
              : `⏳ <strong>WA 190 (개방·마감 문구 unsaid)</strong>: 상설 일반 스트림 190은 WA 6개월 풀타임(주 35h+) 고용계약 필요 (WA 건설업·졸업생 및 WA 491은 고용계약 면제)`);
          status491 = en
            ? `ℹ️ <strong>WA 491 (2026–27 Status Unsaid · WASMOL Sch 2)</strong>: Standing WA 491 criteria met (0m prior work &amp; no employment contract required; $0 fee)`
            : `ℹ️ <strong>WA 491 (2026–27 개방·마감 문구 unsaid · WASMOL Sch 2)</strong>: 상설 서호주 491 기준 충족 (사전 경력 0개월 허용 및 고용계약 불요 · $0 수수료)`;
        }
      } else if (loc === "SA") {
        const req190 = grad !== "no" ? 6 : 12;
        const standSa190 = (resM >= 12 && workM >= req190 && hrs >= 30)
          ? (en ? `Standing ≥${req190}m work met` : `상설 ${req190}개월 근무 기준 충족`)
          : (en ? `Standing rule typically needs 12m res + ${req190}m work` : `상설 기준 통상 12개월 거주 + ${req190}개월 근무`);
        const standSa491 = (workM >= 6 && hrs >= 20)
          ? (en ? `Standing ≥6m work met` : `상설 6개월 근무 기준 충족`)
          : (en ? `Standing rule needs ≥6m work @ ≥20h/wk` : `상설 기준 주 20h+ 6개월 근무 필요`);
        status190 = en
          ? `◐ <strong>SA 190 [Limited Onshore ROI · Visas Expiring by 31 Jan 2027]</strong>: ${standSa190}`
          : `◐ <strong>SA 190 [제한 개방 · 현 비자 2027-01-31까지 만료자 ROI 접수]</strong>: ${standSa190}`;
        status491 = en
          ? `◐ <strong>SA 491 [Limited Onshore ROI · Visas Expiring by 31 Jan 2027]</strong>: ${standSa491}`
          : `◐ <strong>SA 491 [제한 개방 · 현 비자 2027-01-31까지 만료자 ROI 접수]</strong>: ${standSa491}`;
      } else if (loc === "TAS") {
        status190 = (grad === "bachelor_master" || grad === "phd" || grad === "vet_2yr")
          ? (en ? `✅ <strong>TAS 190 Open (1,250 State Places · TSG 2yr Study)</strong>: Eligible to lodge ROI` : `✅ <strong>TAS 190 개방 (주 발표 1,250석 · 졸업생 TSG 2년 학업)</strong>: ROI 접수 가능`)
          : ((workM >= 6 && hrs >= 20) ? (en ? `✅ <strong>TAS 190 Open (1,250 State Places · TSE Employment)</strong>: 6–15m @ ≥20h/wk (TSE Gold requires ≥30h/wk single job)` : `✅ <strong>TAS 190 개방 (주 발표 1,250석 · 숙련취업 TSE)</strong>: 6~15개월 근무 확인 (TSE Gold는 단일 직장 주 30시간 필수)`) : (en ? `⏳ TAS 190: Needs 6–15m work @ ≥20h/wk or 2yr TAS study` : `⏳ TAS 190: 최소 6~15개월(주 20h+) 근무 또는 2년 학업 필요`));
        status491 = (grad !== "no" || (workM >= 6 && hrs >= 20))
          ? (en ? `✅ <strong>TAS 491 Open Onshore (800 State Places)</strong>: 1yr TAS study or 6m work @ ≥20h/wk met` : `✅ <strong>TAS 491 온쇼어 개방 (주 발표 800석)</strong>: 1년 학업 또는 6개월(주 20h+) 근무 충족`)
          : (en ? `⏳ TAS 491: Needs 6m work @ ≥20h/wk or 1yr TAS study` : `⏳ TAS 491: 주 20h+ 6개월 근무 또는 1년 학업 필요`);
      } else if (loc === "ACT") {
        const standAct190 = grad === "phd"
          ? (en ? "Meets ACT Doctorate Streamlined standing rule (54 invited in 12 Oct 2026 round)" : "상설 ACT 박사(Doctorate) 특례 해당 (2026-10-12 라운드 54건 초청)")
          : ((resM >= 6 && workM >= 6 && hrs >= 30) ? (en ? "Meets standing 6m res + 26/30w work" : "상설 6개월 거주 + 30주 중 26주 근무 충족") : (en ? "Needs 6m res + 26/30w work" : "상설 6개월 거주 + 30주 중 26주 근무 필요"));
        const standAct491 = (resM >= 3 && workM >= 3 && hrs >= 15)
          ? (en ? "Meets standing 3m res + 13/15w work" : "상설 3개월 거주 + 15주 중 13주 근무 충족")
          : (en ? "Needs 3m res + 13/15w work" : "상설 3개월 거주 + 15주 중 13주 근무 필요");
        status190 = en
          ? `◐ <strong>ACT 190 [2026–27 Allocation Unannounced]</strong>: ${standAct190}`
          : `◐ <strong>ACT 190 [2026–27 배정 미발표]</strong>: ${standAct190}`;
        status491 = en
          ? `◐ <strong>ACT 491 [2026–27 Allocation Unannounced · 0 Invited on 12 Oct]</strong>: ${standAct491}`
          : `◐ <strong>ACT 491 [2026–27 배정 미발표 · 10월 12일 라운드 초청 0건]</strong>: ${standAct491}`;
      } else if (loc === "NT") {
        const standNt190 = (resM >= 6 && (grad !== "no" || (workM >= 6 && hrs >= 35)))
          ? (en ? "Standing 6m NT rule met" : "상설 NT 6개월/졸업생 기준 해당")
          : (en ? "Below standing 6m FT NT rule" : "상설 NT 6개월 풀타임 기준 미달");
        const standNt491 = (grad !== "no" || (resM >= 6 && workM >= 6 && hrs >= 35))
          ? (en ? "Meets onshore NT Graduate/Resident base criteria" : "온쇼어 NT Graduate/Resident 기본 자격 해당")
          : (en ? "Below onshore NT Graduate/Resident base criteria" : "온쇼어 NT Graduate/Resident 기본 자격 미달");
        status190 = closed190
          ? (en
            ? `⛔ <strong>NT 190 Closed for 2026–27</strong> · No new subclass 190 or offshore applications accepted (${standNt190})`
            : `⛔ <strong>NT 190 신규 신청 접수 중단 (2026–27 충분한 신청 접수)</strong> · (${standNt190})`)
          : (en ? `✅ <strong>NT 190</strong>: ${standNt190}` : `✅ <strong>NT 190</strong>: ${standNt190}`);
        status491 = (isActiveCurrent(rec491) && rec491.badge !== "open")
          ? (en
            ? `◐ <strong>NT 491 Exception-Only Intake</strong> · Open ONLY if onshore NT Graduate/Resident facing visa expiry (ineligible for 485), turning 45, or dropping below 65 pts before <strong>30 Sep 2027</strong> (${standNt491}; offshore closed)`
            : `◐ <strong>NT 491 예외 대상만 제한 접수</strong> · 온쇼어 NT Graduate/Resident 중 <strong>2027-09-30 전</strong> 비자 만료(485 불가)·만 45세 도래·점수 65점 미달 예정자만 신청 가능 (${standNt491} · 해외 491 중단)`)
          : (en ? `✅ <strong>NT 491</strong>: ${standNt491}` : `✅ <strong>NT 491</strong>: ${standNt491}`);
      }

      const boxTone = (closed190 && closed491) ? "alert-box--danger" : ((closed190 || closed491) ? "alert-box--warn" : "alert-box--success");
      findings.push(`
        <div class="alert-box ${boxTone}" style="margin-bottom:0.65rem;">
          <strong>📍 ${en ? "Standing Criteria & Intake Gate" : "상설 자격 기준 대조 결과 (접수 상태 우선 적용)"}: ${rule.name}</strong><br/>
          • <strong>${en ? "Standing Process & Fee" : "상설 절차·수수료 안내"}</strong>: ${en ? rule.process_en : rule.process} | <strong>${en ? rule.fee_en : rule.fee}</strong><br/>
          • ${status190}<br/>
          • ${status491}
        </div>
        <div class="alert-box alert-box--warn">
          ${en
            ? "<strong>💡 Interstate Alternative Check</strong>: VIC 190 ROIs (900 places) and TAS 190/491 ROIs (2,050 total places) have active 2026–27 opening notices; always verify each state's live status strip above before relocating."
            : "<strong>💡 타 주(Interstate) 대안 확인</strong>: 2026–27 개시 공지가 확인된 VIC 190(900석)·TAS(합계 2,050석) 또는 SA 해외/제한 ROI 등 위 상태 층의 실시간 개방 여부를 먼저 비교한 뒤 이주·접수 시점을 설계하시기 바랍니다."}
        </div>
      `);
    }

    findings.push(buildGsmCrossLinksHtml(STATE.selectedAnzsco, loc, en));
    out.innerHTML = findings.join("");
    if (STATE_RULES[loc]) {
      renderStateDeepDive(loc);
    }
    updateDiagnosticPreview();
  }

  /* 4. Render 8-State Deep Dive Card */
  function renderStateDeepDive(stateCode) {
    const en = STATE.lang === "en";
    STATE.activeTab = stateCode;
    document.querySelectorAll(".state-tab-btn").forEach((btn) => {
      const active = btn.getAttribute("data-state") === stateCode;
      btn.classList.toggle("active", active);
    });
    const r = STATE_RULES[stateCode];
    const card = document.getElementById("state-deep-dive-card");
    if (!r || !card) return;

    const rec491 = getProgramRecord(stateCode, "491");
    const rec190 = getProgramRecord(stateCode, "190");
    let trapText = en ? r.traps_en : r.traps;
    if (stateCode === "NSW" && isActiveCurrent(rec491) && rec491.badge === "closed") {
      trapText = en
        ? "⚠️ Program-Year Closure Gate: Subclass 491 applications (including Pathway 1: Currently Closed) are closed for the current program year as all places are allocated. The Pathway 1 & 3 rules above remain standing criteria for future reopening."
        : "⚠️ 현재 프로그램 연도 마감 주의: NSW 491은 배정 소진으로 마감되었으며 Pathway 1 단계도 ‘Currently Closed’입니다. 위 Pathway 1·3 직접 신청 요건은 상설 기준(Standing Criteria)이므로 원문 배지가 open으로 전환되기 전에는 현재 접수 경로로 간주하지 마시기 바랍니다.";
    } else if (stateCode === "NT" && isActiveCurrent(rec190) && rec190.badge === "closed") {
      trapText = en
        ? "⚠️ 2026–27 Intake Gate: Subclass 190 and all offshore streams are closed; onshore 491 accepts only deadline-exception applicants (<30 Sep 2027). Standing stream rules above apply only when intake is open."
        : "⚠️ 2026–27 접수 제한 주의: 현재 NT 190 및 모든 해외 스트림 신규 접수는 중단되었고 온쇼어 491도 2027-09-30 전 비자·연령·점수 마감 예외 대상만 받습니다. 위 일반 스트림은 상설 요건입니다.";
    }

    const rawStreams = en ? r.streams_en : r.streams;
    const streams = rawStreams.map((s) => {
      if (stateCode === "NSW" && isActiveCurrent(rec491) && rec491.badge === "closed" && s.includes("Subclass 491")) {
        return en
          ? `[Closed for Current Program Year · Standing Rule] ${s.replace(/Direct Application/g, "Standing Direct Pathway (Currently Closed)")}`
          : `[현재 프로그램 연도 마감 · 상설 요건] ${s.replace(/직접 신청!/g, "상설 직접 신청 경로(현재 Closed)").replace(/직접 노미네이션 신청 가능!/g, "상설 요건(현재 연도 마감)") .replace(/직접 신청 가능!/g, "상설 요건(현재 연도 마감)")}`;
      }
      return s;
    });
    let occDeepBadge = "";
    if (STATE.selectedAnzsco) {
      const locSel = document.getElementById("sc-current-loc")?.value || "QLD";
      const assessed = assessOccAcrossStates(STATE.selectedAnzsco, locSel === "OFFSHORE", en);
      const stHit = assessed?.states?.find((x) => x.state === stateCode);
      if (stHit) {
        occDeepBadge = `<div class="occ-state-chip occ-state-chip--${escHtml(stHit.tone)}" style="margin-bottom:10px;"><strong>🔎 ANZSCO ${escHtml(STATE.selectedAnzsco)} (${escHtml(stHit.state)}): ${escHtml(stHit.status)}</strong><br/><span style="font-size:12px;">${escHtml(stHit.note)}</span></div>`;
      }
    }
    card.innerHTML = `
      ${occDeepBadge}
      ${renderProgramStatusStrip(stateCode, false)}
      <div style="background:#FCFAF6;border:1.5px solid #DED6C8;border-radius:12px;padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <span style="display:inline-block;font-size:11px;font-weight:800;background:#EAE3D5;color:#47433E;padding:2px 8px;border-radius:4px;margin-bottom:5px;">
              ${en ? "STANDING ELIGIBILITY CRITERIA (APPLY WHEN INTAKE IS OPEN)" : "상설 스트림 요건 (Standing Criteria · 위 프로그램 연도 접수 상태 우선)"}
            </span>
            <h4 style="margin:0;font-size:18px;font-weight:800;color:#1A1211;">${r.name}</h4>
            <p style="margin:4px 0 0;font-size:13.8px;color:#47433E;"><strong>${en ? "Standing Process" : "상설 전형 방식"}</strong>: ${en ? r.process_en : r.process} | <strong>${en ? "Standing Fee Reference" : "상설 수수료 안내"}</strong>: <strong style="color:#7A1F2B;">${en ? r.fee_en : r.fee}</strong></p>
          </div>
          <a href="${r.portal}" target="_blank" rel="noopener" class="btn-burgundy" style="font-size:12.5px;padding:7px 14px;">${en ? "Open Official State Portal →" : "공식 주정부 포털 열기 →"}</a>
        </div>
        <ul style="margin:0 0 14px;padding-left:18px;font-size:14px;line-height:1.65;color:#2E2E2E;">
          ${streams.map((s) => `<li style="margin-bottom:6px;">${s}</li>`).join("")}
        </ul>
        <div class="alert-box alert-box--warn" style="margin:0;">
          ${trapText}
        </div>
      </div>
    `;
  }

  /* 5. Subclass 191 & Total Cost Calculator */
  function updateCostAnd191(markInteracted) {
    if (markInteracted !== false) STATE.costInteracted = true;
    const en = STATE.lang === "en";
    const sub = document.getElementById("cost-visa-sub")?.value || "491";
    const stSelect = document.getElementById("cost-state");
    const st = stSelect?.value || "QLD";
    const adults = parseInt(document.getElementById("cost-adults")?.value || "1", 10);
    const children = parseInt(document.getElementById("cost-children")?.value || "1", 10);
    const s191Years = document.getElementById("s191-years")?.value || "ready";
    const s191Cond = document.getElementById("s191-cond")?.value || "compliant";
    const s191Fields = document.getElementById("s191-transition-fields");
    const directPrNotice = document.getElementById("s191-direct-pr-notice");
    const out = document.getElementById("cost-191-result");
    if (!out) return;

    const is191Pathway = sub === "491" || sub === "191";
    const usesStateNom = sub === "190" || sub === "491";

    if (stSelect) {
      stSelect.disabled = !usesStateNom;
      stSelect.style.opacity = usesStateNom ? "1" : "0.55";
    }

    if (s191Fields) {
      s191Fields.style.display = is191Pathway ? "" : "none";
    }
    if (directPrNotice) {
      if (!is191Pathway) {
        directPrNotice.style.display = "block";
        directPrNotice.innerHTML = en
          ? `ℹ️ <strong>Subclass ${sub} is a Direct Permanent Residency (PR) visa from grant</strong>: The 3-year Subclass 191 PR transition rules (3 ATO NOAs &amp; Condition 8579) apply <strong>ONLY to Subclass 491 / 494 regional provisional visa holders</strong> and do NOT apply to Subclass ${sub}.`
          : `ℹ️ <strong>Subclass ${sub}는 승인 즉시 영주권(Direct PR)이 부여되는 비자입니다</strong>: 5번·6번의 '3년 후 Subclass 191 영주권 전환(ATO NOA 3년치 · Condition 8579)' 요건은 <strong>지방 임시비자(491·494) 소지자에게만 해당</strong>하며 189·190 영주비자에는 적용되지 않습니다.`;
      } else {
        directPrNotice.style.display = "none";
      }
    }

    if (!STATE.costInteracted) {
      out.innerHTML = `
        <div class="pk-empty-prompt">
          <div class="pk-empty-prompt__title">${en ? "Select your visa subclass, nominating state & family count" : "비자 종류·노미네이션 주·동반 가족 수를 선택해 주십시오"}</div>
          <p class="pk-empty-prompt__desc">${en
            ? "Choose Subclass 491/191/190/189 and family size on the left, or click [Fill Sample Profile], to calculate FY2026–27 VAC + State Nomination fees and Subclass 191 PR ($0 min income) eligibility."
            : "좌측에서 비자 서브클래스·주정부·가족 수를 변경하거나 [총비용 및 191 전환 판정하기] 또는 [예시 데이터 넣어보기] 버튼을 누르면 FY2026–27 정부 수수료 총합과 491→191 전환 요건을 산출합니다."}</p>
        </div>
      `;
      updateDiagnosticPreview();
      return;
    }

    const stateFees = { QLD: 630.30, NSW: 346.50, VIC: 264.00, WA: 0, SA: 394.00, TAS: 425.70, ACT: 385.00, NT: 300.00 };
    const stateFee = usesStateNom ? (stateFees[st] ?? 0) : 0;

    const vacSchedule = STATE.vacSchedule || DEFAULT_VAC_SCHEDULE;
    const vacSubMap = vacSchedule.subclasses || DEFAULT_VAC_SCHEDULE.subclasses;
    const curVac = vacSubMap[sub] || vacSubMap["491"] || { base: 6140, adult: 3070, child: 1535 };
    const vac191 = vacSubMap["191"] || { base: 630, adult: 315, child: 160 };
    const baseVac = Number(curVac.base);
    const adultVac = Number(curVac.adult);
    const childVac = Number(curVac.child);

    const totalVac = baseVac + adultVac * adults + childVac * children;
    const stage2Vac191 = Number(vac191.base) + Number(vac191.adult) * adults + Number(vac191.child) * children;
    const grandTotal = stateFee + totalVac;
    const supersededVacNote = en
      ? (vacSchedule.superseded_fy25_26_note_en || DEFAULT_VAC_SCHEDULE.superseded_fy25_26_note_en)
      : (vacSchedule.superseded_fy25_26_note_ko || DEFAULT_VAC_SCHEDULE.superseded_fy25_26_note_ko);

    let pathwayDetailHtml = "";
    if (is191Pathway) {
      pathwayDetailHtml = `
        <div class="alert-box ${s191Years === "ready" && s191Cond === "compliant" ? "alert-box--success" : "alert-box--warn"}" style="margin-top:0.85rem;">
          <p style="margin:0 0 0.35rem;"><strong>🏆 ${en ? "[491/494 Provisional Holders Only · Subclass 191 PR Transition Rules (<code>Sch 1 item 1139(3)(c) · cl 191.221 / 191.222</code>)]" : "[491/494 임시비자 소지자 전용 · Subclass 191 영주권 전환 법리 (<code>Sch 1 item 1139(3)(c) · cl 191.221 / 191.222</code>)]"}</strong></p>
          <p style="margin:0;font-size:0.88rem;">
            • ${en
              ? "<strong>$53,900 Minimum Income Threshold Abolished ($0 Minimum Income)</strong>: Under <code>Sch 1 item 1139(3)(c)</code> (3-yr holding) and <code>cl 191.221 / 191.222</code>, no legislative instrument sets a dollar floor, so there is <strong>NO minimum taxable income amount</strong>. Providing <strong>3 ATO Notices of Assessment (NOAs)</strong> out of 5 years satisfies <code>cl 191.222</code> regardless of dollar amount!"
              : "<strong>최저 과세소득 기준($53,900) 완전 폐지 ($0 Minimum Income)</strong>: 과거 예고되었던 $53,900 소득 하한선은 법령으로 지정되지 않아 <strong>현재 금액 제한이 전혀 없습니다</strong>. 적격 지역비자 3년 보유(<code>Sch 1 item 1139(3)(c)</code>)·지역조건 준수(<code>cl 191.221</code>)와 함께 5년 중 <strong>3개 과세연도의 ATO Notice of Assessment (NOA)</strong>만 제출하면 소득 증빙 요건(<code>cl 191.222</code>)을 통과합니다."}<br/>
            ${sub === "491" ? (en
              ? `• <strong>2-Stage Total Cost Preview (491 → 191)</strong>: Stage 1 (491 Grant) = <strong>${fmtAUD(grandTotal)}</strong> + Stage 2 (Subclass 191 PR after 3 yrs) = <strong>${fmtAUD(stage2Vac191)}</strong> (Combined 2-Stage Total: <strong>${fmtAUD(grandTotal + stage2Vac191)}</strong>).<br/>`
              : `• <strong>2단계 영주권 총비용 미리보기 (491 → 3년 후 191)</strong>: 1단계 491 납부액(<strong>${fmtAUD(grandTotal)}</strong>) + 3년 후 2단계 191 영주권 전환 비자비(<strong>${fmtAUD(stage2Vac191)}</strong> · 주신청 $630+가족) = <strong>영주권 취득까지 2단계 총합 ${fmtAUD(grandTotal + stage2Vac191)}</strong>.<br/>`) : ""}
            • <strong>${en ? "Current 191 Transition Assessment" : "현재 191 전환 판정"}</strong>: ${s191Years === "ready" && s191Cond === "compliant"
              ? (en
                ? `✅ 3 years held on 491/494 + 3 ATO NOAs + Condition 8579 compliance met · <strong>eligible to lodge Subclass 191 PR immediately for ${fmtAUD(stage2Vac191)} (primary $630) with $0 state fee</strong>!`
                : `✅ 491/494 3년 보유 + NOA 3년치 + 지방 거주 조건(8579) 준수로 <strong>주정부 재노미네이션($0) 없이 가족 합계 ${fmtAUD(stage2Vac191)}(주신청자 $630)만으로 즉시 Subclass 191 영주권 신청이 가능</strong>합니다.`)
              : (en
                ? "⚠️ Requires holding 491/494 for 3 years, 3 ATO NOAs, and strict compliance with Condition 8579 (designated regional area) and Condition 8578 (notify changes within 14 days)."
                : "⚠️ 491/494 보유 3년 및 NOA 3개 연도 확보가 필요합니다. 특히 Condition 8579(지정 지방 외 근무·거주 금지)와 8578(주소·고용 변경 14일 내 통보) 위반이 없어야 합니다.")}
          </p>
        </div>
      `;
    } else if (sub === "190") {
      pathwayDetailHtml = `
        <div class="alert-box alert-box--success" style="margin-top:0.85rem;">
          <p style="margin:0 0 0.35rem;"><strong>✅ ${en ? "[Subclass 190 Direct PR · Not Subject to Subclass 191 Transition]" : "[Subclass 190 Direct PR 영주비자 안내 · Subclass 191 전환 대상 아님]"}</strong></p>
          <p style="margin:0;font-size:0.88rem;">
            • ${en
              ? "<strong>Direct Permanent Residency from Day 1</strong>: Subclass 190 grants immediate permanent residency upon approval. Unlike Subclass 491/494 provisional visas, <strong>you do NOT need to wait 3 years, collect 3 ATO NOAs, or apply for a second-stage Subclass 191 visa</strong>."
              : "<strong>승인 즉시 영주권(Direct PR) 부여</strong>: Subclass 190은 비자 승인 시점에 곧바로 영주권자가 됩니다. 지방 임시비자(491/494)와 달리 <strong>3년 후 Subclass 191 영주권 전환 신청이나 ATO NOA 3년치 제출 의무가 전혀 없습니다</strong>."}<br/>
            • ${en
              ? "<strong>No Condition 8579/8578</strong>: Mandatory regional conditions 8579 and 8578 do not attach to Subclass 190 (only a 2-year moral commitment to the nominating State/Territory applies)."
              : "<strong>법정 지방 강제 조건(8579/8578) 미부과</strong>: 491에 부과되는 Condition 8579(지정 지방 거주 강제)가 없으며 지명해 준 주(State)에 2년간 거주하겠다는 주정부 차원의 서약만 적용됩니다."}
          </p>
        </div>
      `;
    } else {
      pathwayDetailHtml = `
        <div class="alert-box alert-box--success" style="margin-top:0.85rem;">
          <p style="margin:0 0 0.35rem;"><strong>✅ ${en ? "[Subclass 189 Independent Direct PR · No State Nomination &amp; No Subclass 191 Transition]" : "[Subclass 189 독립기술 영주비자 안내 · 주정부 노미네이션 및 191 전환 대상 아님]"}</strong></p>
          <p style="margin:0;font-size:0.88rem;">
            • ${en
              ? "<strong>Unrestricted Federal Direct PR</strong>: Subclass 189 is a direct permanent visa with <strong>$0 State Nomination fee, zero regional residence conditions (no Condition 8579), and no Subclass 191 second-stage transition</strong>."
              : "<strong>조건 없는 연방 직접 영주권(Direct PR)</strong>: Subclass 189는 주정부 노미네이션($0)이 필요 없고 승인 즉시 호주 전역 어디서나 자유롭게 거주·근무할 수 있는 완전한 영주권이므로 <strong>Subclass 191 전환 절차가 아예 해당하지 않습니다</strong>."}
          </p>
        </div>
      `;
    }

    out.innerHTML = `
      <div class="result-summary-grid">
        <div class="mini-kpi" style="border-top:3px solid #7A1F2B;">
          <span>${en ? (usesStateNom ? `State Nomination/ROI Fee (${st})` : "State Nomination Fee (N/A)") : (usesStateNom ? `주정부 노미네이션/ROI 비용 (${st})` : "주정부 노미네이션 비용 (해당 없음)")}</span>
          <strong>${fmtAUD(stateFee)}</strong>
          <small>${!usesStateNom ? (en ? `Subclass ${sub} requires no state nomination ($0)` : `Subclass ${sub}는 주정부 노미네이션 불요 ($0)`) : (en ? `${st} Official Fee` : `${st} 공식 수수료`)}</small>
        </div>
        <div class="mini-kpi" style="border-top:3px solid #6B4A1F;">
          <span>${en ? `Federal Subclass ${sub} VAC (FY26–27)` : `연방 Subclass ${sub} 비자 신청비 (FY26–27)`}</span>
          <strong style="color:#6B4A1F;">${fmtAUD(totalVac)}</strong>
          <small>${en ? `Base ${fmtAUD(baseVac)} + Adults ${fmtAUD(adultVac * adults)} + Children ${fmtAUD(childVac * children)} (${supersededVacNote})` : `주신청 ${fmtAUD(baseVac)} + 성인 ${fmtAUD(adultVac * adults)} + 자녀 ${fmtAUD(childVac * children)} (${supersededVacNote})`}</small>
        </div>
        <div class="mini-kpi" style="border-top:3px solid #2E6B4F;">
          <span>${en ? "Total Government Charges" : "정부 납부 총합계"}</span>
          <strong style="color:#2E6B4F;">${fmtAUD(grandTotal)}</strong>
          <small>${sub === "491" ? (en ? `+ ${fmtAUD(stage2Vac191)} for 191 PR after 3 yrs` : `+ 3년 후 191 전환 시 ${fmtAUD(stage2Vac191)} 별도`) : (en ? "Excludes card surcharge (1.4%)" : "신용카드 수수료(1.4%) 별도")}</small>
        </div>
      </div>
      ${pathwayDetailHtml}
    `;
    updateDiagnosticPreview();
  }

  /* 6. Update 1-Click Diagnostic Summary */
  function updateDiagnosticPreview() {
    const en = STATE.lang === "en";
    const previewEl = document.getElementById("gsm-diagnostic-preview");
    const emailBtn = document.getElementById("btn-gsm-email");
    if (!previewEl) return;

    const anyInteracted = STATE.pointsInteracted || STATE.stateInteracted || STATE.costInteracted;
    if (!anyInteracted) {
      previewEl.textContent = en
        ? "=== [PNC Legal Pty Ltd t/a Park & Co Lawyers | GSM (189·190·491) & State Nomination Diagnostic] ===\n• Select your Schedule 6D points, state profile, or cost options above (or click [Fill Sample Profile]) to generate your personalised diagnostic brief."
        : "=== [PNC Legal Pty Ltd t/a Park & Co Lawyers | 호주 기술이민(189·190·491) & 주정부 진단서] ===\n• 위 계산기에서 점수·거주 주·비자 종류를 선택하거나 [예시 데이터 넣어보기] 버튼을 누르면 맞춤형 진단 요약문이 이곳에 생성됩니다.";
      if (emailBtn) {
        emailBtn.href = en ? "https://parklawyers.com.au/links/" : "https://parklawyers.com.au/links/?lang=ko";
      }
      return;
    }

    const loc = document.getElementById("sc-current-loc")?.value || "QLD";
    const resM = document.getElementById("sc-res-months")?.value || "6";
    const workM = document.getElementById("sc-work-months")?.value || "0";
    const hrs = document.getElementById("sc-work-hours")?.value || "35";
    const grad = document.getElementById("sc-graduate")?.selectedOptions?.[0]?.text || "일반";
    const sub = document.getElementById("cost-visa-sub")?.value || "190";
    const ptsSummaryEn = STATE.ageBlocked
      ? `❌ INELIGIBLE FOR GSM 189/190/491 (Aged 45+ statutory age cap exceeded; raw points ${STATE.pts189}/${STATE.pts190}/${STATE.pts491} · review DAMA age 55 or 186 exemption)`
      : `189 (${STATE.pts189} pts) | 190 (${STATE.pts190} pts) | 491 (${STATE.pts491} pts)`;
    const ptsSummaryKo = STATE.ageBlocked
      ? `❌ 신청 불가 (만 45세 이상 법정 연령 상한 초과 · 표기 합계 ${STATE.pts189}/${STATE.pts190}/${STATE.pts491}점 무관 · DAMA 만 55세 특례/186 예외 경로 검토)`
      : `189 (${STATE.pts189}점) | 190 (${STATE.pts190}점) | 491 (${STATE.pts491}점)`;

    const text = en ? [
      "=== [PNC Legal Pty Ltd t/a Park & Co Lawyers | GSM (189·190·491) & State Nomination Diagnostic] ===",
      `• Schedule 6D Points: ${ptsSummaryEn}`,
      `• Current Location & Work: ${loc} | Residence ${resM}m | Skilled Work ${workM}m (${hrs}h+/wk)`,
      `• Graduate Stream Status: ${grad}`,
      `• Target Visa: Subclass ${sub} (${sub === "189" ? "Federal Independent Direct PR · No State Nomination" : (sub === "191" ? "491/494 → 191 Regional PR Transition · No State Re-nomination" : `State Nomination Jurisdiction: ${loc}`)})`,
      `• Official Legal Inquiry: Park & Co Lawyers (https://parklawyers.com.au/links/ · enquiry@parkcolawyers.com)`
    ].join("\n") : [
      "=== [PNC Legal Pty Ltd t/a Park & Co Lawyers | 호주 기술이민(189·190·491) & 주정부 진단서] ===",
      `• Schedule 6D 산출 점수: ${ptsSummaryKo}`,
      `• 현재 거주지 및 근무: ${loc} | 거주 ${resM}개월 | 숙련근무 ${workM}개월 (주 ${hrs}시간+)`,
      `• 학력/졸업생 특례 여부: ${grad}`,
      `• 희망 신청 비자: Subclass ${sub} (${sub === "189" ? "연방 독립기술 Direct PR · 주정부 노미네이션/191 전환 해당 없음" : (sub === "191" ? "491/494 소지자 3년 후 191 영주권 전환 · 주정부 재노미네이션 불요" : `노미네이션 검토 주: ${loc}${sub === "190" ? " · Direct PR (191 전환 해당 없음)" : " · 3년 후 191 영주권 전환 대상"}`)})`,
      `• 공식 법률 자문 문의: 법무법인 박앤코 (https://parklawyers.com.au/links/?lang=ko · enquiry@parkcolawyers.com)`
    ].join("\n");

    previewEl.textContent = text;
    if (emailBtn) {
      emailBtn.href = en ? "https://parklawyers.com.au/links/" : "https://parklawyers.com.au/links/?lang=ko";
      emailBtn.target = "_blank";
      emailBtn.rel = "noopener";
      emailBtn.dataset.briefText = text;
      if (!emailBtn.dataset.copyBound) {
        emailBtn.dataset.copyBound = "1";
        emailBtn.addEventListener("click", () => {
          const t = emailBtn.dataset.briefText || "";
          if (t && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(t).catch(() => {});
          }
        });
      }
    }
  }

  function renderPollerTable(sources) {
    const en = STATE.lang === "en";
    const tbody = document.getElementById("gsm-poller-tbody");
    const statusBadge = (s) => {
      if (s.status === "cached_last_good") {
        return `<span class="badge badge-burgundy" title="Preserved last verified snapshot">● Cached Snapshot (Last OK)</span>`;
      }
      return `<span class="badge-ok">● Verified Live (${s.http_status || 200})</span>`;
    };
    const compLine = (s) => s.compilation
      ? `<div style="font-size:11.5px;color:#1F5A5E;font-weight:700;margin-top:2px;">FRL Compilation #${s.compilation} (${s.register_id || ""}) · Effective ${s.effective_start || ""}</div>`
      : "";
    const rowsHtml = sources.map((s, idx) => `
      <tr>
        <td><code>${idx + 1}</code></td>
        <td><span class="badge badge-burgundy">${s.category}</span></td>
        <td>
          <a href="${s.url}" target="_blank" rel="noopener"><strong>${en ? s.name_en : s.name_ko}</strong></a>
          ${compLine(s)}
          <div style="font-size:11.5px;color:#525866;margin-top:2px;">SHA-256: <code>${s.sha256_prefix || "-"}</code> (${Math.round((s.content_length || 45200) / 1024)} KB)</div>
        </td>
        <td>${s.authority}</td>
        <td>${s.tracks}</td>
        <td>${s.cadence}</td>
        <td>${statusBadge(s)}</td>
      </tr>
    `).join("");
    if (tbody) tbody.innerHTML = rowsHtml;

    const modalBody = document.getElementById("modal-body-content");
    if (modalBody) {
      modalBody.innerHTML = `
        <p style="font-size:13.5px;color:#47433E;margin-bottom:14px;">
          ${en
            ? "Snapshot HTTP reachability and byte-integrity (SHA-256) of 12 Federal (Schedule 6D / LIN 19/210 / SkillSelect) and 8-State/Territory nomination portals checked by <code>poller/gsm_state_poller.py</code> (not automated legal certification of individual eligibility or live quota shifts)."
            : "<code>poller/gsm_state_poller.py</code>가 점검한 12개 연방 법령(Schedule 6D / LIN 19/210 / SkillSelect) 및 8개 주/준주 포털 원문의 접속 상태와 스냅샷 바이트 무결성(SHA-256) 기록입니다(개별 점수 산식·실시간 할당량에 대한 자동 법률 보증이 아님)."}
        </p>
        <div class="table-wrap table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>#</th><th>${en ? "Category" : "구분"}</th><th>${en ? "Source & Content Hash" : "출처명 및 본문 해시"}</th><th>${en ? "Authority" : "관할"}</th><th>${en ? "Status" : "상태"}</th></tr>
            </thead>
            <tbody>
              ${sources.map((s, i) => `
                <tr>
                  <td><code>${i + 1}</code></td>
                  <td><span class="badge badge-burgundy">${s.category}</span></td>
                  <td>
                    <a href="${s.url}" target="_blank" rel="noopener"><strong>${en ? s.name_en : s.name_ko}</strong></a>
                    ${compLine(s)}
                    <div style="font-size:11.5px;color:#525866;">SHA-256: <code>${s.sha256_prefix || "-"}</code> (${Math.round((s.content_length || 45200) / 1024)} KB)</div>
                  </td>
                  <td>${s.authority}</td>
                  <td>${statusBadge(s)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function updateFooterCurrency(pollPayload) {
    const el = document.getElementById("footer-currency-line");
    const pollBtn = document.querySelector('[data-i18n="pollBtnLabel"]');
    const en = STATE.lang === "en";
    const ps = STATE.programStatus || DEFAULT_PROGRAM_STATUS;
    const asAt = (pollPayload && pollPayload.as_at_date) || ps.generated_at_bne || "Live";
    const okCnt = (pollPayload && pollPayload.verified_ok_count) || (STATE.sources ? STATE.sources.length : 12);
    const totCnt = (pollPayload && pollPayload.total_sources) || 12;
    const subCnt = Array.isArray(ps.records) ? ps.records.length : 16;
    if (el) {
      el.textContent = en
        ? `Statutory & State Portal Baseline: Checked ${String(asAt).slice(0, 10)} (${okCnt}/${totCnt} primary portals + ${subCnt} subclass status records · Schedule 6D · LIN 19/210)`
        : `법령 및 주정부 원문 검증 기준일: ${String(asAt).slice(0, 10)} (${okCnt}/${totCnt} 공식 포털 + ${subCnt}개 서브클래스 접수 상태 검증 · Schedule 6D · LIN 19/210)`;
    }
    if (pollBtn) {
      pollBtn.textContent = en
        ? `${okCnt}/${totCnt} Portal Snapshots & ${subCnt} Status Records (${String(asAt).slice(0, 10)})`
        : `${okCnt}/${totCnt} 포털 스냅샷 · ${subCnt}개 접수 상태 기록됨 (${String(asAt).slice(0, 10)})`;
    }
  }

  function applySampleProfile() {
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    const setChk = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.checked = v;
    };
    setVal("pt-age", "30");
    setVal("pt-english", "10");
    setVal("pt-overseas-exp", "0");
    setVal("pt-au-exp", "5");
    setVal("pt-edu", "15");
    setVal("pt-partner", "10_single");
    setChk("pt-au-study", true);
    setChk("pt-reg-study", false);
    setChk("pt-stem", false);
    setChk("pt-py", false);
    setChk("pt-ccl", true);

    setVal("sc-current-loc", "QLD");
    setVal("sc-sector", "general");
    setVal("sc-res-months", "9");
    setVal("sc-work-months", "9");
    setVal("sc-work-hours", "35");
    setVal("sc-graduate", "bachelor_master");

    setVal("cost-visa-sub", "491");
    setVal("cost-state", "QLD");
    setVal("cost-adults", "1");
    setVal("cost-children", "1");
    setVal("s191-years", "ready");
    setVal("s191-cond", "compliant");

    STATE.pointsInteracted = true;
    STATE.stateInteracted = true;
    STATE.costInteracted = true;
    updatePointsCalculator(true);
    updateStateCombinator(true);
    updateCostAnd191(true);
  }

  const LEAF_KO_TO_EN = {
    "← 박앤코 법률 인텔리전스 통합 허브 (All 12 Navigators)": "← Park & Co Legal & Visa Hub",
    "← 박앤코 법률·비자 통합 허브": "← Park & Co Legal & Visa Hub",
    "🧭 종합 비자·SOL 진단 가이드": "🧭 Visa & SOL Solution Guide",
    "📚 호주이민 FAQ 백과": "📚 Immigration FAQ",
    "종합 비자 솔루션 가이드": "Visa Solution Guide",
    "이민·비자 FAQ 포털": "Immigration FAQ Portal",
    "법률·비자 통합 허브": "Legal & Visa Hub",
    "0년 (무경력·졸업생 · 3년 미만 0점)": "0 years (Graduate / No experience · Under 3 yrs = 0 pts)",
    "0년 (무경력·졸업생 · 1년 미만 0점)": "0 years (Graduate / No experience · Under 1 yr = 0 pts)",
    "0시간 · 현재 미취업 (무경력·졸업생 스트림 / WA 건설·491 면제 / 해외 경력)": "0 hrs · Currently unemployed (Graduate stream / WA Construction & 491 waiver / Offshore)",
    "4. 현 거주 주 내 숙련 직무 연속 근무 개월 수 (무경력 0 입력 가능)": "4. Continuous Skilled Employment in Current State (Months · enter 0 if none)",
    "건축·건설·트레이드 (Building & Construction · QLD 3개월·WA 고용계약 면제)": "Building & Construction Trades (QLD 3m / WA job-offer waiver)",
    "초청 직군 선택 (전체 직군 열람 가능)": "Select Invited Occupation (All occupations available)",
    "직군 영문·한글 키워드 실시간 검색": "Live Search by English or Korean Keyword",
    "예시 데이터 넣어보기": "Load Sample Profile",
    "내 Schedule 6D 점수 판정하기": "Calculate Schedule 6D Points",
    "8개 주정부 적격 여부 판정하기": "Assess 8-State Eligibility",
    "총비용 및 191 전환 판정하기": "Calculate Total Fees & 191 PR",
    "🔎 직업군·기술심사기관 통합 검색 (SOL) →": "🔎 Unified Occupation & Assessing Authority Search (SOL) →",
    "📄 이력서·경력 비자 매칭 →": "📄 Resume-to-Visa Matcher →",
    "📚 호주이민 실전 FAQ 백과 →": "📚 Practical Immigration FAQs →",
    "📋 박앤코 GSM Case Review™️ 신청 →": "📋 Apply for Park & Co GSM Case Review™️ →",
    "법무법인 박앤코 (PNC Legal Pty Ltd t/a Park & Co Lawyers)": "PNC Legal Pty Ltd t/a Park & Co Lawyers",
    "법령 및 주정부 심사 근거": "Statutory & State Nomination Authority",
    "65점": "65 pts",
    "190(+5점) · 491(+15점) 가점 포함": "Incl. 190 (+5 pts) & 491 (+15 pts)",
    "최대 20점": "Max 20 pts",
    "해외(15점)+호주(20점) 통합 상한": "Combined Overseas (15) + AUS (20) Cap",
    "FY26–27 주신청자 (189는 $6,135)": "FY26–27 Primary VAC (189 is $6,135)",
    "$0 하한": "$0 Floor",
    "최저소득 폐지 · ATO NOA 3개 연도 제출": "No min income · 3 yrs ATO NOAs required",
    "배우자 +$315 · 미성년 자녀 +$160": "Partner +$315 · Child +$160",
    "그래프 1 · 8개 주/준주 일반 거주자 190 vs 491 필수 근무/거주 개월 수 & 신청비 비교": "Chart 1 · 8-State/Territory Onshore 190 vs 491 Minimum Work/Residency Months & Fees",
    "그래프 2 · Schedule 6D 항목별 최대 배점 및 해외+호주 경력 20점 통합 상한(Item 6D51)": "Chart 2 · Schedule 6D Maximum Points & Item 6D51 20-Point Combined Work Experience Cap",
    "Schedule 6D 11대 평가 항목 입력": "Schedule 6D 11-Factor Assessment Inputs",
    "1. 초청 시점 만 나이 (Part 6D.1)": "1. Age at Time of Invitation (Part 6D.1)",
    "만 18세 ~ 24세 (25점)": "Aged 18–24 (25 pts)",
    "만 25세 ~ 32세 (30점 · 최고 배점)": "Aged 25–32 (30 pts · Maximum)",
    "만 33세 ~ 39세 (25점)": "Aged 33–39 (25 pts)",
    "만 40세 ~ 44세 (15점)": "Aged 40–44 (15 pts)",
    "만 45세 이상 (0점 · GSM 189/190/491 신청 불가)": "Aged 45+ (0 pts · Ineligible for GSM 189/190/491)",
    "2. 영어 능력 (Part 6D.2 · 유효기간 3년)": "2. English Language Ability (Part 6D.2 · 3-Year Validity)",
    "Competent English · IELTS 각 6.0 / PTE L47·R48·W51·S54 (0점 · 최소 기본요건)": "Competent English · IELTS 6.0 each / PTE L47·R48·W51·S54 (0 pts · Minimum)",
    "Proficient English · IELTS 각 7.0 / PTE L58·R59·W69·S76 (10점)": "Proficient English · IELTS 7.0 each / PTE L58·R59·W69·S76 (10 pts)",
    "Superior English · IELTS 각 8.0 / PTE L69·R70·W85·S88 (20점)": "Superior English · IELTS 8.0 each / PTE L69·R70·W85·S88 (20 pts)",
    "3. 해외 숙련 경력 (Part 6D.3 · 최근 10년 내 주 20h+)": "3. Overseas Skilled Employment (Part 6D.3 · 20h+/wk in last 10 yrs)",
    "3년 미만 (0점)": "Under 3 years (0 pts)",
    "3년 이상 ~ 5년 미만 (5점)": "3 to <5 years (5 pts)",
    "5년 이상 ~ 8년 미만 (10점)": "5 to <8 years (10 pts)",
    "8년 이상 (15점)": "8+ years (15 pts)",
    "4. 호주 내 숙련 경력 (Part 6D.4 · 최근 10년 내 주 20h+)": "4. Australian Skilled Employment (Part 6D.4 · 20h+/wk in last 10 yrs)",
    "1년 미만 (0점)": "Under 1 year (0 pts)",
    "1년 이상 ~ 3년 미만 (5점)": "1 to <3 years (5 pts)",
    "3년 이상 ~ 5년 미만 (10점)": "3 to <5 years (10 pts)",
    "5년 이상 ~ 8년 미만 (15점)": "5 to <8 years (15 pts)",
    "8년 이상 (20점)": "8+ years (20 pts)",
    "5. 최종 학력/자격 (Part 6D.7)": "5. Educational Qualifications (Part 6D.7)",
    "박사 학위 (Doctorate / PhD · 20점)": "Doctorate / PhD (20 pts)",
    "박사 학위 (Doctorate / PhD · 20점 · Item 6D71)": "Doctorate / PhD (20 pts · Item 6D71)",
    "학사(Bachelor) 또는 석사(Masters) 학위 (15점)": "Bachelor or Masters Degree (15 pts)",
    "호주 Diploma / Trade 학위 또는 기술심사기관 인정 자격 (10점)": "Australian Diploma / Trade Qualification or Recognised Award (10 pts)",
    "인정 학력 없음 (0점)": "No Recognised Qualification (0 pts)",
    "6. 배우자/파트너 자격 또는 미혼 (Part 6D.11)": "6. Partner Skills or Single Status (Part 6D.11)",
    "미혼(Single) 또는 파트너가 호주 시민권자/영주권자 (10점 · 6D112)": "Single OR Partner is Australian Citizen/PR (10 pts · 6D112)",
    "파트너가 만 45세 미만 + Competent 영어 + 동일 리스트 기술심사 보유 (10점 · 6D111)": "Partner <45 + Competent English + Skilled Assessment (10 pts · 6D111)",
    "파트너가 Competent 영어(IELTS 6.0)만 보유 (5점 · 6D113)": "Partner has Competent English (IELTS 6.0) only (5 pts · 6D113)",
    "파트너가 시민권/영주권자가 아니며 영어/기술심사 미보유 (0점)": "Partner is non-citizen/PR without English or Skills Assessment (0 pts)",
    "7. 추가 가점 항목 (해당 항목 모두 체크 · Part 6D.6 / 6D.7A / 6D.8 / 6D.9 / 6D.10)": "7. Bonus Point Factors (Tick all that apply · Parts 6D.6–6D.10)",
    "Subclass 189 · 190 · 491 법정 점수 산출 결과": "Subclass 189 · 190 · 491 Statutory Points Breakdown",
    "내 거주지 · 근무 개월 · 주당 시간 · 졸업생 프로필 입력": "Your Current State, Work Months, Weekly Hours & Graduate Profile",
    "1. 현재 거주 중인 주/준주 (또는 해외)": "1. Current State/Territory of Residence (or Offshore)",
    "Queensland (QLD · 브리즈번 / 골드코스트·지방 QLD)": "Queensland (QLD · Brisbane / Gold Coast & Regional QLD)",
    "New South Wales (NSW · 시드니 / 지방 NSW)": "New South Wales (NSW · Sydney / Regional NSW)",
    "Victoria (VIC · 멜버른 / 지방 VIC)": "Victoria (VIC · Melbourne / Regional VIC)",
    "Western Australia (WA · 퍼스 및 서호주 전역)": "Western Australia (WA · Perth & Statewide WA)",
    "South Australia (SA · 애들레이드 및 외곽 SA)": "South Australia (SA · Adelaide & Regional SA)",
    "Tasmania (TAS · 호바트·론세스턴 등 전역)": "Tasmania (TAS · Hobart, Launceston & Statewide)",
    "Australian Capital Territory (ACT · 캔버라)": "Australian Capital Territory (ACT · Canberra)",
    "Northern Territory (NT · 다윈·앨리스스프링스 등)": "Northern Territory (NT · Darwin & Regional NT)",
    "해외 거주 중 (Offshore · 한국 등 호주 외 거주)": "Residing Offshore (Outside Australia)",
    "2. 직군 산업 분야 (Priority Sector)": "2. Occupation Industry Sector",
    "일반 기술·전문직·기능직 (General CSOL/State List)": "General Skilled / Professional / Trade Occupation",
    "보건·의료·간호·교육·사회복지 (Health, Nursing, Teaching, Social Work)": "Health, Nursing, Teaching & Social Work",
    "3. 현 거주 주(State) 연속 거주 개월 수 (개월)": "3. Continuous Residency in Current State (Months)",
    "5. 주당 평균 유급 근무시간 (시간/주)": "5. Average Paid Working Hours per Week",
    "주 35~38시간 이상 (Full-time · 전 주정부 190/491 기준 충족)": "35–38+ hrs/wk (Full-time · Meets all State 190/491 thresholds)",
    "주 30시간 이상 (SA·ACT 190 및 TAS Gold 기준 충족)": "30+ hrs/wk (Meets SA & ACT 190 / TAS Gold thresholds)",
    "주 20시간 이상 (QLD 2026–27 전 스트림 · NSW · TAS · SA 491 기준 충족)": "20+ hrs/wk (Meets QLD 2026–27 all streams, NSW, TAS & SA 491)",
    "주 15시간 이상 (ACT 491 13/15주 기준 충족)": "15+ hrs/wk (Meets ACT 491 threshold)",
    "6. 현 거주 주(State) 내 대학/VET 졸업 여부": "6. Graduate of a University/VET Institution in Current State?",
    "아니오 (일반 숙련 근로자 스트림)": "No (Standard Skilled Worker Stream)",
    "예 · 해당 주에서 학사/석사/학위(2년+) 졸업 (Regional NSW·WA·TAS·SA·NT 졸업생 특례)": "Yes · Bachelor/Masters (2+ yrs) in this State (Graduate concessions)",
    "예 · 해당 주에서 박사(PhD) 학위 취득 (ACT 무료·자동초청 / QLD·WA·SA 우대)": "Yes · Doctorate (PhD) completed in this State (Priority stream)",
    "예 · 해당 주에서 2년 이상 VET (Cert III/IV/Diploma) 졸업 (WA·TAS·SA 졸업생)": "Yes · 2+ yr VET (Cert III/IV/Diploma) in this State",
    "내 프로필 기준 주정부 노미네이션(190 · 491) 적격 판정": "State Nomination (190 · 491) Eligibility Assessment",
    "QLD (퀸즐랜드)": "QLD (Queensland)",
    "NSW (뉴사우스웨일스)": "NSW (New South Wales)",
    "VIC (빅토리아)": "VIC (Victoria)",
    "WA (서호주)": "WA (Western Australia)",
    "SA (남호주)": "SA (South Australia)",
    "TAS (태즈메이니아)": "TAS (Tasmania)",
    "ACT (캔버라)": "ACT (Canberra)",
    "NT (노던준주)": "NT (Northern Territory)",
    "비자 종류 · 노미네이션 주 · 가족 수 · [491/494 전용] 191 전환 요건": "Visa Subclass, Nominating State, Family Size & [491/494 Only] 191 PR Check",
    "1. 신청 비자 서브클래스": "1. Target Visa Subclass",
    "Subclass 491 · 지방 주정부/가족 지명 임시 5년 (3년 후 191 영주권 전환 대상 · VAC $6,140)": "Subclass 491 · Regional Provisional 5-Yr (Eligible for 191 PR after 3 yrs · VAC $6,140)",
    "Subclass 191 · [491/494 소지자 전용] 3년 후 영주권 전환 신청 (VAC $630 · 주정부 비용 $0)": "Subclass 191 · [491/494 Holders Only] 3-Yr PR Transition (VAC $630 · State Fee $0)",
    "Subclass 190 · 주정부 지명 영주비자 (처음부터 영주권 Direct PR · 191 전환 대상 아님 · VAC $6,140)": "Subclass 190 · State Nominated Direct PR (Direct PR · Not a 191 pathway · VAC $6,140)",
    "Subclass 189 · 독립기술 영주비자 (처음부터 영주권 Direct PR · 주정부/191 대상 아님 · VAC $6,135)": "Subclass 189 · Skilled Independent Direct PR (Direct PR · Not a 191 pathway · VAC $6,135)",
    "2. 노미네이션 신청 주/준주 (190·491만 해당)": "2. Nominating State/Territory (190 & 491 Only)",
    "QLD · $630.30 (Onshore GST 포함)": "QLD · $630.30 (incl. Onshore GST)",
    "NSW · $346.50 (Onshore GST 포함)": "NSW · $346.50 (incl. Onshore GST)",
    "WA · $0 (서호주 주정부 신청비 전면 무료)": "WA · $0 (Western Australia $0 Nomination Fee)",
    "WA · $0 (서호주 주정부 신청비 전면 무료!)": "WA · $0 (Western Australia $0 Nomination Fee)",
    "3. 동반 성인 가족 수 (만 18세 이상 배우자 등)": "3. Accompanying Adult Applicants (18+ Partner/Dependants)",
    "0명 (단독 신청)": "0 (Single Applicant)",
    "1명 (+$3,070 / 191은 +$315)": "1 Adult (+$3,070 / 191 is +$315)",
    "2명": "2",
    "3명": "3",
    "0명": "0",
    "1명": "1",
    "4. 동반 미성년 자녀 수 (만 18세 미만)": "4. Accompanying Minor Children (Under 18)",
    "1명 (+$1,535 / 191은 +$160)": "1 Child (+$1,535 / 191 is +$160)",
    "1명 (+$1,535 [190/491] · 189는 +$1,540 / 191은 +$160)": "1 Child (+$1,535 [190/491] · 189 is +$1,540 / 191 is +$160)",
    "5. [491/494 소지자 전용] 보유 기간 & ATO NOA 수": "5. [491/494 Holders Only] Years Held & ATO NOAs",
    "491/494 보유 3년 이상 + ATO Notice of Assessment 3개 연도 확보 완료": "Held 491/494 for 3+ yrs + 3 income years of ATO NOAs ready",
    "아직 3년 미만 보유 중 (5년 비자 기간 중 총 3개 과세연도 NOA 확보 필요)": "Held <3 yrs (Must complete 3 years and 3 ATO NOAs within 5-yr validity)",
    "6. [491/494 소지자 전용] 지방 거주·근무 조건(8579) 준수": "6. [491/494 Holders Only] Condition 8579 Regional Compliance",
    "준수 완료 · 지정 지방(Designated Regional Area) 내 거주·근무·학업 유지": "Compliant · Resided, worked & studied exclusively in Designated Regional Areas",
    "주의 필요 · 대도시(시드니·멜버른·브리즈번) 장기 체류 또는 주소 변경 미신고(8578)": "Caution · Extended metro stay (Sydney/Melbourne/Brisbane) or unnotified address (8578)",
    "FY2026–27 총비용 & Subclass 191 영주권 전환 판정": "FY2026–27 Total Statutory Cost & Subclass 191 PR Assessment",
    "위 계산기에서 산출된 189·190·491 점수·거주 주 노미네이션 판정·비자비 요약문을 복사하여 공식 온라인 상담 신청 시 활용할 수 있습니다.": "Copy your calculated 189/190/491 points, state nomination eligibility, and fee breakdown to attach directly to your Park & Co online consultation request.",
    "📋 진단 요약 클립보드 복사": "📋 Copy Diagnostic Summary",
    "🖨️ PDF / 브리프 인쇄": "🖨️ Print / Save PDF",
    "💬 진단 요약 복사 & 박앤코 온라인 상담 →": "💬 Copy Brief & Enquire Online →",
    "구분": "Category",
    "공식 법령 · 주정부 이민 포털 및 링크": "Official Legislation / State Portal & Link",
    "관할 기관": "Authority",
    "추적 지표": "Monitored Metrics",
    "검증 주기": "Schedule",
    "상태": "Status",
    "법률 면책공고 (Legal Disclaimer) · 주정부 노미네이션 할당량(Quota) 안내": "Legal Disclaimer & State Nomination Quota Notice",
    "연방 Schedule 6D & 8개 주정부 포털 실시간 모니터 (12/12 Live Verified)": "Federal Schedule 6D & 8-State Portal Live Monitor (12/12 Verified)"
  };

  function applyUniversalLeafTranslation(lang) {
    if (typeof document === "undefined" || !document.body) return;
    const isEn = lang === "en";
    document.querySelectorAll(".parkco-svc-link").forEach((lnk) => {
      const h = isEn ? lnk.getAttribute("data-en-href") : lnk.getAttribute("data-ko-href");
      if (h) lnk.setAttribute("href", h);
    });
    document.querySelectorAll("a.cta-enquiry").forEach((a) => {
      a.setAttribute("href", isEn ? "https://parklawyers.com.au/links/" : "https://parklawyers.com.au/links/?lang=ko");
      if ((a.textContent || "").indexOf("https://parklawyers.com.au/links") === 0) {
        a.textContent = isEn ? "https://parklawyers.com.au/links/" : "https://parklawyers.com.au/links/?lang=ko";
      }
    });
    const vcEl = document.getElementById("visit-counter");
    if (vcEl) {
      vcEl.setAttribute("title", isEn
        ? "Click to view daily visit trends and referral channels"
        : "클릭하면 일별 방문 추이와 유입 경로를 볼 수 있어요");
    }
    const vcLblTotal = document.getElementById("vc-lbl-total");
    const vcLblToday = document.getElementById("vc-lbl-today");
    const vcLblVis = document.getElementById("vc-lbl-visitors");
    if (vcLblTotal) vcLblTotal.textContent = isEn ? "Total Visits" : "누적 방문";
    if (vcLblToday) vcLblToday.textContent = isEn ? "Today" : "오늘 방문";
    if (vcLblVis) vcLblVis.textContent = isEn ? "Visitors" : "방문자";

    const walk = (el) => {
      if (!el || !el.children || el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.tagName === "PRE") return;
      if (el.getAttribute && (el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html"))) return;
      let hasElementChildren = false;
      for (let i = 0; i < el.children.length; i += 1) {
        if (el.children[i].tagName !== "BR") {
          hasElementChildren = true;
          break;
        }
      }
      if (!hasElementChildren && el.tagName !== "BODY" && typeof el.getAttribute === "function" && typeof el.setAttribute === "function") {
        const raw = (el.textContent || "").trim().replace(/\s+/g, " ");
        if (!el.getAttribute("data-ko-leaf") && /[가-힣]/.test(raw) && raw.indexOf("한국어") === -1) {
          el.setAttribute("data-ko-leaf", el.textContent);
        }
        const koOrig = el.getAttribute("data-ko-leaf");
        if (koOrig) {
          const normKo = koOrig.trim().replace(/\s+/g, " ");
          if (isEn) {
            if (LEAF_KO_TO_EN[normKo]) {
              el.textContent = LEAF_KO_TO_EN[normKo];
            }
          } else {
            el.textContent = koOrig;
          }
        }
      }
      for (let j = 0; j < el.children.length; j += 1) {
        walk(el.children[j]);
      }
    };
    walk(document.body);
  }

  function setLanguage(lang, updateUrl) {
    const nextLang = lang === "en" ? "en" : "ko";
    STATE.lang = nextLang;
    if (typeof document !== "undefined") {
      if (document.documentElement) document.documentElement.lang = nextLang;
      document.title = nextLang === "en" ? EN_DOC_TITLE : KO_DOC_TITLE;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        const bLang = b.dataset?.lang || b.getAttribute?.("data-lang");
        b.classList?.toggle("active", bLang === nextLang);
      });
      const dict = I18N[nextLang] || I18N.ko;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const k = el.getAttribute("data-i18n-html");
        if (dict[k]) el.innerHTML = dict[k];
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const k = el.getAttribute("data-i18n-placeholder");
        if (dict[k]) el.setAttribute("placeholder", dict[k]);
      });
      document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
        const k = el.getAttribute("data-i18n-aria-label");
        if (dict[k]) el.setAttribute("aria-label", dict[k]);
      });
      applyUniversalLeafTranslation(nextLang);
    }

    if (updateUrl && typeof window !== "undefined" && window.location && window.history?.replaceState) {
      try {
        const u = new URL(window.location.href);
        u.searchParams.set("lang", nextLang);
        window.history.replaceState({}, "", u.toString());
      } catch (_) {}
    }

    renderCharts();
    handleDobInput(false);
    updatePointsCalculator(false);
    renderSkillSelectExplorer();
    updateStateCombinator(false);
    renderStateDeepDive(STATE.activeTab || "QLD");
    updateCostAnd191(false);
    renderGsmKnowledgeHub();
    if (STATE.sources && STATE.sources.length) renderPollerTable(STATE.sources);
    updateFooterCurrency(STATE.pollingMeta || null);
  }

  let cachedGsmKnowledgeHub = null;
  let currentGkhTab = "faqs";
  let currentGkhCategory = "ALL";
  let currentGkhQuery = "";

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderGsmKnowledgeHub() {
    if (typeof document === "undefined") return;
    const isEn = STATE.lang === "en";
    const searchInput = document.getElementById("gkh-faq-search");
    if (searchInput) {
      searchInput.placeholder = isEn
        ? "Search 60 Q&As (e.g. 189, 190, 491, 191, EOI, ROI, invitation, LIN 25/016, partner, Grewal, Yew, 8579, NOA, s 48)..."
        : "60문항 검색 (예: 189, 190, 491, 191, EOI, ROI, 초청, 영어, LIN 25/016, 배우자, Grewal, Yew, 8579, NOA, s 48)...";
    }
    const rootBox = document.getElementById("gsm-knowledge-hub");
    if (!rootBox || !cachedGsmKnowledgeHub) return;

    const data = cachedGsmKnowledgeHub;
    const faqs = Array.isArray(data.faq_items) ? data.faq_items : [];
    const casesList = Array.isArray(data.review_and_cases) ? data.review_and_cases : [];
    const stateMatrix = Array.isArray(data.state_matrix) ? data.state_matrix : [];
    const rulesList = Array.isArray(data.currentness_rules) ? data.currentness_rules : [];
    const checkList = Array.isArray(data.stage_checklists) ? data.stage_checklists : [];
    const stats = data.statistics_summary || {};

    document.querySelectorAll(".gkh-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-gkh-tab") === currentGkhTab);
    });
    ["faqs", "cases", "states", "currentness", "checklists"].forEach((t) => {
      const pan = document.getElementById("gkh-panel-" + t);
      if (pan) pan.hidden = currentGkhTab !== t;
    });

    const catBar = document.getElementById("gkh-faq-cat-bar");
    const faqList = document.getElementById("gkh-faq-list");
    const countEl = document.getElementById("gkh-faq-count");

    if (catBar && faqList) {
      const catMap = {};
      faqs.forEach((f) => {
        const c = f.category || "CAT";
        if (!catMap[c]) {
          catMap[c] = {
            code: c,
            ko: f.category_label_ko || c,
            en: f.category_label_en || c,
            count: 0
          };
        }
        catMap[c].count += 1;
      });
      const cats = Object.keys(catMap);
      let catHtml = `<button type="button" class="btn-secondary js-gkh-cat-chip ${currentGkhCategory === "ALL" ? "active" : ""}" data-cat="ALL" style="font-size:11.5px;padding:4px 9px;">${escapeHtml(isEn ? `All Categories (${faqs.length})` : `전체 분류 (${faqs.length})`)}</button>`;
      cats.forEach((c) => {
        const info = catMap[c];
        catHtml += `<button type="button" class="btn-secondary js-gkh-cat-chip ${currentGkhCategory === c ? "active" : ""}" data-cat="${escapeHtml(c)}" style="font-size:11.5px;padding:4px 9px;">${escapeHtml((isEn ? info.en : info.ko) + " (" + info.count + ")")}</button>`;
      });
      catBar.innerHTML = catHtml;

      const qLower = String(currentGkhQuery || "").trim().toLowerCase();
      const filtered = faqs.filter((f) => {
        if (currentGkhCategory !== "ALL" && f.category !== currentGkhCategory) return false;
        if (!qLower) return true;
        const hay = [
          f.id, f.slug, f.category_label_ko, f.category_label_en,
          f.question_ko, f.question_en, f.summary_ko, f.summary_en,
          f.review_reason_ko, f.review_reason_en, f.source_notes, f.source_notes_en
        ].join(" ").toLowerCase();
        return hay.includes(qLower);
      });

      if (countEl) {
        countEl.textContent = isEn
          ? `Showing ${filtered.length} of ${faqs.length} verified GSM & State Nomination Q&A items (primary legislation, Court/ART case law & 8-state rules verified as at 2026-11-12)`
          : `검색 결과: 총 ${filtered.length}개 문항 / 전체 ${faqs.length}개 (2026-11-12 기준 1차 법령 · 판례 · 8개 주 매트릭스 검증 완료)`;
      }

      const hashTarget = (typeof window !== "undefined" && window.location && window.location.hash)
        ? window.location.hash.replace(/^#/, "").toUpperCase()
        : "";

      faqList.innerHTML = filtered.map((f, idx) => {
        const q = isEn ? f.question_en : f.question_ko;
        const sum = isEn ? f.summary_en : f.summary_ko;
        const rev = isEn ? f.review_reason_en : f.review_reason_ko;
        const src = isEn ? (f.source_notes_en || f.source_notes || "") : (f.source_notes || "");
        const catLbl = isEn ? f.category_label_en : f.category_label_ko;
        const portalUrl = isEn
          ? (f.faq_url_en || `https://faq.immispecialist.com/q/${encodeURIComponent(f.slug)}?lang=en`)
          : (f.faq_url_ko || `https://faq.immispecialist.com/q/${encodeURIComponent(f.slug)}?lang=ko`);
        const isOpen = idx < 3 || hashTarget === f.id || hashTarget === String(f.slug || "").toUpperCase();
        const boundaryChip = f.has_boundary
          ? `<span class="badge badge-burgundy" style="font-size:11px;">${escapeHtml(isEn ? "Statutory Boundary" : "해석 경계 주의")}</span>`
          : "";
        return `
          <details class="pk-disclosure" id="${escapeHtml(f.id)}" ${isOpen ? "open" : ""} style="margin-top:0;">
            <summary style="font-size:13.5px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span><strong>[${escapeHtml(f.id)}]</strong> ${escapeHtml(q)}</span>
              <span style="display:inline-flex;gap:6px;flex-wrap:wrap;">
                ${boundaryChip}
                <span class="badge-ok" style="font-size:11px;">${escapeHtml(catLbl)}</span>
              </span>
            </summary>
            <div class="pk-disclosure__body" style="font-size:13px;line-height:1.62;">
              <div class="alert-box alert-box--ok" style="margin-bottom:8px;">
                <strong>${escapeHtml(isEn ? "Statutory Rule & Conclusion: " : "핵심 법령 결론: ")}</strong>${escapeHtml(sum)}
              </div>
              <p style="margin:0 0 8px 0;">
                <strong>${escapeHtml(isEn ? "When Individual Legal Review Is Needed: " : "박앤코 개별 법률 검토 포인트: ")}</strong>${escapeHtml(rev)}
              </p>
              <p style="margin:0 0 10px 0;font-size:12px;color:#47433E;">
                <strong>${escapeHtml(isEn ? "Primary Authorities (Verified 2026-11-12): " : "1차 법령·판례 근거 (검증일 2026-11-12): ")}</strong>${escapeHtml(src)}
              </p>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <span class="badge badge-burgundy" style="font-size:11px;">${escapeHtml(isEn ? `Fact-Checked: ${f.fact_checked_on || "2026-11-12"}` : `검증 기준일: ${f.fact_checked_on || "2026-11-12"}`)}</span>
                <a href="${escapeHtml(portalUrl)}" target="_blank" rel="noopener" style="font-size:12.5px;font-weight:800;color:#0E3A3E;">
                  ${escapeHtml(isEn ? "Read Full Legal Guide on FAQ Portal ↗" : "공식 FAQ 포털에서 전문 및 체크리스트 보기 ↗")}
                </a>
              </div>
            </div>
          </details>
        `;
      }).join("");
    }

    const casesBox = document.getElementById("gkh-cases-content");
    if (casesBox) {
      casesBox.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;">` + casesList.map((c) => `
        <div class="card" style="padding:14px 16px;border-left:4px solid #0E3A3E;background:#FBF9F5;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:13.8px;color:#0E3A3E;">${escapeHtml(c.case_name)}</strong>
            <span class="badge badge-burgundy" style="font-size:11px;">${escapeHtml(c.date || "2026")}</span>
          </div>
          <div style="font-size:12px;font-weight:700;color:#7A1F2B;margin-bottom:6px;">${escapeHtml(isEn ? c.topic_en : c.topic_ko)}</div>
          <p style="margin:0 0 8px 0;font-size:12.8px;line-height:1.58;color:#14282A;">${escapeHtml(isEn ? c.holding_en : c.holding_ko)}</p>
          <div style="font-size:12px;color:#47433E;background:#FFFFFF;border:1px solid #E5DFD3;border-radius:6px;padding:8px 10px;margin-bottom:8px;">
            <strong>${escapeHtml(isEn ? "Scope & Caution: " : "적용 범위 및 한계: ")}</strong>${escapeHtml(isEn ? c.limit_en : c.limit_ko)}
          </div>
          <a href="${escapeHtml(c.primary_url || "https://www.legislation.gov.au/")}" target="_blank" rel="noopener" style="font-size:12px;font-weight:700;color:#0E3A3E;">
            ${escapeHtml(isEn ? "Verify Full Federal Court Judgment ↗" : "연방법원 공식 판결문 원문 확인 ↗")}
          </a>
        </div>
      `).join("") + `</div>`;
    }

    const statesBox = document.getElementById("gkh-states-content");
    if (statesBox) {
      const artRows = Array.isArray(stats.art_processing_times_apr_sep_2026) ? stats.art_processing_times_apr_sep_2026 : [];
      statesBox.innerHTML = `
        <div class="table-wrap" style="margin-bottom:14px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(isEn ? "State / Territory" : "주 · 준주")}</th>
                <th>${escapeHtml(isEn ? "Residency & Location Rules" : "거주지 · 물리적 근무지 기준")}</th>
                <th>${escapeHtml(isEn ? "ROI / Selection Process & Fees" : "선발 방식 (EOI / ROI / Matrix) 및 수수료")}</th>
                <th>${escapeHtml(isEn ? "Post-Grant Commitment" : "비자 승인 후 거주·근무 약속")}</th>
              </tr>
            </thead>
            <tbody>
              ${stateMatrix.map((s) => `
                <tr>
                  <td><strong>${escapeHtml(isEn ? s.name_en : s.name_ko)}</strong></td>
                  <td>${escapeHtml(isEn ? s.residency_en : s.residency_ko)}</td>
                  <td>${escapeHtml(isEn ? s.process_en : s.process_ko)}</td>
                  <td>${escapeHtml(isEn ? s.commitment_en : s.commitment_ko)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(isEn ? "ART Review Cohort (1 Apr – 30 Sep 2026 Finalised)" : "행정재심기구(ART) 재심 분야 (2026.04.01 ~ 09.30 완료 기준)")}</th>
                <th>${escapeHtml(isEn ? "50% Finalised (Median)" : "50% 처리 완료 (중앙값)")}</th>
                <th>${escapeHtml(isEn ? "95% Finalised" : "95% 처리 완료")}</th>
              </tr>
            </thead>
            <tbody>
              ${artRows.map((r) => `
                <tr>
                  <td><strong>${escapeHtml(isEn ? r.category_en : r.category_ko)}</strong></td>
                  <td><strong>${escapeHtml(isEn ? `${r.p50_months} months` : `${r.p50_months}개월`)}</strong></td>
                  <td>${escapeHtml(isEn ? `${r.p95_months} months` : `${r.p95_months}개월`)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    const curBox = document.getElementById("gkh-currentness-content");
    if (curBox) {
      curBox.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:10px;">` + rulesList.map((r) => `
        <div class="alert-box alert-box--warn" style="margin:0;">
          <div style="font-weight:800;font-size:13px;color:#7A1F2B;margin-bottom:4px;">
            [${escapeHtml(r.id)} · ${escapeHtml(isEn ? "Legacy Myth / Trap" : "과거 속설·오해")}] ${escapeHtml(isEn ? r.legacy_claim_en : r.legacy_claim_ko)}
          </div>
          <div style="font-size:12.8px;line-height:1.58;color:#14282A;">
            <strong>${escapeHtml(isEn ? "2026-11-12 Statutory Rule: " : "2026-11-12 현행 법령 기준: ")}</strong>${escapeHtml(isEn ? r.current_rule_en : r.current_rule_ko)}
          </div>
        </div>
      `).join("") + `</div>`;
    }

    const clBox = document.getElementById("gkh-checklists-content");
    if (clBox) {
      clBox.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;">` + checkList.map((cl) => {
        const items = isEn ? (cl.items_en || []) : (cl.items_ko || []);
        return `
          <div class="alert-box alert-box--ok" style="margin:0;">
            <div style="font-weight:800;font-size:13.8px;color:#0E3A3E;margin-bottom:6px;">
              [${escapeHtml(cl.stage_id)}] ${escapeHtml(isEn ? cl.title_en : cl.title_ko)}
            </div>
            <ul style="margin:0;padding-left:18px;font-size:12.8px;line-height:1.58;color:#14282A;">
              ${items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
            </ul>
          </div>
        `;
      }).join("") + `</div>`;
    }
  }

  function applyQueryPrefill(rawSearch) {
    const searchStr = typeof rawSearch === "string"
      ? rawSearch
      : (typeof window !== "undefined" && window.location ? window.location.search : "");
    if (!searchStr) return { applied: false };
    let params;
    try {
      params = new URLSearchParams(searchStr);
    } catch (_) {
      return { applied: false };
    }

    let prefillApplied = false;
    const ageParam = params.get("age");
    if (ageParam !== null && ageParam !== "") {
      const mappedBracket = mapAgeParamToBracket(ageParam);
      const ageEl = document.getElementById("pt-age");
      if (mappedBracket && ageEl) {
        ageEl.value = mappedBracket;
        prefillApplied = true;
      }
    }

    const anzscoParam = params.get("anzsco") || params.get("occ") || params.get("q");
    if (anzscoParam !== null && anzscoParam.trim() !== "") {
      const cleanQ = anzscoParam.trim();
      const searchEl = document.getElementById("ss-occ-search");
      const selEl = document.getElementById("ss-occ-select");
      const combOccEl = document.getElementById("sc-occ-code");
      if (searchEl) searchEl.value = cleanQ;
      const code6 = extractAnzsco6(cleanQ);
      if (code6) {
        STATE.selectedAnzsco = code6;
        if (combOccEl) combOccEl.value = code6;
      }
      const occs = getUniqueOccupationCutoffs();
      const codeInfo = ANZSCO_CODE_MAP[cleanQ.toLowerCase()];
      let matchedOcc = null;
      if (codeInfo && codeInfo.occ) {
        matchedOcc = occs.find((o) => o.occupation.toLowerCase() === codeInfo.occ.toLowerCase()) || null;
      }
      if (!matchedOcc) {
        matchedOcc = occs.find((o) => matchesOccupationQuery(o.occupation, cleanQ)) || null;
      }
      if (matchedOcc) {
        STATE.selectedOcc = matchedOcc.occupation;
        if (selEl) selEl.value = matchedOcc.occupation;
      }
      prefillApplied = true;
    }

    const locParam = (params.get("loc") || "").trim().toUpperCase();
    const locEl = document.getElementById("sc-current-loc");
    if (locParam && locEl) {
      const validLocs = new Set(["QLD", "NSW", "VIC", "WA", "SA", "TAS", "ACT", "NT", "OFFSHORE"]);
      if (locParam === "OFFSHORE") {
        locEl.value = "OFFSHORE";
        STATE.stateInteracted = true;
      } else if (validLocs.has(locParam)) {
        locEl.value = locParam;
        STATE.stateInteracted = true;
      } else if (locParam === "ONSHORE") {
        STATE.stateInteracted = true;
      }
    } else if (STATE.selectedAnzsco) {
      STATE.stateInteracted = true;
    }

    if (prefillApplied) {
      STATE.pointsInteracted = true;
      updatePointsCalculator(true);
      renderSkillSelectExplorer();
      if (STATE.stateInteracted) {
        updateStateCombinator(true);
      }
    } else if (STATE.stateInteracted) {
      updateStateCombinator(true);
    }
    return { applied: prefillApplied || STATE.stateInteracted };
  }

  function init() {
    let initLang = "ko";
    try {
      const initParams = new URLSearchParams(window.location.search || "");
      if (initParams.get("lang") === "en") initLang = "en";
    } catch (_) {}

    setLanguage(initLang, false);
    applyQueryPrefill();

    document.getElementById("ss-occ-select")?.addEventListener("change", function () {
      STATE.selectedOcc = this.value;
      renderSkillSelectExplorer();
    });
    document.getElementById("ss-occ-search")?.addEventListener("input", renderSkillSelectExplorer);

    ["pt-age", "pt-english", "pt-overseas-exp", "pt-au-exp", "pt-edu", "pt-partner", "pt-au-study", "pt-reg-study", "pt-stem", "pt-py", "pt-ccl"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => updatePointsCalculator(true));
      document.getElementById(id)?.addEventListener("change", () => updatePointsCalculator(true));
    });

    document.getElementById("pt-dob")?.addEventListener("input", () => handleDobInput(true));
    document.getElementById("pt-dob")?.addEventListener("change", () => handleDobInput(true));

    const stemWrap = document.getElementById("lbl-wrap-stem");
    stemWrap?.addEventListener("mouseenter", () => { STATE.stemHovered = true; applySchedule6DGuards(); });
    stemWrap?.addEventListener("mouseleave", () => { STATE.stemHovered = false; applySchedule6DGuards(); });

    document.getElementById("btn-pte-lin25016-ref")?.addEventListener("click", () => togglePteReference());

    ["sc-occ-code", "sc-current-loc", "sc-sector", "sc-res-months", "sc-work-months", "sc-work-hours", "sc-graduate"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => updateStateCombinator(true));
      document.getElementById(id)?.addEventListener("change", () => updateStateCombinator(true));
    });

    document.querySelectorAll(".state-tab-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        renderStateDeepDive(this.getAttribute("data-state") || "QLD");
      });
    });

    ["cost-visa-sub", "cost-state", "cost-adults", "cost-children", "s191-years", "s191-cond"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => updateCostAnd191(true));
      document.getElementById(id)?.addEventListener("change", () => updateCostAnd191(true));
    });

    document.getElementById("btn-calc-points")?.addEventListener("click", () => updatePointsCalculator(true));
    document.getElementById("btn-calc-state")?.addEventListener("click", () => updateStateCombinator(true));
    document.getElementById("btn-calc-cost")?.addEventListener("click", () => updateCostAnd191(true));

    document.addEventListener("click", function (ev) {
      const demoBtn = ev.target && ev.target.closest ? ev.target.closest(".pk-demo-trigger") : null;
      if (demoBtn) {
        applySampleProfile();
      }
      const gkhTabBtn = ev.target && ev.target.closest ? ev.target.closest(".gkh-tab-btn") : null;
      if (gkhTabBtn) {
        currentGkhTab = gkhTabBtn.getAttribute("data-gkh-tab") || "faqs";
        renderGsmKnowledgeHub();
      }
      const gkhCatChip = ev.target && ev.target.closest ? ev.target.closest(".js-gkh-cat-chip") : null;
      if (gkhCatChip) {
        currentGkhCategory = gkhCatChip.getAttribute("data-cat") || "ALL";
        renderGsmKnowledgeHub();
      }
    });

    document.getElementById("gkh-faq-search")?.addEventListener("input", function () {
      currentGkhQuery = this.value || "";
      renderGsmKnowledgeHub();
    });

    document.getElementById("btn-gsm-copy")?.addEventListener("click", function () {
      const txt = document.getElementById("gsm-diagnostic-preview")?.textContent || "";
      navigator.clipboard?.writeText(txt);
      const isEn = STATE.lang === "en";
      this.textContent = isEn ? "✅ Copied to Clipboard" : "✅ 복사 완료 (Copied)";
      setTimeout(() => {
        this.textContent = STATE.lang === "en" ? "📋 Copy Diagnostic Summary" : "📋 진단 요약 클립보드 복사";
      }, 2200);
    });
    document.getElementById("btn-gsm-print")?.addEventListener("click", function () {
      window.print();
    });

    const modal = document.getElementById("detail-modal");
    document.getElementById("btn-polling-status")?.addEventListener("click", function () {
      modal?.classList.add("open");
    });
    document.getElementById("modal-close-btn")?.addEventListener("click", function () {
      modal?.classList.remove("open");
    });
    modal?.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });

    if (window.location.protocol !== "file:" && typeof fetch === "function") {
      fetch("data/polling_status.json")
        .then((r) => r.json())
        .then((d) => {
          if (d) {
            if (d.vac_schedule) {
              STATE.vacSchedule = d.vac_schedule;
              updateCostAnd191(false);
            }
            if (Array.isArray(d.sources)) {
              STATE.sources = d.sources;
              STATE.pollingMeta = d;
              renderPollerTable(d.sources);
              updateFooterCurrency(d);
            }
          }
        })
        .catch(() => {});
      fetch("data/program_status.json")
        .then((r) => r.json())
        .then((psData) => {
          if (psData && Array.isArray(psData.records)) {
            STATE.programStatus = psData;
            renderSkillSelectExplorer();
            updateStateCombinator(false);
            renderStateDeepDive(STATE.activeTab || "QLD");
            updateFooterCurrency(STATE.pollingMeta || null);
          }
        })
        .catch(() => {});
      fetch("data/gsm_skillselect_data.json")
        .then((r) => r.json())
        .then((ssData) => {
          if (ssData && Array.isArray(ssData.occupation_cutoffs)) {
            STATE.skillselect = ssData;
            renderSkillSelectExplorer();
            if (window.location.search && /(?:anzsco|occ|q|loc|age)=/.test(window.location.search)) {
              applyQueryPrefill();
            }
          }
        })
        .catch(() => {});
      fetch("data/state_occupation_matrix.json")
        .then((r) => r.json())
        .then((mtx) => {
          if (mtx && mtx.by_anzsco) {
            STATE.occMatrix = mtx;
            if (STATE.stateInteracted || STATE.selectedAnzsco) {
              updateStateCombinator(false);
            }
            renderStateDeepDive(STATE.activeTab || "QLD");
          }
        })
        .catch(() => {});
      fetch("data/gsm_knowledge_hub.json")
        .then((r) => r.json())
        .then((gkhData) => {
          if (gkhData && Array.isArray(gkhData.faq_items)) {
            cachedGsmKnowledgeHub = gkhData;
            renderGsmKnowledgeHub();
          }
        })
        .catch(() => {});
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        setLanguage(this.dataset.lang || "ko", true);
      });
    });
  }

  const GSM_NAVIGATOR = {
    STATE,
    STATE_RULES,
    DEFAULT_VAC_SCHEDULE,
    ANZSCO_CODE_MAP,
    applySchedule6DGuards,
    mapAgeParamToBracket,
    evaluateDobCountdown,
    handleDobInput,
    togglePteReference,
    applyQueryPrefill,
    assessOccAcrossStates,
    setLanguage,
    computePointsSnapshot,
    getUniqueOccupationCutoffs,
    matchesOccupationQuery,
    buildRealisticStateStrategy,
    updatePointsCalculator,
    renderSkillSelectExplorer,
    updateStateCombinator,
    renderStateDeepDive,
    updateCostAnd191,
    updateDiagnosticPreview,
    applySampleProfile
  };

  globalThis.updateStateCombinator = updateStateCombinator;
  globalThis.renderStateDeepDive = renderStateDeepDive;
  globalThis.renderSkillSelectExplorer = renderSkillSelectExplorer;
  globalThis.GSM_NAVIGATOR = GSM_NAVIGATOR;
  if (typeof window !== "undefined") window.GSM_NAVIGATOR = GSM_NAVIGATOR;
  if (typeof module !== "undefined" && module.exports) module.exports = GSM_NAVIGATOR;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
