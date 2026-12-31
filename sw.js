/*
 * Amanah's service worker (web build only).
 *
 * It is written at build time from this template: the placeholders below are replaced by the
 * Vite plugin in vite.config.js with the real file names and a cache version, so a new build
 * always starts with an empty cache.
 *
 * What it does:
 *   · on install, it keeps the app shell (the page, its script and style, the fonts the first
 *     screen needs, the manifest and the icons), so the app opens with no connection
 *   · on activate, it deletes the caches of older versions and takes over the open pages
 *   · a page request goes to the network first and falls back to the saved page when offline
 *   · the hashed assets are kept from the first time they are used: every scene you have watched
 *     works offline afterwards
 *   · the message {type:'cache-all'} saves every built file, so the whole story can be kept on the
 *     device ("Keep the whole story on this device" in Settings)
 *
 * Nothing from another address is ever kept.
 */

const VERSION = '6d6b69571557';
const CACHE = `amanah-${VERSION}`;
const PRECACHE = ["/assets/Abodes-BML_Vw8k.css","/assets/Abodes-BdLBRqBa.js","/assets/About-DqZZtlIE.js","/assets/Basics-BXOqYqPs.js","/assets/CampaignMap-Cz07p5Mr.js","/assets/Contact-BsSolNm9.js","/assets/End-Nd-cyfkK.js","/assets/Explore-CTAHADxY.js","/assets/FlatScene-B41g77og.js","/assets/Guide-Cs3BRTgg.js","/assets/GuideBar-BadxJkiU.js","/assets/Lesson-DrisHYvG.js","/assets/ModePicker-PXIh-KZG.js","/assets/Next-BYdZaC-u.js","/assets/Paths-Bsoz5weu.js","/assets/Privacy-CcL6NYKp.js","/assets/Pyramid-CesKnUmd.css","/assets/Pyramid-Dwss1Mhm.js","/assets/Report-Bvi_YeaF.js","/assets/ReportForm-BpOPZMPP.js","/assets/ScenePlayer-CZs1M-9k.js","/assets/Settings-D_E3_o1d.js","/assets/Sheet-DZppntvZ.js","/assets/Stories-CLhBXDpJ.js","/assets/StoryPage-DcT4banM.js","/assets/Timeline-B0RC9zl1.css","/assets/Timeline-CAoWWZcn.js","/assets/Unit-tCiQOzco.js","/assets/Worth-Bg-XkO5F.js","/assets/allah-PW6YGJaZ.js","/assets/amiri-quran-arabic-400-normal-CZ144KtP.woff","/assets/amiri-quran-arabic-400-normal-wRcqfVJx.woff2","/assets/angels-CbTHOiJl.js","/assets/animate-CWF7-9UC.js","/assets/aref-ruqaa-arabic-400-normal-AKnCEuAE.woff2","/assets/aref-ruqaa-arabic-400-normal-DTcVTQXE.woff","/assets/aref-ruqaa-arabic-700-normal-D30apH1C.woff2","/assets/aref-ruqaa-arabic-700-normal-DLleZ2O-.woff","/assets/ayahs-C4IoZ6Ff.js","/assets/books-7wf5vYcl.js","/assets/c0-DXW7vdje.js","/assets/c1-Dr-_cbhl.js","/assets/c10-Dk-Mrve1.js","/assets/c11-BK_n_KnM.js","/assets/c12-DB77e73N.js","/assets/c13-DvIbJRDe.js","/assets/c14-COPeb3E1.js","/assets/c15-0XX08VgB.js","/assets/c16-DV8hNCn5.js","/assets/c17-DmhBI9CU.js","/assets/c18-D7l_imCc.js","/assets/c2-DsZfVWjF.js","/assets/c20-CJezS4k6.js","/assets/c21-D4DP5q84.js","/assets/c3-xD9O5HE2.js","/assets/c4-DMZZxgwg.js","/assets/c5-DbXwQ-nK.js","/assets/c6-DLdVUsd3.js","/assets/c7-ObuGRDa9.js","/assets/c8-D1TCMbcw.js","/assets/c9-CP6La-Uv.js","/assets/chapter-DloWSHOd.js","/assets/character-DWZ61N__.js","/assets/geo-B76mihhR.js","/assets/hajj-DYJ1ilgz.js","/assets/humility-CEKjzHdM.js","/assets/ikhlas-D8KhaXRB.js","/assets/index-CiYiRyLt.js","/assets/index-DMSxT-SK.css","/assets/journey-63LUzjHH.js","/assets/lastday-N7yXr1rz.js","/assets/lessons-56y8hYcP.js","/assets/nunito-latin-DSmfDcam.woff2","/assets/nunito-latin-ext-rmQLrxwh.woff2","/assets/outfit-latin-DvKvCyLK.woff2","/assets/outfit-latin-ext-SnuOLvxJ.woff2","/assets/pyramid-DR234FE4.js","/assets/qadr-B5bthaon.js","/assets/react-DlmbjZJV.js","/assets/rolldown-runtime-XKyaHtl9.js","/assets/s01-heavens-O38t_Apf.js","/assets/s02-jinn-Bzz2UULD.js","/assets/s03-khalifah-CvdCrmiO.js","/assets/s04-adam-Cdmi2NIA.js","/assets/s05-refusal-Bu6B-gJE.js","/assets/s06-banished-B5d8unU0.js","/assets/s07-garden-SMwujnAK.js","/assets/s08-whisper-ChvjDDj8.js","/assets/s09-repentance-ydT-BjVg.js","/assets/s10-descent-CuQikJ8j.js","/assets/s100-innocence-B8DT79g6.js","/assets/s101-storehouses-CTs3mYxl.js","/assets/s102-cup-EE_GIwIA.js","/assets/s103-grief-Cy9RVKd3.js","/assets/s104-reunion-Cmc9UCyz.js","/assets/s105-lastwords-DPiXbjpA.js","/assets/s106-blessed-BxsMxgNL.js","/assets/s107-trial-D0B-GLTL.js","/assets/s108-strike-lH44Mv4-.js","/assets/s109-oath-DNMY523c.js","/assets/s11-covenant-DxQIwbL6.js","/assets/s110-restored-KoxkP0uV.js","/assets/s111-madyan-Bnp1ovSO.js","/assets/s112-measure-DobKze9Z.js","/assets/s113-reform-CvaOPjhy.js","/assets/s114-canopy-C4V8PAgL.js","/assets/s115-lament-CYM6Y7Sp.js","/assets/s116-pharaoh-l5TaHF4z.js","/assets/s117-basket-YvSjIL23.js","/assets/s118-asiya-DT_Gcc-6.js","/assets/s119-nursed-BqjTG7k4.js","/assets/s12-first-home-BFwD6Hzb.js","/assets/s120-blow-CaxNPOoA.js","/assets/s121-flight-BcwZR6ue.js","/assets/s122-shepherds-DWDGXzIl.js","/assets/s123-hired-DxZKVtn4.js","/assets/s124-tuwa-Do0L23y6.js","/assets/s125-signs-D1lfLXwl.js","/assets/s126-court-CYAY9i3E.js","/assets/s127-sorcery-aHjLOkTA.js","/assets/s128-festival--y7eEgj6.js","/assets/s129-believe-9l1-fHmw.js","/assets/s13-children-CiXmnOy1.js","/assets/s130-tower-HRLtESST.js","/assets/s131-asiyaprayer-B9awcr8u.js","/assets/s132-plagues-BrpUyqsd.js","/assets/s133-exodus-CTMPtQPf.js","/assets/s134-sea-BLKzRZj5.js","/assets/s135-closes-BFyN2W75.js","/assets/s136-shore-CAj3tDZN.js","/assets/s137-manna-BA15I_RX.js","/assets/s138-springs-D1nCYQux.js","/assets/s139-mountain-D6vdgrYx.js","/assets/s14-offerings-3bKo6ZfI.js","/assets/s140-calf-DtsDKngz.js","/assets/s141-anger-KTJItN98.js","/assets/s142-liftedmount-DGSJRHPM.js","/assets/s143-cow-DsWZgbRf.js","/assets/s144-qarun-CS2snRYT.js","/assets/s145-twoseas-CcnefSVr.js","/assets/s146-boatwall-DyXSh7_G.js","/assets/s147-reasons-DCve7shQ.js","/assets/s148-forty-yHXtzllw.js","/assets/s149-kifl-a5WlN18E.js","/assets/s15-threat-DWZDe5ll.js","/assets/s150-tabut-NgM4mYcB.js","/assets/s151-river-Dw4fXGUe.js","/assets/s152-jalut-B1DgT73E.js","/assets/s153-psalms-DYyPrrov.js","/assets/s154-iron-B9qcpOLK.js","/assets/s155-disputants-Bpa1fL1c.js","/assets/s156-field-De3mf60v.js","/assets/s157-kingdom-DkiJ1lUd.js","/assets/s158-ants--bE4Ayy1.js","/assets/s159-hoopoe-D_lwtiaj.js","/assets/s16-first-murder-BU6dDF1h.js","/assets/s160-saba-C8AvFMxC.js","/assets/s161-termite-vbOpaC-O.js","/assets/s162-baal-V2oTuEtH.js","/assets/s163-yasa-C4FmlnC_.js","/assets/s164-leaving-DyvPlKgG.js","/assets/s165-lots-CkjgDaey.js","/assets/s166-darkness-Cz_KnzZx.js","/assets/s167-gourd-DNIS-pp4.js","/assets/s168-believed-BsPEFZW4.js","/assets/s169-vow-D3gWQb1l.js","/assets/s17-crow-z8FEJ-SZ.js","/assets/s170-mihrab-BBy41AZI.js","/assets/s171-nightprayer-B21rBdLO.js","/assets/s172-tidings-CjvcaLZT.js","/assets/s173-yahya-Di8DWbef.js","/assets/s174-jibril-C_ztFhCn.js","/assets/s175-palm-DEXOFLxU.js","/assets/s176-cradle-BEpR1fI-.js","/assets/s177-claybirds-byz8EFva.js","/assets/s178-healing-CbFSY4iL.js","/assets/s179-helpers-DvWBacUn.js","/assets/s18-lesson-DrabvGPK.js","/assets/s180-table-CMVRB6Qu.js","/assets/s181-ahmad-Ci0EHSJI.js","/assets/s182-ascension-C7qMk1OY.js","/assets/s183-cave-DaU5r0iu.js","/assets/s184-awakening-vjYCO6K7.js","/assets/s185-qarnayn-B6gvyZds.js","/assets/s186-ironwall-psrcR_XC.js","/assets/s187-gardens-Dpx4IAwd.js","/assets/s188-harvest-C0jym_aa.js","/assets/s189-dam-CF6bHTRp.js","/assets/s19-shith-C58bj5w3.js","/assets/s190-hundred-DSybTlwg.js","/assets/s191-yasin-CY_PMEO1.js","/assets/s192-luqman-DTcYQ2Im.js","/assets/s193-sabbath-B2D_QcDI.js","/assets/s194-warned-BCgNFY2q.js","/assets/s195-aftermath-CPbK9nx8.js","/assets/s196-boy-BQYsHA_Z.js","/assets/s197-lord-CwLvkO9s.js","/assets/s198-trench-Bo8saCmJ.js","/assets/s199-lamps-DYq0u8kf.js","/assets/s20-shith-guidance-Dw1oj1-f.js","/assets/s200-towers-Bn3qUxC6.js","/assets/s201-dawn-C2B6Y8Zl.js","/assets/s202-sunfolded-Dhu71C_E.js","/assets/s203-sunrise-Df4eRfe5.js","/assets/s204-earth-Dj8WMhs0.js","/assets/s205-moths-AW6tyvKZ.js","/assets/s206-atom-BrlUB-44.js","/assets/s207-keepers-CQIKPddX.js","/assets/s208-returnwish-DbgAoWfg.js","/assets/s209-soul-HliLvNQQ.js","/assets/s21-spreading-DduaclCw.js","/assets/s210-sovereign-CdqmNywB.js","/assets/s22-idris-BgyKZVyr.js","/assets/s23-call-BSIZfA9T.js","/assets/s24-raised-6wxSeOXC.js","/assets/s25-righteous-Y3mxdfVI.js","/assets/s26-statues-CFkOeN2A.js","/assets/s27-nuh-call-C5n7GMvW.js","/assets/s28-openly-secretly-D2QVChOu.js","/assets/s29-centuries-CuDGe9Mv.js","/assets/s30-chiefs-BoPQeuSM.js","/assets/s31-command-C0zf2792.js","/assets/s32-building-CHUKY4R1.js","/assets/s33-boarding-DRC4XHU5.js","/assets/s34-deluge-oyklpDRD.js","/assets/s35-son-CqHMg0qM.js","/assets/s36-recede-B9e-nhXN.js","/assets/s37-plea-D3ywPhs-.js","/assets/s38-descend-CF-04rBY.js","/assets/s39-dunes-DNRRwhEi.js","/assets/s40-might-uljp9lML.js","/assets/s41-brother-D9CSG0iS.js","/assets/s42-strength-DRMEIcCx.js","/assets/s43-drought-CvxkrxQQ.js","/assets/s44-warning-BckaxxnY.js","/assets/s45-cloud-eJf3x8lR.js","/assets/s46-wind-Bpa-WCUM.js","/assets/s47-trunks-CNymz80B.js","/assets/s48-saved-ClE7kL0A.js","/assets/s49-hijr-BobI-fDW.js","/assets/s50-plenty-ZN34a67-.js","/assets/s51-salih-k_t6HHsE.js","/assets/s52-doubt-BpGmXc7-.js","/assets/s53-camel-5ZbHW1Ni.js","/assets/s54-drink-ClYcB0Zn.js","/assets/s55-nine-CuY0AKhC.js","/assets/s56-three-XQrdHD0s.js","/assets/s57-blast-B4GYukqD.js","/assets/s58-farewell-C4TPmcLl.js","/assets/s59-ur-Cs8fThLy.js","/assets/s60-search-C_c4NMtp.js","/assets/s61-father-CcqPFSAc.js","/assets/s62-broken-hUD-Z-B4.js","/assets/s63-ask-CPa5gp4O.js","/assets/s64-fire-Bp3RORLC.js","/assets/s65-king-DzLXa_hQ.js","/assets/s66-birds-CuTQHYoc.js","/assets/s67-journey-BJS1ZfF1.js","/assets/s68-ismail-CJ_3vESL.js","/assets/s69-valley-D7dUYkli.js","/assets/s70-zamzam-coIOWJKR.js","/assets/s71-dream-BGMaMOxR.js","/assets/s72-ransom-2X3YH6A1.js","/assets/s73-guests-CbZDFZij.js","/assets/s74-toward-BANqbKf8.js","/assets/s75-house-DyZgV8eW.js","/assets/s76-pilgrimage-9H7xNTCY.js","/assets/s77-friend-BACBx6f-.js","/assets/s78-plain-CXMjqsXt.js","/assets/s79-expel-DroNe1yH.js","/assets/s80-visitors-BJM-f149.js","/assets/s81-door-BdWlh9qO.js","/assets/s82-night-BKy77Ezi.js","/assets/s83-morning-BriXTOyf.js","/assets/s84-sign-CbqZ0WKc.js","/assets/s85-promise-CIinZmip.js","/assets/s86-threshold-CqltjnE8.js","/assets/s87-lineage-BCaJs1n_.js","/assets/s88-isaac-JRAu0-1n.js","/assets/s89-grandson-CwcbvoIV.js","/assets/s90-servants-Baets6B4.js","/assets/s91-household-BeimN9JK.js","/assets/s92-stars-Bjq5bIw_.js","/assets/s93-well-DPBhOwnH.js","/assets/s94-caravan-DB_soyYM.js","/assets/s95-aziz-CxMroow6.js","/assets/s96-torn-Cte6S0Wu.js","/assets/s97-banquet-sWWou9w7.js","/assets/s98-prison-CoA5-xY9.js","/assets/s99-cows-WhXw_bqc.js","/assets/sabr-DFljtVKj.js","/assets/salah-DdeT4_fC.js","/assets/sawm-C5rI4utr.js","/assets/shahadah-BtR8R_7d.js","/assets/shukr-C52eSDPo.js","/assets/site-D_-g5pLJ.js","/assets/story-DoZG7SKu.js","/assets/tawakkul-Bza6AXfk.js","/assets/views-Br1aymL5.js","/assets/worlds-BhKF2MAp.js","/assets/worth-HBc5i-TB.js","/assets/zakat-D0DXPhr_.js","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-512.png","/index.html","/manifest.webmanifest","/seal.svg"];
const ALL_FILES = ["/assets/Abodes-BML_Vw8k.css","/assets/Abodes-BdLBRqBa.js","/assets/About-DqZZtlIE.js","/assets/Basics-BXOqYqPs.js","/assets/CampaignMap-Cz07p5Mr.js","/assets/Contact-BsSolNm9.js","/assets/End-Nd-cyfkK.js","/assets/Explore-CTAHADxY.js","/assets/FlatScene-B41g77og.js","/assets/Guide-Cs3BRTgg.js","/assets/GuideBar-BadxJkiU.js","/assets/Lesson-DrisHYvG.js","/assets/ModePicker-PXIh-KZG.js","/assets/Next-BYdZaC-u.js","/assets/Paths-Bsoz5weu.js","/assets/Privacy-CcL6NYKp.js","/assets/Pyramid-CesKnUmd.css","/assets/Pyramid-Dwss1Mhm.js","/assets/Report-Bvi_YeaF.js","/assets/ReportForm-BpOPZMPP.js","/assets/ScenePlayer-CZs1M-9k.js","/assets/Settings-D_E3_o1d.js","/assets/Sheet-DZppntvZ.js","/assets/Stories-CLhBXDpJ.js","/assets/StoryPage-DcT4banM.js","/assets/Timeline-B0RC9zl1.css","/assets/Timeline-CAoWWZcn.js","/assets/Unit-tCiQOzco.js","/assets/Worth-Bg-XkO5F.js","/assets/allah-PW6YGJaZ.js","/assets/amiri-quran-arabic-400-normal-CZ144KtP.woff","/assets/amiri-quran-arabic-400-normal-wRcqfVJx.woff2","/assets/angels-CbTHOiJl.js","/assets/animate-CWF7-9UC.js","/assets/aref-ruqaa-arabic-400-normal-AKnCEuAE.woff2","/assets/aref-ruqaa-arabic-400-normal-DTcVTQXE.woff","/assets/aref-ruqaa-arabic-700-normal-D30apH1C.woff2","/assets/aref-ruqaa-arabic-700-normal-DLleZ2O-.woff","/assets/ayahs-C4IoZ6Ff.js","/assets/books-7wf5vYcl.js","/assets/c0-DXW7vdje.js","/assets/c1-Dr-_cbhl.js","/assets/c10-Dk-Mrve1.js","/assets/c11-BK_n_KnM.js","/assets/c12-DB77e73N.js","/assets/c13-DvIbJRDe.js","/assets/c14-COPeb3E1.js","/assets/c15-0XX08VgB.js","/assets/c16-DV8hNCn5.js","/assets/c17-DmhBI9CU.js","/assets/c18-D7l_imCc.js","/assets/c2-DsZfVWjF.js","/assets/c20-CJezS4k6.js","/assets/c21-D4DP5q84.js","/assets/c3-xD9O5HE2.js","/assets/c4-DMZZxgwg.js","/assets/c5-DbXwQ-nK.js","/assets/c6-DLdVUsd3.js","/assets/c7-ObuGRDa9.js","/assets/c8-D1TCMbcw.js","/assets/c9-CP6La-Uv.js","/assets/chapter-DloWSHOd.js","/assets/character-DWZ61N__.js","/assets/geo-B76mihhR.js","/assets/hajj-DYJ1ilgz.js","/assets/humility-CEKjzHdM.js","/assets/ikhlas-D8KhaXRB.js","/assets/index-CiYiRyLt.js","/assets/index-DMSxT-SK.css","/assets/journey-63LUzjHH.js","/assets/lastday-N7yXr1rz.js","/assets/lessons-56y8hYcP.js","/assets/nunito-latin-DSmfDcam.woff2","/assets/nunito-latin-ext-rmQLrxwh.woff2","/assets/outfit-latin-DvKvCyLK.woff2","/assets/outfit-latin-ext-SnuOLvxJ.woff2","/assets/pyramid-DR234FE4.js","/assets/qadr-B5bthaon.js","/assets/react-DlmbjZJV.js","/assets/rolldown-runtime-XKyaHtl9.js","/assets/s01-heavens-O38t_Apf.js","/assets/s02-jinn-Bzz2UULD.js","/assets/s03-khalifah-CvdCrmiO.js","/assets/s04-adam-Cdmi2NIA.js","/assets/s05-refusal-Bu6B-gJE.js","/assets/s06-banished-B5d8unU0.js","/assets/s07-garden-SMwujnAK.js","/assets/s08-whisper-ChvjDDj8.js","/assets/s09-repentance-ydT-BjVg.js","/assets/s10-descent-CuQikJ8j.js","/assets/s100-innocence-B8DT79g6.js","/assets/s101-storehouses-CTs3mYxl.js","/assets/s102-cup-EE_GIwIA.js","/assets/s103-grief-Cy9RVKd3.js","/assets/s104-reunion-Cmc9UCyz.js","/assets/s105-lastwords-DPiXbjpA.js","/assets/s106-blessed-BxsMxgNL.js","/assets/s107-trial-D0B-GLTL.js","/assets/s108-strike-lH44Mv4-.js","/assets/s109-oath-DNMY523c.js","/assets/s11-covenant-DxQIwbL6.js","/assets/s110-restored-KoxkP0uV.js","/assets/s111-madyan-Bnp1ovSO.js","/assets/s112-measure-DobKze9Z.js","/assets/s113-reform-CvaOPjhy.js","/assets/s114-canopy-C4V8PAgL.js","/assets/s115-lament-CYM6Y7Sp.js","/assets/s116-pharaoh-l5TaHF4z.js","/assets/s117-basket-YvSjIL23.js","/assets/s118-asiya-DT_Gcc-6.js","/assets/s119-nursed-BqjTG7k4.js","/assets/s12-first-home-BFwD6Hzb.js","/assets/s120-blow-CaxNPOoA.js","/assets/s121-flight-BcwZR6ue.js","/assets/s122-shepherds-DWDGXzIl.js","/assets/s123-hired-DxZKVtn4.js","/assets/s124-tuwa-Do0L23y6.js","/assets/s125-signs-D1lfLXwl.js","/assets/s126-court-CYAY9i3E.js","/assets/s127-sorcery-aHjLOkTA.js","/assets/s128-festival--y7eEgj6.js","/assets/s129-believe-9l1-fHmw.js","/assets/s13-children-CiXmnOy1.js","/assets/s130-tower-HRLtESST.js","/assets/s131-asiyaprayer-B9awcr8u.js","/assets/s132-plagues-BrpUyqsd.js","/assets/s133-exodus-CTMPtQPf.js","/assets/s134-sea-BLKzRZj5.js","/assets/s135-closes-BFyN2W75.js","/assets/s136-shore-CAj3tDZN.js","/assets/s137-manna-BA15I_RX.js","/assets/s138-springs-D1nCYQux.js","/assets/s139-mountain-D6vdgrYx.js","/assets/s14-offerings-3bKo6ZfI.js","/assets/s140-calf-DtsDKngz.js","/assets/s141-anger-KTJItN98.js","/assets/s142-liftedmount-DGSJRHPM.js","/assets/s143-cow-DsWZgbRf.js","/assets/s144-qarun-CS2snRYT.js","/assets/s145-twoseas-CcnefSVr.js","/assets/s146-boatwall-DyXSh7_G.js","/assets/s147-reasons-DCve7shQ.js","/assets/s148-forty-yHXtzllw.js","/assets/s149-kifl-a5WlN18E.js","/assets/s15-threat-DWZDe5ll.js","/assets/s150-tabut-NgM4mYcB.js","/assets/s151-river-Dw4fXGUe.js","/assets/s152-jalut-B1DgT73E.js","/assets/s153-psalms-DYyPrrov.js","/assets/s154-iron-B9qcpOLK.js","/assets/s155-disputants-Bpa1fL1c.js","/assets/s156-field-De3mf60v.js","/assets/s157-kingdom-DkiJ1lUd.js","/assets/s158-ants--bE4Ayy1.js","/assets/s159-hoopoe-D_lwtiaj.js","/assets/s16-first-murder-BU6dDF1h.js","/assets/s160-saba-C8AvFMxC.js","/assets/s161-termite-vbOpaC-O.js","/assets/s162-baal-V2oTuEtH.js","/assets/s163-yasa-C4FmlnC_.js","/assets/s164-leaving-DyvPlKgG.js","/assets/s165-lots-CkjgDaey.js","/assets/s166-darkness-Cz_KnzZx.js","/assets/s167-gourd-DNIS-pp4.js","/assets/s168-believed-BsPEFZW4.js","/assets/s169-vow-D3gWQb1l.js","/assets/s17-crow-z8FEJ-SZ.js","/assets/s170-mihrab-BBy41AZI.js","/assets/s171-nightprayer-B21rBdLO.js","/assets/s172-tidings-CjvcaLZT.js","/assets/s173-yahya-Di8DWbef.js","/assets/s174-jibril-C_ztFhCn.js","/assets/s175-palm-DEXOFLxU.js","/assets/s176-cradle-BEpR1fI-.js","/assets/s177-claybirds-byz8EFva.js","/assets/s178-healing-CbFSY4iL.js","/assets/s179-helpers-DvWBacUn.js","/assets/s18-lesson-DrabvGPK.js","/assets/s180-table-CMVRB6Qu.js","/assets/s181-ahmad-Ci0EHSJI.js","/assets/s182-ascension-C7qMk1OY.js","/assets/s183-cave-DaU5r0iu.js","/assets/s184-awakening-vjYCO6K7.js","/assets/s185-qarnayn-B6gvyZds.js","/assets/s186-ironwall-psrcR_XC.js","/assets/s187-gardens-Dpx4IAwd.js","/assets/s188-harvest-C0jym_aa.js","/assets/s189-dam-CF6bHTRp.js","/assets/s19-shith-C58bj5w3.js","/assets/s190-hundred-DSybTlwg.js","/assets/s191-yasin-CY_PMEO1.js","/assets/s192-luqman-DTcYQ2Im.js","/assets/s193-sabbath-B2D_QcDI.js","/assets/s194-warned-BCgNFY2q.js","/assets/s195-aftermath-CPbK9nx8.js","/assets/s196-boy-BQYsHA_Z.js","/assets/s197-lord-CwLvkO9s.js","/assets/s198-trench-Bo8saCmJ.js","/assets/s199-lamps-DYq0u8kf.js","/assets/s20-shith-guidance-Dw1oj1-f.js","/assets/s200-towers-Bn3qUxC6.js","/assets/s201-dawn-C2B6Y8Zl.js","/assets/s202-sunfolded-Dhu71C_E.js","/assets/s203-sunrise-Df4eRfe5.js","/assets/s204-earth-Dj8WMhs0.js","/assets/s205-moths-AW6tyvKZ.js","/assets/s206-atom-BrlUB-44.js","/assets/s207-keepers-CQIKPddX.js","/assets/s208-returnwish-DbgAoWfg.js","/assets/s209-soul-HliLvNQQ.js","/assets/s21-spreading-DduaclCw.js","/assets/s210-sovereign-CdqmNywB.js","/assets/s22-idris-BgyKZVyr.js","/assets/s23-call-BSIZfA9T.js","/assets/s24-raised-6wxSeOXC.js","/assets/s25-righteous-Y3mxdfVI.js","/assets/s26-statues-CFkOeN2A.js","/assets/s27-nuh-call-C5n7GMvW.js","/assets/s28-openly-secretly-D2QVChOu.js","/assets/s29-centuries-CuDGe9Mv.js","/assets/s30-chiefs-BoPQeuSM.js","/assets/s31-command-C0zf2792.js","/assets/s32-building-CHUKY4R1.js","/assets/s33-boarding-DRC4XHU5.js","/assets/s34-deluge-oyklpDRD.js","/assets/s35-son-CqHMg0qM.js","/assets/s36-recede-B9e-nhXN.js","/assets/s37-plea-D3ywPhs-.js","/assets/s38-descend-CF-04rBY.js","/assets/s39-dunes-DNRRwhEi.js","/assets/s40-might-uljp9lML.js","/assets/s41-brother-D9CSG0iS.js","/assets/s42-strength-DRMEIcCx.js","/assets/s43-drought-CvxkrxQQ.js","/assets/s44-warning-BckaxxnY.js","/assets/s45-cloud-eJf3x8lR.js","/assets/s46-wind-Bpa-WCUM.js","/assets/s47-trunks-CNymz80B.js","/assets/s48-saved-ClE7kL0A.js","/assets/s49-hijr-BobI-fDW.js","/assets/s50-plenty-ZN34a67-.js","/assets/s51-salih-k_t6HHsE.js","/assets/s52-doubt-BpGmXc7-.js","/assets/s53-camel-5ZbHW1Ni.js","/assets/s54-drink-ClYcB0Zn.js","/assets/s55-nine-CuY0AKhC.js","/assets/s56-three-XQrdHD0s.js","/assets/s57-blast-B4GYukqD.js","/assets/s58-farewell-C4TPmcLl.js","/assets/s59-ur-Cs8fThLy.js","/assets/s60-search-C_c4NMtp.js","/assets/s61-father-CcqPFSAc.js","/assets/s62-broken-hUD-Z-B4.js","/assets/s63-ask-CPa5gp4O.js","/assets/s64-fire-Bp3RORLC.js","/assets/s65-king-DzLXa_hQ.js","/assets/s66-birds-CuTQHYoc.js","/assets/s67-journey-BJS1ZfF1.js","/assets/s68-ismail-CJ_3vESL.js","/assets/s69-valley-D7dUYkli.js","/assets/s70-zamzam-coIOWJKR.js","/assets/s71-dream-BGMaMOxR.js","/assets/s72-ransom-2X3YH6A1.js","/assets/s73-guests-CbZDFZij.js","/assets/s74-toward-BANqbKf8.js","/assets/s75-house-DyZgV8eW.js","/assets/s76-pilgrimage-9H7xNTCY.js","/assets/s77-friend-BACBx6f-.js","/assets/s78-plain-CXMjqsXt.js","/assets/s79-expel-DroNe1yH.js","/assets/s80-visitors-BJM-f149.js","/assets/s81-door-BdWlh9qO.js","/assets/s82-night-BKy77Ezi.js","/assets/s83-morning-BriXTOyf.js","/assets/s84-sign-CbqZ0WKc.js","/assets/s85-promise-CIinZmip.js","/assets/s86-threshold-CqltjnE8.js","/assets/s87-lineage-BCaJs1n_.js","/assets/s88-isaac-JRAu0-1n.js","/assets/s89-grandson-CwcbvoIV.js","/assets/s90-servants-Baets6B4.js","/assets/s91-household-BeimN9JK.js","/assets/s92-stars-Bjq5bIw_.js","/assets/s93-well-DPBhOwnH.js","/assets/s94-caravan-DB_soyYM.js","/assets/s95-aziz-CxMroow6.js","/assets/s96-torn-Cte6S0Wu.js","/assets/s97-banquet-sWWou9w7.js","/assets/s98-prison-CoA5-xY9.js","/assets/s99-cows-WhXw_bqc.js","/assets/sabr-DFljtVKj.js","/assets/salah-DdeT4_fC.js","/assets/sawm-C5rI4utr.js","/assets/shahadah-BtR8R_7d.js","/assets/shukr-C52eSDPo.js","/assets/site-D_-g5pLJ.js","/assets/story-DoZG7SKu.js","/assets/tawakkul-Bza6AXfk.js","/assets/views-Br1aymL5.js","/assets/worlds-BhKF2MAp.js","/assets/worth-HBc5i-TB.js","/assets/zakat-D0DXPhr_.js","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-512.png","/index.html","/manifest.webmanifest","/og-image.png","/robots.txt","/seal.svg","/sitemap.xml"];

/**
 * A response without the "Vary" header. A server that varies on Origin (some hosts do) would
 * otherwise hide the saved file from the browser's own cache lookup, and the app would look broken
 * offline even though the file is there.
 */
function withoutVary(res) {
  const headers = new Headers(res.headers);
  headers.delete('vary');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // one by one: a single missing file must not stop the whole app from being kept
      await Promise.all(
        PRECACHE.map(async (path) => {
          try {
            const res = await fetch(new Request(path, { cache: 'reload' }));
            if (res && res.ok) await cache.put(path, withoutVary(res));
          } catch (e) {
            /* this file is not there; the page will fetch it when it is needed */
          }
        }),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith('amanah-') && n !== CACHE).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nothing from another address is kept

  // the page itself: the network first, the saved page when there is none
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          const cache = await caches.open(CACHE);
          cache.put('./index.html', withoutVary(fresh.clone())).catch(() => {});
          return fresh;
        } catch (e) {
          const cache = await caches.open(CACHE);
          // ignoreVary: a server that varies on Origin would otherwise hide the saved page
          return (await cache.match('./index.html', { ignoreVary: true })) || (await cache.match('./', { ignoreVary: true })) || Response.error();
        }
      })(),
    );
    return;
  }

  // the hashed assets: kept from the first time they are used
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req, { ignoreVary: true });
        if (hit) return hit;
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) cache.put(req, withoutVary(fresh.clone())).catch(() => {});
          return fresh;
        } catch (e) {
          // the same file under its path: a server that varies on Origin must not hide it
          const byPath = await cache.match(url.pathname, { ignoreVary: true });
          return byPath || Response.error();
        }
      })(),
    );
    return;
  }

  // anything else on this address: the network, then the cache as a fallback
  event.respondWith(
    (async () => {
      try {
        return await fetch(req);
      } catch (e) {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req, { ignoreVary: true });
        return hit || Response.error();
      }
    })(),
  );
});

// "Keep the whole story on this device": save every built file, one at a time, and tell the page
// how far it has got.
self.addEventListener('message', (event) => {
  const data = event.data || {};
  // the reader asked for the new version: take over now (the page reloads itself)
  if (data.type === 'skip-waiting') {
    self.skipWaiting();
    return;
  }
  if (data.type !== 'cache-all') return;
  const reply = (msg) => {
    const client = event.source;
    if (client && client.postMessage) client.postMessage(msg);
  };
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      let done = 0;
      for (const path of ALL_FILES) {
        try {
          const hit = await cache.match(path, { ignoreVary: true });
          if (!hit) {
            const res = await fetch(new Request(path, { cache: 'reload' }));
            if (res && res.ok) await cache.put(path, withoutVary(res));
          }
        } catch (e) {
          /* one file that cannot be saved is skipped; the rest still is */
        }
        done += 1;
        reply({ type: 'cache-progress', done, total: ALL_FILES.length });
      }
      reply({ type: 'cache-done', total: ALL_FILES.length });
    })(),
  );
});
