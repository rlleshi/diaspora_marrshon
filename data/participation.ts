// Participation index for the 2026 "Revolucioni i Flamingove" protests (125 days through 2026-10-02).
//
// Source: News24 live broadcasts of each day's protest in Tirana, analyzed with a
// crowd-counting model. The headline series is `peak` (top-10 peak frame average).
// The anchor days (7, 21 and 35 / 6, 20 June and 4 July) are tied to on-the-ground
// geometry estimates so 100 = the largest day (Day 21, 20 June 2026); every other day
// scales the model output on the same Day-7 reference (top-10 avg 2582.5 -> index 50).
// `mean` and `median` are the same crowd model over the retained broadcast frames.
//
// Data: crowd-analysis/data/crowd_visibility_index_1_30.csv (days 1-30, preliminary scale)
// Story research: outputs/protesta_summary/protest_story_notes_1_50.md in the demo workspace
// Day 31 computed from the protesta_31 timeline (top-10 peak avg 697.6, mean 229.9,
// median 212.5), normalized on the same Day-7 reference as days 1-30.
// Day 32 computed from the protesta_32 timeline, retained frames only (top-10 peak
// avg 327.6, mean 190.6, median 176.5), normalized on the same Day-7 reference.
// Day 33 computed from the protesta_33 timeline, retained frames only (top-10 peak
// avg 389.3, mean 216.1, median 215.0), normalized on the same Day-7 reference.
// Days 34-37 computed from the protesta_34..37 timelines, retained frames only
// (top-10 peak avgs 299.8 / 1132.9 / 365.3 / 267.6; means 174.2 / 242.5 / 191.3 / 156.5;
// medians 174.4 / 199.2 / 186.5 / 154.8), normalized on the same Day-7 reference.
// Day 35 (4 July) is geometry-anchored like days 7 and 21: the ground estimate of
// ~60k (upper extension of the 30k-50k working range, 2.5 km procession scenario,
// crowd-analysis/research/day_35_density_estimate.md) sets peak = 60.0 (originally
// treating index 100 as roughly 100k; the later geometry tracker gives a wider range); its
// mean/median are scaled by the same anchor factor (2.736), matching Day 21's method.
// Day 38 computed from the protesta_38 timeline, retained frames only (top-10 peak
// avg 245.9, mean 150.7, median 145.8), normalized on the same Day-7 reference.
// Day 39 computed from the protesta_39 timeline, retained frames only (top-10 peak
// avg 401.9, mean 182.5, median 171.3), normalized on the same Day-7 reference.
// Day 40 computed from the protesta_40 timeline, retained frames only (top-10 peak
// avg 475.2, mean 169.3, median 161.8), normalized on the same Day-7 reference.
// Day 41 computed from the protesta_41 timeline, retained frames only (top-10 peak
// avg 363.7, mean 168.4, median 151.1), normalized on the same Day-7 reference.
// Day 42 computed from the protesta_42 timeline, retained frames only (top-10 peak
// avg 548.3, mean 202.9, median 185.7), normalized on the same Day-7 reference.
// Day 43 computed from the protesta_43 timeline, retained frames only (top-10 peak
// avg 302.8, mean 156.9, median 145.7), normalized on the same Day-7 reference.
// Day 44 computed from the protesta_44 timeline, retained frames only (top-10 peak
// avg 316.2, mean 170.6, median 160.8), normalized on the same Day-7 reference.
// Day 45 computed from the protesta_45 timeline, retained frames only (top-10 peak
// avg 322.2, mean 151.3, median 137.6), normalized on the same Day-7 reference.
// Day 46 computed from the protesta_46 timeline, retained frames only (top-10 peak
// avg 271.6, mean 141.5, median 126.4), normalized on the same Day-7 reference.
// Day 47 computed from the protesta_47 timeline, retained frames only (top-10 peak
// avg 322.7, mean 176.1, median 174.0), normalized on the same Day-7 reference.
// Day 48 computed from the protesta_48 timeline, retained frames only (top-10 peak
// avg 334.2, mean 151.6, median 146.3), normalized on the same Day-7 reference.
// Day 49 computed from the protesta_49 timeline, retained frames only (top-10 peak
// avg 475.4, mean 152.1, median 142.9), normalized on the same Day-7 reference.
// Day 50 computed from the protesta_50 timeline, retained frames only (top-10 peak
// avg 218.5, mean 139.5, median 137.4), normalized on the same Day-7 reference.
// Day 51 computed from the protesta_51 timeline, retained frames only (top-10 peak
// avg 272.0, mean 154.2, median 145.1), normalized on the same Day-7 reference.
// Day 52 computed from the protesta_52 timeline, retained frames only (top-10 peak
// avg 258.5, mean 144.3, median 137.8), normalized on the same Day-7 reference.
// Day 53 computed from the protesta_53 timeline, retained frames only (top-10 peak
// avg 292.4, mean 160.7, median 155.4), normalized on the same Day-7 reference.
// Day 54 was two separate actions: a morning Parliament clash (protesta_54.1) and the
// regular evening march (protesta_54.2). Per the source research, they are not summed;
// the evening run is the headline series (clean peak 311.8 — the audited single-view
// estimate, replacing a 331.9 raw peak inflated by a split-screen frame — mean 163.7,
// median 160.7), normalized on the same Day-7 reference. The morning clash (clean peak
// 316.8) appears only as a participationEvents marker, not in this day's peak/mean/median.
// Day 55 computed from the protesta_55 timeline, retained frames only (peak input is the
// audited clean single-view estimate 330.7, replacing a 354.9 raw peak inflated by a
// picture-in-picture frame; mean 172.4, median 159.7), normalized on the same Day-7
// reference.
// Day 56 computed from the protesta_56 timeline, retained frames only (top-10 peak
// avg 394.6, mean 173.1, median 164.1), normalized on the same Day-7 reference.
// Day 57 computed from the protesta_57 timeline, retained frames only (top-10 peak
// avg 268.8, mean 157.8, median 156.8), normalized on the same Day-7 reference.
// Day 58 was two separate actions: a morning Parliament siege (protesta_58.1) and the
// regular evening march (protesta_58.2). Per the source research, they are not summed;
// the evening run is the headline series (clean peak 285.2, no split-screen or duplicate
// panels; mean 135.1, median 122.7), normalized on the same Day-7 reference. The morning
// action (audited clean peak 239.7, replacing a 286.4 raw peak inflated by a split-screen
// frame) appears only as a participationEvents marker, not in this day's peak/mean/median.
// Day 59 computed from the protesta_59 timeline, retained frames only (top-10 peak
// avg 243.7, mean 149.0, median 147.8), normalized on the same Day-7 reference.
// Day 60 computed from the protesta_60 timeline, retained frames only (top-10 peak
// avg 318.2, mean 158.0, median 153.5), normalized on the same Day-7 reference.
// Day 61 computed from the protesta_61 timeline, retained frames only (top-10 peak
// avg 223.0, mean 126.0, median 119.0), normalized on the same Day-7 reference.
// Day 62 computed from the protesta_62 timeline, retained frames only (top-10 peak
// avg 289.5, mean 148.9, median 144.4), normalized on the same Day-7 reference.
// Day 63 computed from the protesta_63 timeline, retained frames only (audited top-10
// peak avg 314.9 — replacing a 564.3 raw maximum inflated by a split-screen interval;
// mean 169.7, median 165.0), normalized on the same Day-7 reference.
// Day 64 computed from the protesta_64 timeline, retained frames only (top-10 peak
// avg 352.1, mean 147.6, median 133.9), normalized on the same Day-7 reference.
// Day 65 computed from the protesta_65 timeline, retained frames only (top-10 peak
// avg 363.6, mean 158.7, median 151.6), normalized on the same Day-7 reference.
// Day 66 computed from the protesta_66 timeline, retained frames only (top-10 peak
// avg 267.0, mean 126.4, median 113.2), normalized on the same Day-7 reference.
// Day 67 computed from the protesta_67 timeline, retained frames only (top-10 peak
// avg 267.0, mean 129.9, median 118.2), normalized on the same Day-7 reference.
// Day 68 arrived as two separated livestreams covering one evening block; the segments are
// never summed. Stored values come from segment 68.2 (top-10 peak avg 184.3, mean 144.7,
// median 142.6, one split-screen frame at 00:25:54 excluded), normalized on the same Day-7
// reference. Segment 68.1 was lower on every measure (top-10 peak avg 128.7, mean 108.6,
// median 105.8). Retention was poor in both segments (68.2 kept 28 of 353 frames), so the
// mean and median sit on a far smaller sample than neighbouring days.
// Day 69 computed from the protesta_69 timeline, retained frames only (top-10 peak
// avg 161.7, mean 114.1, median 110.1), normalized on the same Day-7 reference.
// Day 70 computed from the protesta_70 timeline, retained frames only (top-10 peak
// avg 190.9, mean 122.6, median 119.0), normalized on the same Day-7 reference.
// Day 71 computed from the protesta_71 timeline, retained frames only (clean top-10 peak
// avg 148.5, mean 120.2, median 113.1), normalized on the same Day-7 reference; 325 of the
// 373 retained frames were dropped as split-screen broadcast layout, so all three values
// rest on scene 26 onward and the raw 164.3 maximum is audit-only.
// Day 72 computed from the protesta_72 timeline, retained frames only (top-10 peak
// avg 299.7, mean 143.7, median 137.9), normalized on the same Day-7 reference.
// Day 73 computed from the protesta_73 timeline, retained frames only (top-10 peak
// avg 220.1, mean 142.1, median 141.3), normalized on the same Day-7 reference.
// Day 74 again arrived as two livestreams covering one continuous evening; the parts are
// never summed. Stored values come from part 74.2 (top-10 peak avg 177.5, mean 123.6,
// median 118.1), normalized on the same Day-7 reference. Part 74.1 switches repeatedly to a
// two-panel broadcast layout, so its 130.2 raw maximum is audit-only and supplies no
// published figure; the two parts are not synchronized, so no combined mean or median exists.
// Day 75 computed from the protesta_75 timeline, retained frames only (top-10 peak
// avg 288.5, mean 138.8, median 133.4), normalized on the same Day-7 reference.
// Day 76 computed from the protesta_76 timeline, retained frames only (top-10 peak
// avg 318.6, mean 153.5, median 130.0), normalized on the same Day-7 reference.
// Day 77 computed from its own rerun livestream (gf-m36CU1_o, 1113 frames, 799 retained),
// which replaced the Day-76 duplicate that previously sat in protesta_77. Unlike its
// neighbours, all ten of its highest frames are two-panel broadcast layout, so the raw
// top-10 avg of 375.8 is audit-only. The stored peak is the top-10 average over the 369
// retained frames that are full-bleed single view (286.4), which is the same treatment
// days 71 and 74 got. Mean 165.7 and median 138.2 are whole-broadcast over all retained
// frames, as on every other day. Re-checking the batch this way moves no other day's peak
// except Day 76 (6.17 published, 5.83 on clean frames only), left as the research layer
// published it. Normalized on the same Day-7 reference.
// Day 78 computed from the protesta_78 timeline, retained frames only (top-10 peak
// avg 408.7, mean 166.9, median 148.1), normalized on the same Day-7 reference.
// Day 79 computed from the protesta_79 timeline, retained frames only (top-10 peak
// avg 232.2, mean 127.8, median 121.1), normalized on the same Day-7 reference.
// Day 80 computed from the protesta_80 timeline, retained frames only (top-10 peak
// avg 333.9, mean 147.0, median 137.3), normalized on the same Day-7 reference.
// Day 81 computed from the protesta_81 timeline, retained frames only (top-10 peak
// avg 286.9, mean 136.0, median 121.8), normalized on the same Day-7 reference.
// Day 82 computed from the protesta_82 timeline, retained frames only (top-10 peak
// avg 214.7, mean 131.2, median 121.4), normalized on the same Day-7 reference.
// Day 83 computed from the protesta_83 timeline, retained frames only (top-10 peak
// avg 209.6, mean 126.7, median 121.6), normalized on the same Day-7 reference; the top
// window sits in scenes 93 and 94, both clean single-view boulevard footage.
// Days 84 and 85 were rerun after the batch that first failed on them, and both now have
// complete timelines, so their earlier null entries carry figures on the same Day-7
// reference (day 84 top-10 peak avg 208.3, mean 119.8, median 113.3; day 85 top-10 peak
// avg 188.2, mean 133.9, median 130.5). The stale protesta_85 directory left behind by the
// failed attempt holds a raw source file but no report or timeline; the research layer
// excludes it and the canonical rerun is what is used here.
// Days 86 to 93 computed from their protesta_N timelines, retained frames only, on the same
// Day-7 reference (top-10 peak avg / mean / median): 86 268.6 / 153.0 / 153.5; 87 217.1 /
// 133.2 / 132.4; 88 244.9 / 139.7 / 137.2; 89 206.9 / 124.8 / 119.6; 90 182.3 / 127.3 /
// 125.9; 91 217.6 / 128.1 / 117.3; 92 230.3 / 144.0 / 117.3; 93 177.2 / 125.1 / 113.6.
// Days 91, 92 and 93 cleared unusually few frames against the fixed 100-person retention
// threshold (201/952, 74/828 and 129/1001). Their peaks stay comparable, but their means and
// medians summarize a much thinner slice of the broadcast than the days around them.
// Days 94 to 107 computed from their protesta_N timelines, retained frames only, on the same
// Day-7 reference (top-10 peak avg / mean / median): 94 226.8 / 152.7 / 137.4; 95 253.3 /
// 139.1 / 136.2; 96 242.2 / 139.3 / 129.5; 97 227.9 / 130.5 / 119.8; 98 222.1 / 137.3 / 123.0;
// 99 198.7 / 128.4 / 113.5; 100 245.2 / 143.4 / 135.1; 101 320.4 / 178.4 / 153.3; 102 184.2 /
// 124.0 / 119.0; 103 280.8 / 129.7 / 119.0; 104 237.1 / 136.3 / 123.1; 105 557.7 / 216.8 /
// 204.5; 106 210.5 / 143.0 / 139.8; 107 240.4 / 140.0 / 135.0.
// The top frames of every day in the batch were checked by eye for broadcast composites. Four
// days carried them, so their peaks are the top-10 average over single-view frames only, the
// treatment days 71, 74 and 77 got (mean and median stay whole-broadcast, as on day 77). Day 94's
// confrontation outside the PM's office ran as a four-panel grid, 25 of the frames above its
// tenth clean one (raw top-10 236.6, audit-only); its first published peak of 4.58 used them
// and is corrected here to 4.39. Day 100's highest frames mostly pair the crowd with a speaker
// panel (raw 277.8), day 101's two highest are two-panel (raw 341.7), and day 105 has five
// speaker splits in its top fifteen (raw 559.9).
// Days 94 to 97 come from 640x360 sources; days 89 to 93 and 98 to 107 are 1920x1080. Day 105's
// peak is an elevated wide view down the boulevard that takes in far more of the crowd than
// street-level shots, so it marks a camera-visible high point, not a like-for-like ranking.
// Day 99 kept only 94 of 795 frames above the retention threshold. The notes for days 94 to 97,
// first written from stream headlines alone, are rewritten from their research files.
// Days 108 to 113 computed from their protesta_N timelines, retained frames only, on the same
// Day-7 reference (top-10 peak avg / mean / median): 108 252.8 / 139.1 / 127.1; 109 224.3 /
// 139.2 / 130.6; 110 254.9 / 151.2 / 150.1; 111 188.4 / 124.0 / 117.7; 112 237.2 / 133.0 /
// 122.1; 113 216.7 / 143.5 / 136.7. All six are 1920x1080 and none has a broadcast composite
// among its top frames: days 110, 112 and 113 kept every frame and their twenty highest were
// screened, while days 108, 109 and 111 kept only the peak frame and the frames behind each peak
// sit in one clean single-view scene. Days 111 and 113 retained 347 of 939 and 362 of 907 frames,
// a thinner slice of the broadcast than the days around them.
// Day 110 is the evening march (73xeOPE5V6c). The morning action at Parliament was captured as a
// separate stream (ktXurd84g70; raw top-10 147.6, mean 116.4, median 113.6, 74 of 1252 frames
// retained) that ran mostly as a two or three panel grid, so it stays out of the series, the way
// day 54's morning Parliament clash does. Day 113's run is stored as protesta_114; its stream
// title and release date make it day 113. The notes for days 108 to 113 follow their research
// files (protest_story_notes_1_108 to _113).
// Days 115 to 117 computed the same way (top-10 peak avg / mean / median): 115 168.3 / 118.6 /
// 114.5; 116 146.7 / 119.1 / 116.9; 117 169.4 / 121.7 / 116.6. All three kept only their peak
// frame, which is a clean single view, and the frames behind each peak sit in one scene; the
// broadcast composites screened out of their probes fall in later scenes that hold no retained
// top frame. Retention is thin on all three, 269 of 909 frames on day 115, 83 of 748 on day 116
// and 218 of 898 on day 117, so they carry the same caveat as days 111 and 113.
// Day 117 is the evening rally (qXPKhAjCJv8). The morning action at Parliament and the Interior
// Ministry was a separate stream (cMZ9FWF_2Kg; raw top-10 216.6, mean 133.2, median 125.0, 322 of
// 1263 frames retained) and stays out of the series, like the day 54 and day 110 mornings.
// Day 114 was analyzed after the rest, from its own stream (HTOcZWpqD84): top-10 peak avg 243.7,
// mean 142.3, median 125.8, 307 of 875 frames retained. Every frame was saved and its twelve
// highest sit in one clean single-view scene. Its folder also holds the mislabeled copy of day
// 113's broadcast (Os618Aq6Tmo), which is the run this file first recorded as day 114.
// The notes for days 115 to 117 follow their research files (protest_story_notes_1_115 to _117);
// day 114 has no research file yet, so its note follows the day's press coverage.
// Days 118 and 119 computed the same way (top-10 peak avg / mean / median): 118 183.9 / 124.5 /
// 116.5; 119 182.5 / 119.6 / 112.2. Day 118 retained 209 of 971 frames and day 119 203 of 1108.
// Day 118's nine highest frames are a studio interview in front of a video wall carrying crowd
// footage, the raw peak among them reading 843.7, so they stay out of the top ten the way the
// day 94, 100, 101 and 105 splits do. They also stay out of this day's mean and median, which
// the earlier composite days kept whole-broadcast: a video wall is not the crowd in the street,
// and those nine frames alone carry the whole-broadcast mean from 124.5 to 149.7, while the
// median barely moves (116.5 to 116.9). Day 119's twenty-five highest frames are all single-view
// street shots. The notes for both days follow their research files.
// Day 120 computed from 237 single-view frames of the 307 retained (1086 counted), top-10 peak
// avg 270.1, mean 154.7, median 139.3. It is the most composite-heavy broadcast in the series:
// 64 retained frames are blue-framed splits pairing the march with studio panels and six more
// are the studio interview in front of a video wall, the highest of them reading 600.4. All
// three figures leave those 70 frames out, the treatment day 118 got; keeping them would read
// 458.1 / 175.9 / 145.9. The ten highest single-view frames are wide shots down Blv. Dëshmorët
// e Kombit. The note follows the research file (protest_story_notes_1_120).
// Days 121 to 125 computed the same way, on single-view frames only (top-10 peak avg / mean /
// median): 121 192.9 / 128.1 / 117.3; 122 235.6 / 153.2 / 144.4; 123 248.4 / 142.9 / 133.6;
// 124 157.2 / 134.0 / 134.7; 125 188.2 / 129.4 / 124.0. Every retained scene was screened on a
// contact sheet and the split and studio frames leave all three figures, the day 118 and 120
// treatment.
// Day 121 kept 77 of 318 retained frames (1104 counted): 223 are blue-framed splits pairing the
// crowd with a speaker panel and 18 are the studio interview in front of a video wall. Keeping
// them would read 202.8 / 116.6 / 111.2. Its research file was written before the run finished
// and calls the run incomplete; the run completed twelve minutes later and is the one used here.
// Day 122 kept 238 of 359 (1178 counted). Its broadcast closes on a long studio interview in
// front of a crowd video wall (114 retained frames) plus seven split frames, and those carry
// the raw peak of 690.8: keeping them would read 564.6 / 206.6 / 182.5. The ten highest
// single-view frames are wide shots down Blv. Dëshmorët e Kombit.
// Day 123 kept 465 of 703 (1355 counted). The stream opened in the afternoon, during the
// Rama-von der Leyen visit, and 238 retained frames are splits pairing the crowd with the press
// conference or a speaker; keeping them would read 250.0 / 137.4 / 130.0. Its top ten come from
// two full-screen daylight views of the crowd and the police line on the boulevard.
// Day 124 has only 19 retained frames of 1562 counted (1.2%), all single views, far thinner than
// day 116's 83 of 748. The protest fills the first two hours of the stream, mostly as splits and
// close-ups that count under 100, and the rest is a studio talk show. With so few frames the top
// ten reach down to 134.7, so its peak likely reads low against better-sampled days; its
// research file advises against ranking it.
// Day 125 kept all 145 retained frames of 924, all from one single-view scene of the march.
// The notes for days 121 to 125 follow their research files (protest_story_notes_1_121 to _125).
// Days 126, 127, 129 and 130 computed the same way, on single-view frames only (top-10 peak avg /
// mean / median): 126 163.6 / 124.8 / 119.7; 127 207.3 / 129.4 / 114.0; 129 155.4 / 120.8 /
// 115.0; 130 141.1 / 118.7 / 114.6. Day 126 kept 103 of 289 retained (839 counted) and day 127
// 60 of 240 (894 counted); the rest are blue-framed splits pairing the crowd with a speaker
// panel, and keeping them would read 163.6 / 114.5 / 110.3 and 207.3 / 113.2 / 107.4. Day 130
// kept 50 of 57 (583 counted), dropping seven such splits (keeping them, 141.1 / 116.5 / 110.9).
// Day 129 kept all 75 of 669, every one a single view. Days 129 and 130 retained few frames
// (11.2% and 9.8%), so their means and medians summarize a thin slice of the broadcast.
// Days 128 and 131 have no figure: none of their four runs has a frame reaching 100. Day 128's
// two streams (protesta_128.1, h6Sfr8ITC74; protesta_128.2, 2MYHit77TCg) cover only the daytime
// Parliament protest, as splits with the committee room or the chamber (raw highs 88.5 and
// 56.1); the evening rally was not captured. Day 131's two evening streams never hold a wide
// shot of the crowd: protesta_131.1 (a2r3pWKCFFU) is a close camera among umbrellas in the rain
// (raw high 58.9) and splits of the police barriers, and protesta_131.2 (ce2sbEaQbgk, first 90
// minutes only) is a studio talk show with the street as a small middle panel, its raw high
// (96.9) the Parliament chamber. The blank is missing footage, not a measured small crowd.
// Without the threshold, their full-screen street frames alone (the demo pipeline's own summary
// at min-count 0, both streams pooled) would read top-10 / mean / median 49.5 / 19.6 / 16.1 for
// day 128 (164 frames) and 39.5 / 19.3 / 18.4 for day 131 (525), against 141.1 to 207.3 / 61.6
// to 74.1 / 59.7 to 71.0 for days 126 to 130 computed the same way. Day 128's footage is the
// daytime Parliament action, which stays out of the series as the day 54, 110 and 117 mornings
// do, and on day 131 umbrellas and close cameras make any count a floor, so both stay null and
// their notes say why (no usable footage, below the 100-person threshold).
// The notes for days 126 to 131 follow their research files (protest_story_notes_1_126 to _131).
// Day 132 computed from the protesta_132 timeline from its only four retained frames (of 557
// counted), all blue-framed splits pairing two street angles: fewer than ten, so the peak is the
// mean of all four (peak 102.4, mean 102.4, median 101.3). It keeps the splits by the user's call
// (a full protest day, not a missing one), unlike the clean-frame rule above. 361 of the 557 frames
// are such splits and the single views top out at 72.4, so its series low likely reflects the
// camera work more than the crowd; its note says the livestream doesn't show the crowd clearly.
// Day 133 computed from the protesta_133 timeline, single-view frames only (top-10 peak avg
// 155.3, mean 128.9, median 129.3), normalized on the same Day-7 reference. It kept 159 of 165
// retained (662 counted), dropping six blue-framed splits beside a speaker panel (keeping them,
// 155.3 / 129.0 / 129.5).
// The notes for days 132 and 133 follow their research files (protest_story_notes_1_132, _133).
// Day 134 computed from the protesta_134 timeline, all 69 retained frames (675 counted), every one
// a single view of the march (top-10 peak avg 186.2, mean 133.1, median 129.6), normalized on the
// same Day-7 reference. Retention is thin (10.2%), as on days 129 and 130.
// Day 135 kept 276 of 287 retained (1331 counted), single views only (top-10 peak avg 140.3, mean
// 111.1, median 109.4). It dropped eight blue-framed splits beside a speaker panel and three
// frames pairing the street with a studio presenter (keeping them, 140.3 / 110.9 / 108.8).
// Day 136 kept 98 of 239 retained (3206 counted), single views only (top-10 peak avg 324.0, mean
// 177.2, median 147.2). 137 are blue-framed splits (two street angles, or the street beside a
// reporter or a speaker) and four are a replay of the afternoon clashes played in a desktop video
// player; keeping them all would read 345.6 / 194.2 / 185.3. Its stream is the daytime student
// protest at the Education Ministry, the day's main protest, kept as day 123's afternoon was
// (unlike the day 54, 110, 117 and 128 mornings at Parliament): 97 of the 98 fall before 16:00
// and none after 19:00, so the figures describe the afternoon gathering, not the evening. Its
// top ten are full-screen daylight views of the crowd outside the ministry, between about 14:10
// and 14:40. The run's peak is the highest since day 105.
// Day 137 kept 280 of 602 retained (3972 counted), single views only (top-10 peak avg 367.9, mean
// 185.2, median 161.2). 321 are blue-framed splits (the street beside a reporter, or two street
// angles) and one is a blue studio box holding two clips; keeping them all would read 367.9 /
// 170.3 / 151.2. Its stream runs from the late-morning march to the Education Ministry into the
// night (about 10:55 to 21:45 broadcast time): 62 of the 280 fall before 14:00, 29 between 14:00
// and 16:00, 173 between 16:00 and 19:00 and 16 after 19:00. Its top ten are full-screen views of
// the crowd on the boulevard by the Pyramid and the PM's office, between about 17:35 and 18:40.
// The run's peak is the highest since day 105.
// Day 138 kept 737 of 1133 retained (4362 counted), single views only (top-10 peak avg 509.1, mean
// 180.4, median 159.6). 396 are blue-framed splits (the street beside a reporter, a studio
// presenter, a police press conference or an advert, or two street angles); keeping them all would
// read 509.1 / 176.4 / 158.3. The tear-gas haze on the boulevard pushes some clean views to a ring
// of +25 to +50; the sheet keeps them. Its stream runs from the morning school boycott into the
// night (about 09:10 to 20:45 broadcast time): 312 of the 737 fall before 14:00, 108 between 14:00
// and 16:00, 285 between 16:00 and 19:00 and 32 after 19:00. Its top ten all come from one
// full-screen daylight view of the crowd (scene 103), between about 13:17 and 13:21. The run's
// peak is the highest since day 105.
// Day 139 kept 987 of 1453 retained (4052 counted), single views only (top-10 peak avg 411.9, mean
// 193.8, median 174.0). 466 are blue-framed splits (the street beside a reporter or a studio
// presenter, a press conference, or two street angles); keeping them all would read 411.9 / 202.6 /
// 188.9. Every split scores a ring of +37 or more and every clean view +19 or less, so the sheet
// and the ring agree. Its stream runs from the morning march to the Education Ministry into the
// night (about 10:20 to 21:15 broadcast time): 339 of the 987 fall before 14:00, 175 between 14:00
// and 16:00, 296 between 16:00 and 19:00 and 177 after 19:00. Its top ten are full-screen daylight
// views of the crowd on the boulevard, nine of them between about 15:58 and 16:02 (scenes 167 to 173)
// and one at 15:29 (scene 157).
// Day 140 kept 359 of 679 retained (4425 counted), single views only (top-10 peak avg 429.2, mean
// 186.9, median 162.1). 320 are blue-framed splits (the street beside a reporter, an interviewee or
// a studio guest, a studio presenter, or a police press conference); keeping them all would read
// 429.2 / 177.2 / 164.1. Every split scores a ring of +37 or more and every clean view +36 or less
// (one zoomed water-cannon view at +35.5, the rest +20 or less), so the sheet and the ring agree. Its
// stream runs from the morning gathering at the Education Ministry into the night (about 10:13 to
// 22:09 broadcast time): 119 of the 359 fall before 14:00, 114 between 14:00 and 16:00, 126 between
// 16:00 and 19:00 and none after 19:00, when every night view of the pursuits reads under 100. Its
// top ten are full-screen daylight views of the crowd on the boulevard, eight of them between about
// 17:31 and 17:38 (scenes 209 to 213), one at 14:02 (scene 115) and one at 15:17 (scene 137).
// Day 141 kept 599 of 884 retained (4023 counted), single views only (top-10 peak avg 394.6, mean
// 194.0, median 177.1). 285 are splits: 282 blue-framed (the street beside a reporter and an
// interviewee, a studio presenter or guest, or two street angles) and three of a four-panel studio
// layout (scene 189) that scores a ring of only +10 and is dropped by the sheet; keeping them all
// would read 394.6 / 199.9 / 194.0. Every other split scores +36 or more and every clean view +22 or
// less. Its stream runs from the midday gathering at the Education Ministry into the night (about
// 10:35 to 21:07 broadcast time): 159 of the 599 fall before 14:00, 258 between 14:00 and 16:00,
// 182 between 16:00 and 19:00 and none after 19:00, when every night view reads under 100. Its top
// ten are full-screen daylight views, eight of them of the crowd facing the police line on the
// boulevard toward Skanderbeg Square between about 15:22 and 15:43 (scenes 290 to 320), one of the
// march at 14:52 (scene 260) and one at the police line at 13:14 (scene 209).
// Day 142 kept 354 of 826 retained (3040 counted), single views only (top-10 peak avg 322.5, mean
// 174.9, median 167.8). 469 are blue-framed splits (the street beside a reporter, an interviewee, a
// studio presenter or guest, Berisha's press conference or an EU spokesperson, or two street angles),
// among them the 620.1 raw headline peak, a protest view beside a concert advert; three more are
// satellite maps of Kamëz from an unrelated news item (scenes 235 and 236, up to 497.9) and are dropped
// too. Keeping them all would read 392.3 / 174.5 / 172.5. Most splits score a ring of +75 or more, but
// ten presenter or interviewee splits around 12:00 (scenes 204 to 207) and at 13:55 (scene 253) score
// +38 to +74, as low as some clean views (up to +54), so the sheet decides. Its stream runs from the
// morning gathering at the Education Ministry to about 17:48 broadcast time (09:44 to 17:48), with no
// evening footage: 27 of the 354 fall before 12:00, 117 between 12:00 and 14:00, 16 between 14:00 and
// 16:00 and 194 after 16:00. Its top ten are full-screen daylight views: seven of the crowd on the
// boulevard outside the PM's office at 17:44 to 17:48 (scenes 433 to 435), two of the police line at
// the Education Ministry at 11:16 and 11:33 (scenes 163 and 197) and one of the march at 13:21 (scene 244).
// Day 143 kept 1456 of 2138 retained (3914 counted), single views only (top-10 peak avg 615.0, mean
// 262.7, median 231.4). 682 are blue-framed splits (the street beside a reporter, an interviewee, a
// studio presenter or guest, or two street angles); keeping them all would read 615.0 / 234.0 / 199.7.
// Most splits score a ring of +75 or more, but the morning splits beside a reporter or two speakers
// with megaphones (scenes 3, 14 and 19) score +23.6 to +51, as high as two clean street views under a
// pale sky and tear gas (scenes 126 and 191, up to +26.8), so the sheet decides. Its stream runs from
// about 10:24 to 20:59 broadcast time: 353 of the 1456 fall before 12:00, 431 between 12:00 and 14:00,
// 192 between 14:00 and 16:00, 314 between 16:00 and 18:00, 163 between 18:00 and 20:00 and three after.
// Its top ten are full-screen daylight views of the lecturers' march on the boulevard near the PM's
// office between 11:38 and 12:12 (scenes 32, 41, 43 and 44), the 749.9 raw headline peak among them;
// it is the highest peak index since day 35, on a sunny, unobstructed daytime view.
// Day 144 kept 216 of 620 retained (2904 counted), single views only (top-10 peak avg 294.1, mean
// 155.2, median 133.6). 404 are blue-framed splits (the street beside a reporter, an interviewee, a
// studio presenter or guest, Rama, Berisha's press conference or a document), all scoring a ring of +84
// or more except a studio split (scene 49, +28 to +34) and two splits beside a reporter (scene 194, +23
// and +32); keeping them all would read 302.2 / 156.6 / 145.1. Its stream runs from about 09:59 to 17:45
// broadcast time, so the evening at the PM's office is not in it: 17 of the 216 fall before 12:00, 135
// between 12:00 and 14:00, 35 between 14:00 and 16:00 and 29 after. Its top ten are full-screen daylight
// views of the march on the boulevard between 12:36 and 14:47 (scenes 210, 219 and 225), the 346.1 raw
// headline peak among them.
// Day 145 arrived as two successive streams of one day (protesta_145.1, xWo_QXUGe5o, about 10:19 to
// 16:46 broadcast time; protesta_145.2, 7qbFOG8d12c, about 17:06 to 20:41); the parts are never summed.
// Stored values come from part 145.2, which kept 211 of 392 retained (1363 counted), single views only
// (top-10 peak avg 224.5, mean 188.6, median 196.8). 181 are blue-framed splits (the street beside the
// Parliament chamber, a studio presenter or guest, or news from other countries), all scoring a ring of
// +86 or more against at most +10 for the clean views; keeping them would read 261.1 / 161.6 / 162.1.
// Its top ten are full-screen night views of the crowd on the boulevard outside the PM's office between
// 18:46 and 19:37 (scenes 83 to 126); 187 of the 211 fall after 19:00. Part 145.1 covers the Parliament
// gathering and the march, but the broadcast ran it almost entirely as a split with the chamber: it kept
// 73 of 670 (2518 counted) after dropping 576 splits and 21 full-screen shots of the chamber itself, for
// 195.8 / 147.2 / 145.7, lower on every measure. Both raw headline peaks (345.2 and 328.7) are splits
// beside a crowd-and-police panel captioned about Serbia.
// Day 146 arrived as two streams of one day (SYRI daytime, wB7Pi4kLzQw, about 11:09 to 17:52 broadcast
// time with its first hour skipped; News24 evening, KCbC3_DHAAc, about 19:02 to 20:38); the parts are
// never summed. Stored values come from the SYRI stream, which kept 52 of 478 retained (2554 counted),
// single views only (top-10 peak avg 226.9, mean 156.2, median 140.4). 423 are blue-framed splits (the
// street beside a reporter, an interviewee, Berisha's press conference, Rama, a document or the studio),
// all scoring a ring of +46 or more against +30 or less for the single views. Three more are dropped by
// the sheet: a full-screen press conference (scene 38, +44) and two frames of a rainy crowd under
// umbrellas inside a sunny broadcast (scene 47, 13:44), archive footage that carries the 333.6 raw
// headline peak; keeping scene 47 would lift the peak to 239.5, and keeping all would read 261.9 / 139.2
// / 131.1. Retention is thin and 42 of the 52 fall before 13:15, in the morning gathering outside the
// PM's office. The News24 stream kept none: its 19 retained frames are all splits of the night street
// beside daylight inserts (among them the 1220.6 raw maximum) or NBA footage.
// Day 147 kept 1028 of 1574 retained (6171 counted), single views only (top-10 peak avg 762.7, mean
// 227.6, median 171.4). 533 are blue-framed splits (the street beside a reporter, an interviewee or a
// studio presenter), all scoring a ring of +56 or more against +48 or less for the single views. 13
// more, before the live coverage starts (scenes 272 to 318), are dropped by the sheet: recaps of earlier
// days (the medical students outside the PM's office, the overturned dialogue chairs), a CNN interview
// carrying a Tuesday bug and the 1298.8 raw maximum, an aerial insert of a red-and-white crowd that the
// research file also withholds; keeping all would read 822.6 / 216.0 / 167.0. The top ten all come from
// one long boulevard shot at about 15:07. Retained frames run from about 12:36 to 19:06; the last three
// hours of the stream keep none.
// Day 148 kept 767 of 1385 retained (2817 counted, the stream's first four hours skipped by request),
// single views only (top-10 peak avg 430.2, mean 277.7, median 286.6). 602 are blue-framed splits (the
// street beside a reporter, an interviewee or the studio), all scoring a ring of +54 or more; three
// blue-lit street views in scenes 141 and 143 score +54 to +59 and are kept by the sheet. 16 more, in
// the first scenes (10 to 62), are dropped by the sheet: the inserts on Saturday's injured journalist,
// carrying the 530.7 raw maximum the research file also withholds, and studio splits; keeping all would
// read 460.1 / 244.2 / 237.7. The top ten come from the boulevard outside the PM's office between about
// 15:41 and 16:06. Retained frames run from about 14:39 to 18:30, where the stream ends.
// Day 149 kept 173 of 324 retained (2384 counted, the stream's first two and a half hours skipped by
// request), single views only (top-10 peak avg 201.8, mean 139.4, median 133.4). 151 are blue-framed
// splits (the street beside the studio, a reporter, an interviewee or a guest), all scoring a ring of
// +85 or more against +7 or less for the single views; among them, in scenes 26 to 59, the splits with
// news of the protests in Serbia that carry the 1851.4 raw maximum the research file also withholds.
// Keeping all would read 716.0 / 149.1 / 124.6. The top ten are full-screen night views of the crowd on
// the boulevard between about 17:12 and 17:30. Retained frames run from about 15:38 to 17:31; the last
// two and a half hours of the stream keep none.
// Day 150 kept 21 of 50 retained (2847 counted), single views only (top-10 peak avg 147.9, mean 126.3,
// median 113.0); retention is unusually thin. 18 are the opening news bulletin (scenes 3 to 32): footage
// of earlier nights and clashes, Council of Europe graphics and the Serbian crowds carrying the 489.0
// raw maximum the research file also withholds. 11 are blue-framed splits (scenes 134 to 141 and 162),
// all scoring a ring of +88 or more against +14 or less for the single views. Keeping all would read
// 231.4 / 147.4 / 139.1. The kept frames are the gathering at the Education Ministry at about 14:59 and
// the daylight march on the boulevard between about 16:20 and 16:33, which holds the top ten; the last
// two and a half hours of the stream keep none.
// Day 151 kept 113 of 139 retained (3322 counted, the stream's first twenty minutes and last hour and a
// half skipped by request), single views only (top-10 peak avg 171.9, mean 131.0, median 126.8). 18 are
// Rama's video message beside the march (scene 3) and 8 more are blue-framed (a transition graphic in
// scene 1 and news composites in scenes 161 to 233, among them the 191.2 raw maximum the research file
// also withholds), all scoring a ring of +93 or more against +10 or less for the single views. Keeping
// all would read 174.7 / 129.1 / 123.8. Every kept frame comes from one daylight march on Rruga e
// Elbasanit between about 13:01 and 13:19; the remaining six hours of the stream keep none.
// Day 152 has no figure. It arrived as two News24 streams of one day (protesta_152.1, tZ_zfYKxZqA,
// about 13:31 to 15:53 broadcast time; protesta_152.2, JHnMplIQx7Y, about 17:05 to 19:02), never
// summed, 2321 frames counted. The first keeps one retained frame, the 291.3 raw maximum the research
// file also withholds: a dense daytime crowd under flags in the opening news bulletin (00:00:30),
// footage of unverified date on a day the reports describe as small and calm. Dropped by the sheet, it
// leaves none. The second keeps none: its highest frame (91.9 raw, 00:52:21) is a clean full-screen
// night view of the gathering on the boulevard, below the 100-person threshold. The blank follows days
// 128 and 131: a crowd too small or too thinly filmed to reach the threshold, not a measured zero.
// Day 153 has no figure and, for the first time, no stream: the research pass found no date-verified
// street broadcast for Friday (News24, SYRI, A2, Euronews, ABC, Ora, Top Channel and others checked),
// so nothing was counted and its source is the Euronews Albania report of the day, not a broadcast.
// Missing, not zero.
// Day 154 kept 819 of 1321 retained (2654 counted, the stream's first hour skipped by request; top-10
// peak avg 613.8, mean 289.2, median 257.7): 639 single views and, by the user's call, 180 blue-framed
// splits of two gatherings held at the same time, the Education Ministry beside the boulevard outside
// the PM's office (scenes 1, 2 and 4, about 13:01 to 13:27, each panel labelled with its place). The
// whole-frame count of such a split already adds both panels, so it stands as the combined visible
// crowd of the two places; it carries the 627.8 raw maximum the research file reads the same way, and
// the top ten all come from these splits. The other 502 splits stay out, all scoring a ring of +87 or
// more against +40 or less for the single views: after the opposition group reaches the ministry
// they show one crowd from two angles, or the street beside a reporter, an interviewee or the studio.
// Single views only would read 511.7 / 242.9 / 221.9 (the crowd outside the ministry at about 13:56 to
// 14:10); keeping every split would read 613.8 / 294.2 / 288.2. Kept frames run from about 13:01 to
// 17:19; the stream ends at about 18:05, before the evening return outside the PM's office.
// Day 155 kept all 50 retained (1137 counted), single views only (top-10 peak avg 124.2, mean 111.2,
// median 109.6); retention is unusually thin and, as on day 151, the stream is only 360p. Every
// retained frame is a clean full-screen view of the night march toward the PM's office (a ring of +7
// or less), so none is dropped and the figures match the research file's retained mean and median.
// All come from the opening of the stream (00:00:36 to 00:11:34, about 16:47 to 16:58 on the nominal
// broadcast clock), the top ten from 00:08:04 to 00:10:24; the remaining two hours (a reporter
// interview, umbrellas over the crowd, a News24 holding card) keep none.
// Day 156 has no figure. It arrived as two News24 streams of one day (protesta_156.1, CYNG1cLyvqI,
// the campus march, about 12:04 to 13:25 broadcast time; protesta_156.2, _bZTeRbIk4Q, the Minuta e
// parë news programme, about 13:47 to 15:53), never summed, 1819 frames counted. The first keeps no
// retained frame: its highest (57.4 raw, 00:27:04) is a clean full-screen daylight view of the march,
// below the 100-person threshold because the camera walks inside the march and takes in only the
// students nearest to it, and the next (55.8, 01:39:08) is unrelated funeral coverage. The
// second keeps two, 125.1 (02:19:35) and 117.5 (01:56:40), both blue-framed splits (a ring of +100 and
// +98) that set the daylight street beside night footage of an earlier date, crowds and police in tear
// gas; the research file withholds them too. Dropped by the sheet, they leave none; keeping them would
// read 121.3 / 121.3 / 121.3. Both streams end before 16:00, so the evening outside the PM's office
// (the six taken to police, the burned effigies) is not in them. Missing, not zero.
// Day 157 has no figure. It arrived as two News24 streams of one day (protesta_157.1, 7FDjD8gjhYI,
// the campus march, about 11:08 to 13:20 broadcast time; protesta_157.2, XA6QGcn2b6c, the Minuta e
// parë news programme, about 13:30 to 15:48), never summed, 2393 frames counted. Neither keeps a
// retained frame. The first's highest (50.4 raw, 01:17:59) is a clean full-screen view of the march in
// the rain; the second's (53.3, 01:42:04) belongs to another news segment, an unrelated outdoor
// gathering, and the research file withholds it too. Both streams end before 16:00, so the evening
// outside the PM's office (the disputed fines) is not in them. Missing, not zero.
// Day 158 arrived as three streams of one day, never summed: News24 daytime (protesta_158.1,
// V_sUo6QvtRY, about 13:54 to 15:45 broadcast time), News24 evening (protesta_158.2, XMM1902iFUs, about
// 17:37 to 18:58) and SYRI daytime (protesta_158.3, kWlZMjj-CSs, about 13:05 to 16:22). The SYRI run
// finished at 10:21 on 5 November, after the research file, whose model section covers only the two
// News24 parts. Stored values come from the SYRI stream, which kept 79 of 178 retained (1752 counted),
// single views only (top-10 peak avg 178.5, mean 132.6, median 131.4). The 99 dropped are blue-framed
// splits of the march beside Commissioner Marta Kos and the European Parliament hearing (a ring of +43
// to +63). SYRI's permanent blue lower band lifts its clean views to +43 as well, so the sheet, not the
// ring, drew the line (scene 54, between 01:06:17 and 01:06:24); keeping every split would read
// 192.2 / 134.3 / 131.9. Kept frames run from about 13:27 to 14:12 and the top ten from 13:49 to
// 14:12, the daytime campus march. Part 158.1 shows the same march, mostly as a split beside the
// hearing or the studio (a ring of +72 or more): it keeps 11 of 217 (955 counted), all full-screen
// street views, for 127.6 / 125.2 / 121.0, lower on every measure. The research file's checked
// full-screen 175.6 (00:31:08, about 14:25) is among them; its 190.3 raw maximum is a split beside the
// hearing. Part 158.2 keeps none: its 68.3 raw high is night protesters beside a studio guest, so the
// evening outside the PM's office (the van confrontation, the pepper spray) is not in the figure.
// Day 159 has no figure. It arrived as one News24 stream, the evening broadcast (protesta_159.1,
// 0o6Pa9XYjYg, analysed from 00:20:00 to 01:11:18 after the usual 20-minute opening skip, about 17:55
// to 18:47 broadcast time), 449 frames counted. All 23 retained frames are blue-framed splits (a ring
// of +72 to +99): a studio guest in front of a large crowd photograph beside the night gathering
// outside the PM's office, and one three-panel studio shot. The research file withholds them too and
// calls the 209.8 raw maximum (00:23:24) contaminated by the backdrop. Dropped by the sheet, they
// leave none; keeping them would read 195.3 / 180.4 / 185.5. The highest clean full-screen view is
// 43.5 raw (00:45:11), the gathering on the boulevard, below the 100-person threshold. The counted
// stream does not cover the daytime (the constitutional filing, the group outside SPAK). Missing, not zero.
// Day 160 had no livestream: the research pass found only two short edited clips of the Friday
// evening outside the PM's office, never summed, 46 frames counted, each analysed whole with no opening
// skip. Stored values come from the Top News clip (protesta_160.2, lgTtX1EBh4I, 71 seconds, published
// at 22:33), which kept all 4 retained frames (15 counted), single views only (top-10 peak avg 117.3,
// mean 117.3, median 120.8); retention is the thinnest of any day with a figure. With fewer than ten
// frames the top-10 average is the mean of all four, so the median sits above both. All four are clean
// full-screen night views of the gathering on the boulevard outside the PM's office (scenes 1, 3, 4 and
// 7, a ring of -25 to -30), so none is dropped; they carry the 127.5 raw maximum the research file
// reports. The clip's closing shots of Rama at his laptop (the online channel) count near zero. The
// Euronews clip (protesta_160.1, q39j1iEovsA, 3 min 29 s, published at 19:17) keeps none: every frame
// is a reporter in front of the gathering, its 33.2 raw high (00:03:06) among them. The first figure
// taken from a short edited clip rather than a stream; the note says so.
// Day 161 kept 1273 of 1726 retained (3430 counted, the whole stream with no opening skip; top-10 peak
// avg 381.1, mean 184.8, median 180.9). The run finished at 21:39, after the first research file; its
// refresh of 9 November reports the same run (the 441.7 raw maximum, 1726 retained frames at 179.4 /
// 177.8). By the user's call, the day keeps the blue-framed splits whose second panel cannot
// double the crowd: 604 with a reporter or interviewee on the street beside it (their whole-frame count
// adds those few people), 10 of the Education Ministry beside the boulevard, each panel labelled with its
// place (about 14:09 to 14:11), and 8 whose second panel shows a roof, a building or an empty street. It
// drops 435 where two street cameras show the same gathering (the Democratic Party supporters outside
// their headquarters, the front line at the ministry and outside the PM's office, the police lines at
// night) and 18 with a studio panel; no panel was found to carry footage from another day. Clean
// full-screen views alone (651) would read 351.7 / 182.1 / 179.0; keeping every split would read
// 381.1 / 179.4 / 177.8. Two night scenes lit by blue police lights (145 and 198) lift clean views to a
// ring of +47, overlapping the opening splits of scene 1 (+45 and +48), so the sheet, not the ring, drew
// the line. The 441.7 raw maximum is a clean full-screen view of the Democratic Party supporters' march
// towards the Education Ministry (about 14:23) and heads the top ten; five more are reporter splits of
// the crowd outside the ministry (about 14:51 to 15:13), the rest clean views of the boulevard (about
// 13:27), the same march (about 14:20) and the march after the clashes at the ministry (about 16:27).
// Kept frames run from about 12:58 to 18:47 broadcast time. 37 kept frames in ten evening scenes show
// mostly police lines and vans in front of the gathering; without them the mean and median would read
// 186.7 / 182.6. The stream ends at about 19:18, before the evening regrouping outside the PM's office.
// Day 162 has no figure and no livestream: as on day 160, the research pass found only two short
// News24 clips of the Sunday evening outside the PM's office, never summed, 74 frames counted, each
// analysed whole with no opening skip; neither keeps a retained frame. The highest clean full-screen
// view is 43.3 raw (protesta_162.1, gsk3j5LZeFk, 3 min 29 s, at 00:01:43), the gathering under
// umbrellas on the wet boulevard. The second clip's 51.2 raw maximum (protesta_162.2, Sublzah1_5I,
// 4 min 56 s, at 00:01:21) is a blue-framed split of a reporter beside the crowd, which the research
// file also withholds. Both stay below the 100-person threshold. Missing, not zero.
// Day 163 has no figure. It arrived as one News24 stream, the evening broadcast (protesta_163,
// 2mKHGVcPGds, analysed whole from 00:00:00 to 01:03:52 with no opening skip), 546 frames counted;
// none reaches the 100-person threshold, so nothing is retained. The 50.9 raw maximum (00:51:57) is a
// clean full-screen view of the small gathering on the boulevard, visually checked by the research
// file. Missing, not zero.
// Day 164 has no figure. It arrived as one News24 stream, the evening broadcast (protesta_164,
// o_Xn6G8Qba4, analysed whole from 00:00:00 to 00:50:27 with no opening skip), 454 frames counted;
// none reaches the 100-person threshold, so nothing is retained. The run finished at 10:36 on
// 11 November, after the research file (10:22) called it pending. The 43.7 raw maximum (00:31:29) is a
// clean full-screen night view of the small gathering outside the PM's office. Missing, not zero.
// Day 165 arrived as two live streams of one day, never summed: News24 (protesta_165, BM70nN4PR9k,
// analysed whole from 00:00:00 to 03:08:16 with no opening skip, about 16:43 to 19:52 broadcast time)
// and a short SYRI clip (protesta_165.1, tSVayeDk2_M, 3 min 44 s, from about 19:23). Stored values come
// from the News24 stream, which kept 209 of 221 retained (1657 counted; top-10 peak avg 173.4, mean
// 134.0, median 135.5). At the user's request, as on day 161, the day keeps the blue-framed splits
// whose second panel cannot bring in people from elsewhere or double the crowd: 14 of a reporter and
// interviewee on the street beside the march (scene 1) and 3 of a police truck beside it (scene 2). It
// drops 11 of the evening gathering beside recorded footage (scenes 34, 39, 40, 51, 72 and 73: the
// daytime rally at the ministry and other news items, most marked "Lajme"), whose second panel adds
// other crowds, and one with a second street camera on the boulevard (scene 37). The 11 hold the three
// highest frames: 403.6 and 323.0 (02:24:30 and 02:24:37, about 19:08), beside daylight crowds in
// undated footage, and 226.4 (02:27:39), beside a party assembly audience; the research file withholds
// the 403.6 too. Clean full-screen views alone (192) would read 173.4 / 134.2 / 135.0; keeping every
// split would read 217.3 / 136.2 / 134.5. Here the ring separated them: clean views reach +12 at most
// (scene 29, under a white ticker), splits start at +16 (the street and two-camera splits +16 to +36,
// the news splits +64 to +94). Most of the stream after about 17:30 runs split (1059 frames with a ring
// above +40). The 517 frames of three studio debates (scenes 10, 26 and 28, about 17:35 to 18:43) show
// the gathering in the middle panel of three and never reach the threshold (76.3 raw at most), so no
// split rule brings them in. Kept frames run from about 16:43 to 19:03 and the top ten from 16:45 to
// 17:05, all clean views of the march from the Education Ministry to the PM's office. The stream starts
// at about 16:43, well after the rally at the ministry was called (14:00), so most of the afternoon
// there and the faculty mobilisation are not in the figure. The SYRI clip keeps all 5 retained
// (32 counted), clean full-screen night views of the gathering outside the PM's office under SYRI's
// blue lower band (+22 to +26), for 102.6 / 102.6 / 100.9, lower on every measure; its run finished at
// 01:08 on 12 November, after the first research file (00:32). The refresh of 14 November covers it
// and reports the same 106.0 raw maximum (00:01:46), a full-frame night view, not a split.
// Day 166 has no figure and, for the first time, a recording that was not counted. The research pass
// selected one News24 programme (zBlvFfArb3o, 01:10:08, released at 17:36), a studio programme that
// shows the night gathering outside the PM's office in a panel beside a studio guest. Three preview
// stills were checked (00:01:00, 00:30:00 and 01:05:00) and no crowd-model run was made; the user
// judged the gathering it shows to be below the 100-person threshold. That is a visual judgement, not a
// model maximum, so the note says only that no count was made. Missing, not zero.
// Day 167 has no figure. It arrived as one News24 stream, the evening broadcast (protesta_167,
// iZxH83kzdes, 01:02:17, released at 17:34, analysed from 00:30:00 by request), a mixed studio and
// street programme. The run was stopped at the user's request after 258 of 308 frames (00:30:01 to
// 00:57:09), when a broken seek in the source made every frame decode from the start, so 00:57:09 to
// 01:02:17 was never counted. None of the 258 reaches the 100-person threshold, but that is no
// ceiling: the 39.8 raw high (00:32:32) is a studio guest in front of protest footage on the video
// wall, and the later street views share the screen with the studio. Three short clips of Friday's
// gathering, never summed, were counted on their street regions only, with studio intervals cut:
// protesta_167.1 (Euronews, rN4B6XnbAic, 29 frames, 43.4 raw at most), protesta_167.2 (Euronews,
// jh_8FKb8Weg, 28 frames, 39.1) and protesta_167.3 (News24, qyoRnNPwjJc, 30 frames, 31.8); none keeps
// a retained frame. The first clip's title asks whether there was a clash outside the PM's office and
// the second's mentions more than 200 fines; neither was checked against the speech, so the note
// reports neither. Missing, not zero.
// Day 168 arrived as one News24 stream (protesta_168, VrE2yx6sM6I, 04:51:20, released at 14:38,
// analysed from 00:20:00 to 04:51:20, about 14:58 to 19:29 broadcast time), 2382 frames counted and
// 623 retained; the run finished at 21:39, before the research file (21:55). At the user's request
// the day keeps every split whose second panel cannot double the crowd or bring in other crowds, the
// day-161 rule widened to studio panels: 603 kept (top-10 peak avg 264.8, mean 133.9, median 123.4).
// They are 316 clean full-screen views, 260 studio splits (the evening gathering in a panel beside the
// presenters, 258 of them from about 17:06 to 18:57 with rings of +138 to +159, and two daytime ones in
// a cyan studio at +26 and +35), 12 of a reporter on the street beside the afternoon crowd (scenes 6
// and 7), 11 of a street interview beside the evening gathering (scene 107) and 4 whose second panel
// shows one protester, with a placard or writing on a wall (scenes 6 and 10). It drops 17 where a
// second street camera shows the edge of the same gathering (scenes 6, 11 and 19), one promotional
// graphic over crowd footage (scene 23, 01:22:50) and two frames of a social-media post with photos of
// an indoor audience shown full screen (scene 42, 241.0 and 220.4, about 17:16), which the ring cannot
// flag (+2). The studio splits are why the mean and median sit low: the crowd fills only part of the
// screen, so they count 118.0 on average (151.2 at most). Without them (the day-161 rule as on days
// 161 and 165) the day would read 264.8 / 146.0 / 135.8; clean full-screen views alone 264.8 / 148.0 /
// 138.1; every retained frame 264.8 / 134.1 / 123.7. Four clean views were kept by sight above a ring
// of +10 (scene 23 at +19 to +45 under a bright sky, scene 25 at +10). The ten highest frames are all
// clean wide daylight views of the march in the rain, about 16:09 to 16:11, headed by the 284.2 raw
// maximum (01:31:00). Kept frames run from about 15:12 to 19:00, 401 of the 603 after about 17:00. The
// analysed window starts after the rally at the ministry began (14:00), so its first hour and the
// morning in Manëz are not in the figure.
// Day 169 has no figure. It arrived as one News24 stream, a short evening programme (protesta_169,
// xbeWpJq-Ym0, 00:31:37, released at 19:00, analysed whole from 00:00:00 with no opening skip), not
// the whole evening: 286 frames counted and 9 retained; the run finished at 09:05 on 16 November,
// before the research file (09:34). All nine are blue-framed splits (rings +83 to +98) with the
// gathering outside the PM's office in the narrower panel and recorded footage in the wider one. Eight
// bring in other crowds: night protests with flamingo cut-outs (00:00:22, 00:17:28 and 00:18:10),
// daytime protest crowds (00:17:00, 00:18:31, 00:18:58 and the 321.0 raw maximum at 00:17:35) and the
// Socialist Party Assembly audience (00:14:46). The ninth (189.9, 00:27:26) passes the day-168 rule on
// paper, since its second panel, a foreign news item on digging, shows no people, but the model finds
// 177.2 of its count in that panel's soil and leaves. Summed from the stored density maps, the
// gathering's panel holds 10.4 to 19.1 of each count and the other panel 86.3 to 302.5; a part-screen
// panel undercounts, so that is a diagnostic, not a ceiling. Keeping all nine (fewer than ten, so the
// peak is their mean) would read 163.9 / 163.9 / 143.3. The 96 clean full-screen frames, all in scene
// 4 (00:02:46 to 00:13:51), are live street interviews with the gathering behind, 31.4 raw at most
// (00:10:07). Missing, not zero.
// Day 170 arrived as one News24 stream (protesta_170, kSwTTbA5zjc, 01:15:20, released at 19:16,
// analysed whole from 00:00:00 with no opening skip, about 19:17 to 20:32 broadcast time), 648 frames
// counted and 28 retained; the run finished at 21:49, before the research file (22:02). All 28 are
// clean full-screen street views (rings -40 to +9), so nothing is dropped (top-10 peak avg 139.0,
// mean 117.5, median 109.4). They come from two scenes: 14 from scene 1 (about 19:17 and 19:20 to
// 19:22), the confrontation on the boulevard outside the PM's office, and 14 from scene 3 (about 20:00
// to 20:02), the gathering on the pavement with police mostly behind it. Eight of the ten highest,
// headed by the 166.4 raw maximum (00:03:52), are from scene 1, where riot police and a police line
// make up a large share of the people in view. The model does not tell officers from protesters, and
// as on day 161 the police-heavy frames stay in: scene 3 alone would read 108.6 / 106.6 / 104.7, scene
// 1 alone 138.2 / 128.5 / 129.0.
// Day 171 has no figure. It arrived as one News24 stream (protesta_171, bB9ZkcAVvUA, 00:55:21,
// released at 19:43, analysed whole from 00:00:00 with no opening skip, about 19:44 to 20:39
// broadcast time), 476 frames counted and 1 retained; the run finished at 21:21, before the research
// file (21:49). The one retained frame, the 109.1 raw maximum (00:01:25, about 19:45; the two
// checkpoints read 114.4 and 103.7), is a clean full-screen night street view (ring -34) of the
// confrontation on the boulevard outside the PM's office, riot police and officers in caps on the
// left and along the back, protesters on the right and in front; the research file calls the 109.1
// no protester-only count. The clean-frame rule would let it stand alone as the day's figure (109.1 /
// 109.1 / 109.1, 2.11 on the index, below every peak but day 132's), one frame against the four of
// day 160, the thinnest day with a figure. At the user's call (17 November) one retained frame is too
// thin to carry a day, so the day stays blank. The next highest frame, 95.5 raw (00:01:32), is the
// same scene seven seconds later; the other 474 stay at 90.8 or below. The stream starts at about
// 19:44, after the first reports of the push and the custody (News24 at 18:26, Euronews Albania at
// 18:42), so the opening of the gathering is not in it either. Missing, not zero.
// Day 172 arrived as one News24 livestream (protesta_172, L_Hn-ZgryLQ, 04:22:07, released at 16:02,
// captured live from the start through about 20:24 and analysed whole from 00:00:00 with no opening
// skip), 2,274 frames counted and 121 retained; the run finished at 22:08, before the research file
// (07:55 on 19 November). All 121 are blue-framed splits from the broadcast of the 2027 budget debate
// (rings +49 to +71, below the usual split range, so checked on the sheets), and the day-168 rule
// decides between them by the second panel. It keeps 87 in which the protest fills the wide panel
// beside one speaker at Parliament's lectern (scene 2, 00:08:12 to 00:10:18, 18 frames; scene 3,
// 00:18:39 to 00:27:52, 38; scene 57, 02:00:56 to 02:05:36, 31): summed from the stored density maps,
// the speaker's panel holds 0.0 to 2.2 of each count. It drops 16 in the same scenes whose second
// panel is the chamber full of MPs (18.4 to 27.6 of each count there) and the 18 frames of the other
// 15 scenes, where the protest sits in the narrow panel (6.2 to 44.5) beside the chamber (68.2 to
// 119.4; scene 63 pairs two crowd views). That gives top-10 peak avg 163.2, mean 129.8, median 132.6;
// keeping all 121 would read 168.5 / 128.6 / 129.0, the chamber splits alone 153.5 / 135.2 / 125.0.
// The ten highest are all from scene 3 (about 16:20 to 16:22, the march by Parliament in daylight),
// headed by 170.5 raw (00:19:35); the 184.4 raw maximum (00:18:32) is a chamber split. Kept frames run
// from about 16:10 to 18:08. A part-screen panel counts low, as the studio splits did on day 168.
// Later in the evening the gathering passes the threshold only beside the chamber (scenes 63 to 81,
// about 19:08 to 19:16) or not at all; the stop in Skanderbeg Square and the close outside Parliament
// came after the capture ended.
// Day 173 has no figure. It arrived as two News24 streams: the evening broadcast from the PM's office
// (protesta_173.1, poR1omtx6aE, 01:21:59, broadcast start 17:33, analysed from 00:08:35 to 01:15:20,
// the left street camera cropped where a studio panel shares the screen) and Prime News24 from 21:00
// (protesta_173.2, Q8nSAI-TPwk, the first 40 minutes, street footage only); 469 and 186 frames counted
// (407 and 165 of them cropped), none reaching 100. The runs finished at 22:28 and 22:45, before the
// research file (23:05). The highs are 71.5 raw (173.1, 00:53:11, a full street frame with police and
// protesters) and 71.0 (173.2, 00:00:29, the opening wide outdoor shot, which may be replayed footage);
// the research file warns that the cropped panels cover different parts of the scene, that police may
// add to the counts and that the two broadcasts are not to be added up. Missing, not zero.
// Day 174 has no figure. It arrived as two News24 streams: the evening broadcast from the PM's office
// and the march (protesta_174.1, Vwf_5_zg1us, 01:52:39, broadcast start 17:36, analysed from 00:50:00
// to 01:35:00) and a later News24 programme with a street inset (protesta_174.2, ZZ25ppWxFVo, 01:13:43,
// broadcast start 19:32, the first 35 minutes, every frame cropped to the street); 303 and 243 frames
// counted (200 and 243 of them cropped). The runs finished at 22:10 and 22:17, before the research
// file (22:26). Only three frames reach 100, all in scene 2 of 174.1 and seven seconds apart (00:56:03,
// 00:56:10 and 00:56:17, 101.2, 120.5 and 102.7 raw): one clean full-width night view of the crowd on
// the pavement beside the boulevard (rings -34 to -41), riot police along the road behind it. The
// scene's other 87 frames stay at 99.1 or below, and 174.2 tops out at 53.3 (00:12:00, the street
// inset during the march). The clean-frame rule would give 108.1 / 108.1 / 102.7 (2.09 / 2.09 / 1.99
// on the index). Three samples of one shot sit between day 171's single frame, which the user ruled
// too thin on 17 November, and the four frames that carry days 132 and 160. It was proposed blank,
// with that figure as the alternative, and committed blank on 21 November. Missing, not zero.
// Day 175 arrived as one News24 stream (protesta_175.2, WlC5A3tQX80, 05:00:51, broadcast start
// 14:26:56), analysed from 00:00:00 to 05:00:00 over the street regions chosen at launch: full-width
// outdoor views, and the street panel alone where the layout splits, with ad slates, studio shots and
// layout transitions left out. The morning studio programme (PB2UnuUNmv0) was not counted. The research
// file (22:22) carries no figure, because the source had failed a decode check; the rerun on the
// repaired local copy finished at 03:43 on 22 November, after it, as on day 121. 2,395 frames counted
// (947 of them cropped to a street panel) and 273 retained. Four retained frames are blue-framed splits
// inside regions marked full-width and are dropped: 01:51:42 and 01:51:49 (the march beside the studio
// presenter, 126.2 and 124.8 raw) and 02:19:59 and 02:20:06 (a reporter or a second street view beside
// the march, 108.8 and 107.8). Their top and side borders score +92 to +94 blue minus red, every other
// retained frame +33 or below. That leaves 269 clean street views, two of them the cropped centre panel
// (scene 47, 02:36) (top-10 peak avg 230.4, mean 137.6, median 128.4); keeping all 273 would read
// 230.4 / 137.3 / 128.4, the same stored values. The ten highest, headed by 256.4 raw (01:25:17), are
// daylight views from scenes 35 and 37 (about 15:33 to 15:41, the gathering before the march, outside
// the Education Ministry by its timing) and scene 40 (about 15:52 to 16:03, the march setting off, with
// Rruga Mine Peza on screen at its end). Kept frames run from about 14:30 to about 17:37. The six of
// scene 3 (about 14:35, 101.6 to 109.3 raw) show mostly the police cordon outside the ministry and stay
// in, as on days 161 and 170; without them the figure would read 230.4 / 138.4 / 129.2. Nothing later
// in the broadcast (to about 19:27) reaches 100. Clock times are approximate: the repaired copy runs 31
// seconds shorter than the source.
// Day 176 has no figure and, as on day 153, no stream: the research pass (cutoff 22:08) found no
// date-verified street broadcast for Sunday (News24, SYRI and Ora News checked), and neither did a
// recheck of the live archives of News24, SYRI, Ora News, A2 CNN, Euronews Albania, Panorama TV, Top
// Channel, RTV Klan and ABC News at about 00:30 on 23 November. The News24 and Euronews Albania lives
// about the protest since Saturday's stream are studio or talk programmes (QAv0RKAvQiU and
// uW5x-BQIoaM by their thumbnails, 9FBNftwv-ro by its title). Panorama TV's 3:28:59 march stream
// (07J8ol-0zNA) is Saturday's by its thumbnails, in daylight on Rruga Mine Peza, Rruga e Kavajës and
// Myslym Shyri, the route of the day 175 file. Sunday's street footage is in a 2:08 News24 clip
// uploaded on Sunday (mg7-AxdnChQ) and the News24 bulletin at 19:00 (x1TBwwNyous). A2 CNN's 15-hour
// recording of its whole Sunday programme (aGSMm0MJfyM) was not opened. Nothing was counted, and the
// source is the Ora News report of the day. Missing, not zero.
// Day 177 has no figure. It arrived as one News24 stream (protesta_177, iw7RzDE2s20, 02:27:44,
// broadcast start 17:35:06), analysed whole; 1,305 frames counted and 12 retained, the run finished at
// 06:37 on 24 November, before the research file (08:32). Eight of the 12 are blue-framed splits
// (rings +63 to +69) pairing the Tirana street view with an unrelated crowd: a Serbia rally (329.8 and
// 148.8 raw), the COP31 conference hall (327.9 and 273.2), an indoor audience beside a studio guest
// (119.6 and 134.0), a march abroad (105.1) and a book launch (122.4). The four clean ones are one
// full-width night view of the gathering outside the PM's office with riot police behind it, scene 68,
// 00:49:15 to 00:49:36 (105.9, 129.3, 115.2 and 115.6 raw; rings -32 to +1). The clean-frame rule
// would give 116.5 / 116.5 / 115.4 (2.26 / 2.26 / 2.23 on the index). Four samples of one 21-second
// shot sit with day 174's three, which was committed blank, rather than day 160's four, which came
// from four scenes. Proposed blank, with that figure as the alternative. Missing, not zero.
// Day 178 has no figure. It arrived as one News24 stream (protesta_178, 70WmiZMYOvs, 01:11:01,
// broadcast start 17:36:52), analysed whole; 674 frames counted and 8 retained, the run finished at
// 08:54 on 25 November, before the research file (09:11). One of the 8 is a blue-framed split (01:08:30,
// 101.2 raw, ring +79): the street beside a studio guest and the presenter. The seven clean ones are one
// full-width night view of the gathering outside the PM's office with riot police behind it, scene 197,
// 01:09:05 to 01:10:08 (128.0, 108.5, 114.8, 129.6, 113.2, 122.5 and 108.8 raw; rings -40 to -5). The
// clean-frame rule would give 117.9 / 117.9 / 114.8 (2.28 / 2.28 / 2.22 on the index). One scene of
// about a minute, like day 177's four frames, committed blank. Proposed blank, with that figure as the
// alternative. Missing, not zero.
// Day 179 has no figure. It arrived as one News24 stream (protesta_179, K1Jf3U7b6Do, 01:11:02,
// broadcast start 17:35:41), analysed from 00:50:00 to the end; a frame every two minutes before that
// shows only studio interviews and holding slates. The first run stopped at 01:00:12 on a
// fragment-read error (90 frames, finished 20:26, after the research file of 20:22); the rerun on a
// full local copy finished at 22:24 and counted 183 frames, none reaching 100. The high is 51.4 raw
// (00:53:08), a blue-framed split of the gathering beside Rama at the EU-Western Balkans summit in
// Brussels (scenes 4 to 6, 00:50:42 to 00:56:32); the full-width night views of the gathering in the
// rain that follow (scenes 7 and 8, to 01:11:02) top out at 30.4 (01:07:31). Missing, not zero.
// Day 180 has no figure. It arrived as one News24 archive (protesta_180.1, Xr8HcGjgNdY, 01:43:29,
// broadcast start 17:37:23) and a 21-second Dosja vertical clip (protesta_180.2, iFPLbOoR2AY). The
// research pass counted native-pixel crops of the protest panel beside the Parliament and studio feed:
// the wider right panel from 00:46:26 to 01:04:52 (166 frames) and the narrower left one from 01:05:02
// to 01:19:12 (128 frames), leaving out the full-screen Parliament cut between them; the Dosja clip
// gave 3 frames. The runs finished at 12:35 on 27 November, before the research file (12:46). None of
// the 297 frames reaches 100: the high is 19.2 raw (00:46:27, right panel), the left panel tops out at
// 13.6 and the Dosja clip at 9.4. The research file puts that down to narrow views, umbrellas and the
// clip's text overlay, not to fewer than 100 people. Missing, not zero.
// Day 181 has no figure and no stream: the research pass (cutoff 08:24 on 28 November) verified no
// continuous public stream for Friday, and its spot checks of the News24 evening archive found studio or
// break footage rather than an on-location segment. The only footage counted is an 18-second Report TV
// clip of the gathering outside the PM's office (protesta_181, i5TBx19wnvM, 00:00 to 00:17.56, native
// 1920x1080), analysed whole at seven-second spacing: 49.1, 58.0 and 74.5 raw (00:01, 00:08, 00:15),
// one wide view with passing traffic partly hiding the pavement; none reaches 100. The run finished at
// 08:22 on 28 November, before the research file (08:27). A Dosja clip (QwwRy2yf8wM) and a News24 reel
// were viewed for context, not counted. The source is the Report TV clip. Missing, not zero.
// Day 182 arrived as one News24 stream (protesta_182, 2pdNRNCq12c, a live snapshot of 07:03:06, broadcast
// start 10:01:38), analysed whole from 00:00:00 to 07:03:05 (to 17:04:43) at seven-second spacing on native
// 1920x1080 frames; clock times below are the offset plus 10:01:38. The research file (19:14, a
// same-evening pass) says the run was still counting; it finished at 19:22, after it, as on day 121. 3,678
// frames counted and 365 retained. At the user's instruction for this day, split screens count, as whole
// frames with both panels (day 175 counted the street panel alone), although the research file asks for
// single views behind any numerical highlight: the 83 retained blue-framed splits of the Tirana rally (a
// crowd view beside an interview, a second street view or the police lines; scenes 49, 51, 53, 60, 106 and
// 108, +86 to +101 blue minus red, every other kept frame +20.3 or below) stay in. Dropped: 49 frames of
// the ad-break slate (scenes 208 and 210, about 16:52 to 16:57, a crowd graphic read at 628 to 675 raw, the
// run's own 674.9 peak), the three of the Vlorë flag ceremony (scene 13, about 10:04) and the 16 splits
// that set Tirana beside Vlorë (scene 47, about 10:23 to 10:25). That leaves 297 frames (top-10 peak avg
// 322.2, mean 170.5, median 167.2). Eight of the ten highest are splits: seven from scene 60 (about 11:53
// to 11:54, an interview beside the elevated wide view of Skanderbeg Square, headed by 356.4 raw at
// 01:52:32) and one from scene 108 (13:12, the police line beside the march on Dëshmorët e Kombit, 312.7);
// the other two are that wide view full-screen (scene 59, 319.8 and 289.1). Keeping the Tirana-Vlorë
// splits would read 322.2 / 168.9 / 161.3; dropping every split, the usual rule, 214 frames and 273.4 /
// 158.6 / 150.2 (stored 5.29 / 3.07 / 2.91); keeping all 365, 672.1 / 234.7 / 177.0. Kept frames run
// from about 10:23 to about 14:52; after that only the slate reaches 100. The 297 give the stored mean and
// median. The stored peak does not: at the user's call on 29 November it is the top-10 average of the
// day's five live streams pooled, by the same rule (frames of 100 or more, splits kept, drone shots out),
// over 11:30 to 13:45, where the other four were analysed at the same seven-second spacing. All ten pooled
// frames are Fax News' (SfNWLHMH7DU, 1280x720, broadcast start 10:50:33 by its release time, no on-screen
// clock, so its times hold to about a minute): six single full-screen views from a raised camera near the
// crowd, looking toward the National History Museum (679.7 to 701.1 raw, about 11:34 to 11:50), and four
// red-framed splits of that view beside a ground view (695.8 to 741.5, about 11:34 to 11:49); top-10 peak
// avg 698.9 (single views only, 682.2). One full-screen frame's density map puts at most 20 of its 701 in
// the top and bottom fifths, which hold the museum and the ticker. By the same rule the other streams read
// 322.2 (News24, whose best views are a far raised view of the square, partly under the big white banner,
// where the model sees far fewer people than are there), 376.8 (Top Channel, about 11:31 to 11:49, its
// re-aired drone flight left out; 1,667.2 with it), 463.4 (Syri TV) and 551.7 (Euronews, all splits beside
// a studio guest); BalkanWeb's stream is News24's own feed. Every other day's figures come from a single
// stream, so this peak is the best of five cameras. News24's 12:00 drone clip, which the research file names
// as a candidate for a separate count, the drone clips of Top Channel and Euronews, an Ora News street clip
// and an RTSH march clip were counted outside the index. Only the square was filmed from the air: News24's
// clip (an oblique view of its south end, at most 693 raw), one Top Channel flight (its 5:46 clip, aired
// again from 12:02 to 12:10 but flown before the big white banner was out, about 11:35; at most 2,525 raw
// in one view) and Euronews' drone (the middle of the square, at most 1,426). The march was filmed from the
// ground and in one raised view (scene 108); no feed shows it from above between 12:28 and 12:56.
// Day 183 arrived as one News24 stream (protesta_183, SAlEh5UnroI, a live snapshot of 05:31:58, broadcast
// start 13:13:59), analysed whole from 00:00:00 to 05:31:57 (to 18:45:56) at seven-second spacing on native
// 1920x1080 frames; clock times below are the offset plus 13:13:59. The run finished at 21:49, before the
// research file (21:51). 2,886 frames counted and 460 retained. Dropped: 146 frames of the ad-break slate
// (scene 85, 02:01:48 to 02:18:43, about 15:16 to 15:33, a crowd graphic read at 614 to 673 raw, the run's
// own 673.4 peak) and six blue-framed splits (scenes 66 and 69, about 15:02, a photo of an injured man
// beside the street view, 136.6 to 150.6 raw; rings +21 to +48, every other kept frame +11 or below). That
// leaves 308 frames (top-10 peak avg 410.4, mean 195.7, median 153.2), all single street views, from about
// 13:14 to 15:39; after that, to the cutoff, nothing reaches 100. The ten highest are close, street-level
// views of the gathering and the march on Dëshmorët e Kombit: nine from about 13:21 to 13:26, headed by
// 455.8 raw at 00:10:48, and one at about 13:46 (396.0). Keeping the splits would read 410.4 / 194.7 /
// 150.8 (7.95 / 3.77 / 2.92); keeping all 460, 666.3 / 335.5 / 255.5. This peak is News24's alone, like
// every day's but day 182's, whose peak is the best of five streams pooled; News24 alone read 322.2 on day
// 182 (6.24 on the index, splits kept), from a far raised view of the square. The stream starts at
// 13:13:59, after the gathering in Skanderbeg Square (announced for 10:00, documented by 11:13), and its
// cutoff comes over an hour before the rally ended by local reports.
// Day 184 has no figure. It arrived as two News24 archives: the daytime programme "Minuta e Parë"
// (protesta_184.1, nnTztVJSrWQ, 02:20:52, broadcast start 13:31:04), mostly studio panels with field
// cutaways, and the evening broadcast of the march (protesta_184.2, ZSSKT5uGvdU, 02:16:10, broadcast
// start 16:54:19). The research pass counted only selected full-width street cuts, 3:56 in all, at
// seven-second spacing on native 1920x1080 frames: two from 184.1 (about 00:56:40 to 00:58:30 and
// 01:20:21 to 01:20:42, 16 and 3 frames) and one from 184.2 (about 00:06:55 to 00:08:40, 16 frames),
// leaving out studio panels, advertisements, replays, dark views and close-ups dominated by police.
// The runs finished at 19:43, 19:55 and 19:59, before the research file (cutoff 23:31). None of the 35
// frames reaches 100: the high is 37.99 raw (184.1, about 01:20:29) and the evening cut tops out at
// 33.46 (about 00:07:45). The research file says this does not establish attendance below 100: unlike
// days 182 and 183, neither archive was analysed whole. The source is the evening broadcast. Missing,
// not zero.
// Day 185 has no figure. It arrived as one Syri TV replay of the gathering outside the Tirana court
// (protesta_185, MEFeog_tv0A, 00:19:28, archived start 11:42:47), analysed whole at seven-second spacing on
// native 1280x720 frames: 181 frames in 33 scenes, among them studio, a separate political press briefing,
// advertisements and an opening split screen. The run finished at 01:21 on 2 December, before the research
// file (cutoff 01:24, written 01:27). None of the 181 frames reaches 100: the full-width courthouse view
// (02:16 to 06:17, 35 frames) peaks at 33.04 raw (03:20, about 11:46), mean 25.50, median 25.87. The
// research file calls that one camera view, not a headcount, and no proof of a turnout below 100. The
// source is the Syri replay. Missing, not zero.
// Day 186 has no figure. It arrived as two clips of the evening outside the PM's office: a News24 field
// clip (protesta_186.1, BQSakx2ZQ2c, 00:05:37, 1920x1080) and a Syri TV replay (protesta_186.2,
// o4J2_54xOgg, 00:02:54, archived start 19:06:05, 1280x720), both analysed whole from 00:00 at seven-second
// spacing: 51 and 26 frames, two views of the same evening, never added. The runs finished at 03:24 and
// 03:50 on 3 December, before the research file (cutoff 09:14, written 09:18). One frame of the 77
// reaches 100: 103.25 raw (186.1, 04:01), a full-width street shot where police, bystanders and
// protesters can't be told apart. As on day 171 (the user's call, 17 November), one retained frame is too
// thin to carry a day. The Syri march scene (00:00 to 02:05, 18 frames) peaks at 82.89 (01:53), mean
// 62.96, median 62.48. The research file calls 103.25 the highest sampled estimate, not a headcount;
// the station arrival, News24's longer programme and Report TV's footage were not analysed. The source
// is the News24 clip. Missing, not zero.
// Day 187 has no figure. It arrived as four clips of Thursday evening's march: two Syri TV replays
// (protesta_187.1, GbRnqq5aFTM, 00:17:52, and protesta_187.2, _vXMhU5MnIA, 00:02:40, both 1280x720) and two
// News24 clips (protesta_187.3, gXExiMd4bcs, 00:37:17, the main replay, and protesta_187.4, eDc2yjLgEUM,
// 00:04:03, both 1920x1080), all analysed whole from 00:00 at seven-second spacing: 153, 23, 336 and 37
// frames, views of the same evening, never added. The research file (cutoff 23:03, written 23:06) held the
// day's figure until the News24 replay was counted; that run finished at 23:12 and the short News24 clip's
// at 23:14, after it, as on day 121. None of the 549 frames reaches 100: the high is 67.92 raw (187.3,
// 19:50), then 66.69 (187.4, 00:36) and 56.89 (187.1, 07:22, a single-camera shot outside the detention
// facility). The source is the News24 replay. Missing, not zero.
// Day 188 has no figure. It arrived as two News24 clips of Friday evening: the boulevard clip
// (protesta_188.1, OKo47VAcYFc, 00:03:47, 1920x1080), analysed whole from 00:00 at seven-second spacing (34
// frames), and a four-second vertical clip of the tree (CyjGLATkeCw, 478x850), refused below 720p and not
// counted. The run finished at 07:29 on 7 December, after the research file (cutoff 01:59 on 6 December),
// which listed it as pending. None of the 34 frames reaches 100: the high is 40.19 raw (03:36, protesters
// facing the police line outside the PM's office). The source is the boulevard clip. Missing, not zero.
// Day 189 has no figure. It arrived as five clips of Saturday evening, all analysed whole from 00:00 at
// seven-second spacing: the Syri TV replay at the security block (protesta_189.1, jbof9mJLbIc, 00:16:51,
// archived start 19:18:47, 1280x720, 148 frames; from 09:49 on it shows no crowd), a Syri clip outside the
// PM's office (189.2, -o1BNN1Wuvk, 00:01:22, 1920x1080, 13 frames), Top Channel's march clip (189.3,
// 8xqjj_XMVIQ, 00:02:51, 1920x1080, 25), News24's closing clip (189.4, bdpze_lYqh8, 00:00:57, 1920x1080, 9)
// and a Syri report at the security block (189.5, 9ACt0qkLq5Y, 00:02:32, 1280x720, 23): views of the same
// evening, never added. Three News24 clips sit below 720p and were not counted (ZcCU5lP-yEU at 360p;
// Idfyc1rPtyw and ss9p1BLavoY, vertical). The runs finished between 07:32 and 07:40 on 7 December, after
// the research file. None of the 218 frames reaches 100: the high is 95.65 raw (189.2, 00:36, the
// boulevard), then 77.03 (189.5, 02:15) and 74.28 (189.1, 06:43, about 19:25). Every view is close or
// street-level; no wide shot was found. The user weighed an exception (top-10 average 77.56 raw, 1.50
// index; mean and median would depend on the floor chosen) and kept the day without a figure (7
// December). The source is the Syri replay. Missing, not zero.
// Day 190 has no figure. No livestream replay was found (Syri's web-tv listing has nothing newer than
// Saturday's replay, News24's streams page nothing); it arrived as three News24 clips, all analysed whole
// from 00:00 at seven-second spacing on native 1920x1080 frames: the gathering outside the PM's office
// (protesta_190.1, iWr-p0DWNdA, 00:02:40, 24 frames), the march (190.2, UgmdmCqUAJ4, 00:01:54, 17) and the
// hospital gathering (190.3, -MJW4Jk4Uoo, 00:00:58, 9): views of the same evening, never added. The first
// two runs finished at 07:54 and 07:55 on 7 December, before the research file (cutoff 08:06); the third,
// found by the research pass, at 08:12, after it. None of the 50 frames reaches 100: the high is 77.90 raw
// (190.1, 00:43, a portrait phone shot with blurred side padding, not a full-width view), then 32.27
// (190.2, 00:36) and 26.29 (190.3, 00:15). The source is the gathering clip. Missing, not zero.
// Day 191 has no figure. No livestream replay of the street was found (News24's only stream that day,
// besides talk shows, is a 22-minute studio programme; Syri's streams page has only talk shows). It arrived
// as three News24 inputs, all analysed whole from 00:00 at seven-second spacing on native 1920x1080 frames:
// the studio programme (protesta_191.1, 6cySNhB_DI4, 00:22:28, live from 18:29:26, 227 frames), the
// gathering outside the PM's office (191.2, 38GxzBisf8k, 00:03:04, 28) and the march (191.3, _3XeQ2um5p8,
// 00:01:23, 13): views of the same evening, never added. The research file (cutoff 22:32 on 8 December)
// read the studio run and listed the two clips as candidates; their runs finished at 22:40 and 22:42, after
// it. The studio run's three frames of 100 or more (110.06 raw at 01:18, 103.60 at 01:51, 103.57 at 03:34)
// show the studio interview set with protest images on its backdrop, not a street view, and are dropped.
// The clips' highs are 58.89 raw (191.3, 00:36) and 35.13 (191.2, 01:30). The source is the gathering clip.
// Missing, not zero.
// Day 192 arrived as four streams, all analysed whole from 00:00 at seven-second spacing on native frames:
// News24's daytime stream (protesta_192.1, m0WFzoobQYc, 05:47:17, live from 12:15:30, 1920x1080, 3,008
// frames), its 18:30 stream (192.2, y7CvFs6i3Ec, 01:22:32, 1920x1080, 713), its evening stream (192.3,
// EWdw5OOHRMM, 01:49:21, live from 19:56, 1920x1080, 1,013) and Syri TV's replay (192.4, OLENSjMGuE8,
// 09:39:29, about 11:33 to 21:13, 1280x720, 5,011). Syri's run finished at 08:38 on 9 December, during the
// research file's second pass (cutoff 08:39), which leaves the counts to this log. At the user's instruction
// for this day (9 December), split screens count, as whole frames with every panel, as on day 182. Dropped:
// the ad-break slate, a crowd graphic: 254 of 192.1's frames of 100 or more (scenes 16 and 108, about 13:30
// to 13:41 and 17:45 to 18:03) and all 123 of 192.2's (00:00 to 00:14, up to 623.9 raw). 192.3, mostly the
// studio debate, has no frame reaching 100 (high 32.5). Syri's 1,057 frames of 100 or more are all live
// street views, single or in splits of several feeds, some beside an interview or a reporter; none is
// dropped. That leaves 1,387 frames (330 from 192.1, 1,057 from 192.4), pooled for all three figures
// (top-10 peak avg 622.1, mean 243.7, median 212.4). The ten highest are News24's drone flight over a packed
// Skanderbeg Square (scenes 21, 23 and 24, 01:29:40 to 01:32:05, about 13:45 to 13:48, headed by 706.24 raw
// at 01:31:44). Day 182's pooled peak left drone shots out; by that rule (14 frames out) the day would read
// 1,373 frames and 461.2 / 240.4 / 211.6 (stored 8.93 / 4.65 / 4.10), its ten highest nine of Syri's (470.17
// at 02:18:29, about 13:51 on Dëshmorët e Kombit, then eight outside the PM's office, about 14:13 to 14:26)
// and one News24 full-screen view of the march (452.6 at 01:36:16). At the user's call (9 December) the
// stored figures keep the drone frames. News24 alone would read 622.1 / 190.3 / 144.3
// (stored 12.04 / 3.69 / 2.79), Syri alone 461.1 / 260.3 / 240.3. Dropping every split, the usual rule,
// News24 keeps 135 frames (622.1 / 274.3 / 237.8); almost all of Syri's are splits. Unlike day 182, whose
// mean and median are News24's alone, all three figures pool the two whole streams: views of the same day,
// never added.
// Day 193 has no figure. No livestream or full recording was found (a search of News24, Syri TV and ten
// other channels on 10 December); the only footage is an 11-second portrait clip uploaded by PISK
// (a4ayGPBGKAA, 19:48), not analysed. The source is News24's opening dispatch. Missing, not zero.
// Day 194 has no figure. It arrived as News24's evening stream (protesta_194.1, fW72-kCysac, 01:10:10,
// live from 17:37, 1920x1080, 651 frames), analysed whole from 00:00 at seven-second spacing on native
// frames; the run finished at 10:18 on 12 December, after the research file (cutoff 08:03). All 120 frames
// of 100 or more are dropped: 106 are the ad-break slate, a crowd graphic (scenes 145 and 165, up to 627.1
// raw), and 14 a studio interview in front of a crowd video wall (scenes 70 to 102, 00:12:14 to 00:17:02,
// up to 149.0). The street views stay below 100: the high is 47.61 raw (01:09:35, the march). Missing,
// not zero. Amnesty International's briefing ("No One Heard Us", EUR 11/1735/2026, published 10 December,
// covering 13 October to 30 November) is quoted from its own summary; the user had it added and Gjiknuri's
// condemnation taken out. The note leaves out the journalists' federations' warning on the proposed
// inquiry, MEPs' letter to Commissioner Kos and the call for 19 December (in day 196's note).
// Day 195 has no figure. It arrived as two News24 streams, analysed whole from 00:00 at seven-second
// spacing on native 1920x1080 frames: the evening programme on the protests, the stream News24's opening
// dispatch embeds (protesta_195.2, DHmSL-iPFuQ, 01:09:38, live from 17:31, 623 frames), and the studio
// show "Minuta e Parë" (195.1, pldIbOYCOmQ, 02:19:59, live from 13:30, 1,317). 195.2 finished at 10:44
// on 12 December, after the research file (cutoff 08:03); 195.1, stopped on 12 December at the user's
// request so another GPU job could run, finished at 06:41 on 14 December. All 268 frames of 100 or more
// are dropped: 225 of 195.2's are the ad-break slate (scene 44, up to 637.3 raw) and its other one a
// blue-framed split beside the studio (122.5); 195.1's 42 show its presenter in front of a crowd video
// wall (up to 125.4). The street views stay below 100: 195.2's single views reach 20.29 raw (00:21:35, a
// reporter in the rain) and its splits 63.03; 195.1's highest other frame (97.53) is President Begaj at
// the American Chamber of Commerce, not the protest. The source is the evening programme. Missing, not
// zero. The note leaves out Gazment Bardhi's call for Demo's and Hita's resignations and the Speaker's
// condemnation of Thursday's flour incident.
// Day 196 has no figure. No News24 stream of the protest was found: its opening dispatch embeds a
// 99-second march clip (fKA72fAR_Y0) and a 2:05 clip from Skanderbeg Square (vMrvRAaA_O4) followed at
// 19:50. It arrived as Syri TV's stream (protesta_196.1, SOZIprqMUTc, 00:53:36, live from 18:47,
// 1280x720, 460 frames), analysed whole from 00:00 at seven-second spacing on native frames; the run
// finished at 06:49 on 14 December, after the research file (cutoff 04:08). The stream holds 41 seconds
// of the gathering outside the PM's office (high 39.66 raw at 00:00:01), an advert and then a 52-minute
// holding screen; no frame reaches 100. The two News24 clips, analysed since (196.2, 196.3), stay
// below 40. The source is Syri's stream. Missing, not zero.
// The note leaves out a circulating video of a protester slapping a police officer (what set it off is
// unclear), Rama's remarks to the Socialist parliamentary group and the court's lighter measures.
// Day 197 has no figure. News24 streamed the evening (fCdg9-L2Al0, embedded in its 18:09 dispatch,
// listed at 01:30:38), but by 14 December YouTube no longer played the replay (taken down over a
// copyright issue, the user says); a search of News24, Syri TV and ten other channels that day found
// no other full stream. Two News24 clips remain, the march (h6ZXo5p9Dz8, 00:05:49) and a costume clip
// (uAJbpVAR36I, 00:00:21). The march clip (protesta_197.1) has a single frame of 100 or more (102),
// too little for a figure; the costume clip is not analysed. The source is the march clip. Missing,
// not zero. The note leaves out the police directing protesters onto the pavements, an
// activist's unconfirmed claim that people in plain clothes took bystanders to police stations, the
// slogans against Rama and Berisha and the Zvërnec companies dropping the place name.
// Day 198 has no figure. It arrived as News24's evening stream (protesta_198.1, itCWeBzzAwE, 01:33:34,
// live from 19:11, 815 frames), analysed whole at seven-second spacing. All 153 frames of 100 or more
// are dropped: 143 are the ad-break slate, a crowd graphic (00:46:47 to 01:03:21, about 610 raw each),
// and 10 are blue-framed splits beside other crowds (up to 822.5). The best street view reads 79 raw.
// Missing, not zero. The press-freedom letter is quoted from the European Federation of Journalists'
// copy: it addresses the Socialist proposal before the vote, and the approved text drops the provisions
// on civil society but keeps media in scope (SafeJournalists, 15 December). The court ordered measures
// against six officers over earlier protests: house arrest for five, suspension only for the sixth
// (Report TV, Euronews Albania). The note leaves out the Santa costumes, the cake at the Dialogue Table,
// the Council of Europe commissioner's meetings and the call for 19 December (in day 196's note).
// Day 199 has no figure. No channel streamed the protest on its own. News24's broadcast of Rama's Kamëz
// assembly (protesta_199.1, p47-BWh2-kw, 01:33:43, live from 17:28, 880 frames, seven-second spacing)
// shows the street in the left third of a split screen from 00:40:50 to the end. All 48 frames of 100
// or more are dropped: each holds the audience in the Kamëz hall (up to 431.2 raw). The street panel alone
// peaks at 54.8 raw. The source is News24's 46-second clip, the only full view, in 360p and not analysed.
// Missing, not zero. The note leaves out Rama's remarks in Kamëz, the interior minister's meeting with
// the Council of Europe commissioner, the two accession chapters closed in Brussels and the
// preparations for 19 December.
// Day 200 has no figure. News24's evening stream (protesta_200.1, MNHLjRcDrnA, 00:44:35, live from
// 19:44, 384 frames, seven-second spacing) has six frames of 100 or more. Five, in Skanderbeg Square
// (26:43 to 28:21, up to 283.9 raw), are dropped: the model counts the lit holiday arch as people, and
// they read 58 to 85 without it. The one clean frame, 104.7 raw by the police directorate, is too thin
// for a figure. Keeping all six would have read 159.6 raw (3.09). Three more views outside the PM's
// office at two-second spacing have no frame of 100: Report TV (ZfWsAq5oKHM, 92.5), Euronews Albania
// (QxWxkD9Slbw, 99.2) and A2 CNN (6Xbiew65QDM, 84.9). Missing, not zero. The note leaves out the
// Speaker's request for committee nominees, the court keeping the measures against six officers, the
// European Union delegation's and the Belgian foreign minister's remarks and the New Year's Eve call.
// Day 201 has no figure. News24's evening stream (protesta_201.1, BEQSYzNYUkQ, 00:51:13, live from
// 19:24, 441 frames, seven-second spacing) peaks at 70.4 raw, and News24's separate 8:22 march video
// (protesta_201.2, -3R_aV7HZDc, 251 frames, two-second spacing) at 48.3: no frame of 100. Missing, not
// zero. The note leaves out the opposition's reply to the commissioner, Balla's remarks on the inquiry,
// the Democratic Party's refusal to name committee members. The United States bill (Wilson and Costa's press release
// of 17 December and the bill text; Lapsi i1100467) was added at the owner's request.
// Day 202 has no figure. News24 streamed only 2:41 of the evening (protesta_202.1, sn0yWiXubQI, live
// from 19:26, 81 frames, two-second spacing, peak 45.4 raw). Its separate 5:18 march video, the source
// (protesta_202.2, LmKNCvs_gHU, 159 frames, two-second spacing), peaks at 52.1 raw: no frame of 100.
// Missing, not zero. The note leaves out Rama in Lezhë, the National Security Council meeting, Marta
// Kos's remarks on peaceful protesters, the journalists' association on Chapter 23, the appeal court's
// house-arrest ruling for an 18-year-old and the police preparations for Saturday.
// Day 203 arrived as three sources, analysed whole from 00:00: News24's stream (protesta_203, SEKYVyN1gpY,
// 04:33:46, live from 13:36:27, seven-second spacing), Syri TV's replay (203.2, uHL5A1DokkA, 06:42:29, from
// about 12:35, 1280x720, 3,498 frames, seven-second spacing) and Report TV's drone clip (203.3, v5nAXGRB8sk,
// 02:14, labelled 17:00, 67 frames, two-second spacing). At the user's call (20 December), split screens and
// drone shots count, as on day 192. Of News24's 476 frames of 100 or more, 349 are the ad-break slate
// (scenes 33, 35, 42 and 58) and 5 night frames where the holiday lights are counted (scenes 38, 40 and 45),
// all dropped; 87 single views and 35 splits stay. Of Syri's 609, dropped: 14 of Rama's Socialist Party
// assembly in the Shkodër theatre, 9 of the evening bulletin's recap (19:08 to 19:16), 9 by the lit arch at
// the Palace of Culture (scene 90, 17:10 to 17:17) and 19 holiday-market splits where the lights are counted
// (scene 97); 139 single views and 419 splits of two or three live feeds stay. The drone's density sits on
// the people, not the light arches. To match the streams, it keeps the frame nearest each multiple of seven
// seconds (the earlier on a tie): 12 of its 39 frames of 100 or more, at 1, 7, 13, 21, 27, 91, 97, 105, 111,
// 119, 125 and 133 s. That leaves 692 frames (122 News24, 558 Syri, 12 drone), pooled for all
// three figures (top-10 peak avg 336.3, mean 169.5, median 148.5). The five highest are News24's long-lens
// street view of the head of the march under the boulevard decorations (scene 2, 13:50:43 to 13:51:11,
// headed by 374.0 raw), then Syri splits (325.8 at about 14:00, 317.2 and 315.5 at about 14:17 to 14:20)
// and two drone frames (317.3 and 315.2). By the usual rule (no splits, no drone) the day would read 226
// frames, 297.2 / 137.1 / 123.3 (stored 5.75 / 2.65 / 2.39); splits without the drone 333.5 / 168.2 / 147.3
// (6.46 / 3.26 / 2.85); the drone at two-second spacing 338.5 / 172.4 / 152.2 (6.55 / 3.34 / 2.95).
// News24 alone, splits in, would read 288.0 / 130.3 / 116.9, Syri alone 305.6 / 176.4 / 162.5. No source
// covers the noon gathering: Syri's only frames of 100 or more before 13:43 are Rama's Shkodër event. The
// note leaves out the stop at the Democratic Party headquarters, the clashes near the Bank of Albania and
// the Interior Ministry, the late fires behind the Skanderbeg monument, Balla's claim of paid protesters,
// a Democratic Party council member's account of being sprayed and the United States bill (in day 201's).
// Day 204 has no figure. News24's evening stream (protesta_204, mLcr4wmfuC4, 00:44:03, live from 18:01,
// 380 frames, seven-second spacing) peaks at 54.6 raw: no frame of 100. Missing, not zero. The note leaves
// out Rama's remarks on the Christmas market, the police bulletin's other counts and a detainee's lawyer's
// account of a beating in custody.
// Day 205 has no figure. No channel streamed the protest on its own; it is the left third of News24's 19:00
// bulletin (protesta_205, Ho3-c6A0IOc, 00:44:31, read from 01:40, 381 frames, seven-second spacing). Its nine
// frames of 100 or more are all splits where the crowd counted is another one (Rama's assembly in Kukës,
// residents near Fushë-Krujë, rallies in Israel and Lebanon). Missing, not zero. The note leaves out the
// Electoral Code proposals read outside parliament, the inquiry dispute (day 206) and Rama in Kukës.
// Day 206 has no figure. The protest is the left third of News24's stream of Rama's Elbasan assembly
// (protesta_206, SgJ7dURYiP0, 01:41:18, read from 35:15, 618 frames, seven-second spacing). All 33 frames of
// 100 or more count his audience; the one minute of full-screen protest (from 01:36:44) peaks at 32.6 raw.
// Missing, not zero. The note leaves out the government's reply to the congressmen (at the owner's request),
// Rama's Elbasan remarks and the court's ruling on Saturday's arrests.
// Day 207 has no figure. News24's 19:00 bulletin (protesta_207, 3qXdS43P65k, 00:54:59, 500 frames, seven-second
// spacing) shows the march in full screen from 38:42 to 53:40: 128 frames, peak 79.3 raw. All 26 frames of 100
// or more are splits: 19 only get there because the lights on the Rogner hotel are counted as people, 7 count
// a crowd in other footage. The protest strip alone peaks at 41.5 without the lights. Missing, not zero. The
// note leaves out a national opinion poll, the New Year's Eve plans and Rama's estimate of 300 million euros
// in lost tourism.
// Day 208 has no figure. No channel streamed the protest on its own; News24's clip of the evening (protesta_208,
// z6cF5xT6xVM, 00:02:33, read from 00:36 to 02:09, 46 frames, two-second spacing) has two frames of 100 or more,
// both of the same view (peak 123.0 raw, top-10 average 89.8). Missing, not zero. The note leaves out an
// activist's report of an attack that night, Rama's remarks on the Zvërnec project and New Year's Eve, the
// five officers under house arrest and the group behind the Vlorë protest, on which the reports differ.
// Day 209 has no figure. News24's clip of the gathering (protesta_209.1, 8eCsqGGrKHM, 00:08:10, 245 frames,
// two-second spacing) peaks at 52.5 raw. Its 19:00 bulletin (209.2, eXmbBNthHuw, 00:49:19, 454 frames) has 35
// frames of 100 or more, all splits where the crowd counted is another one (Christmas masses, the Vatican,
// Bethlehem). Missing, not zero. The note leaves out the letter to Congress, the plans for New Year's Eve and
// Rama's remarks to the ambassadors.
// Day 210, a national protest, pools three Syri TV streams, seven-second spacing: 210.1 (cDgkCr8mm1s, live
// from 13:25, 223 frames, 9 kept), 210.2 (BiQHoA8BT2k, live from 14:01, read from 01:00 to 02:03:00, 1,055
// frames, 12 kept) and 210.3 (NngzP3sjvqo, live from 16:24, 673 frames, 5 kept). As on days 192 and 203,
// splits count: 10 single views (9 in Skanderbeg Square, 13:25 to 13:29, one on the march at 15:19) and 16
// splits of two or three live feeds of the protest, led by 204.6 raw at 15:27. The density sits on people in
// all 26, not on the holiday lights. Retention is thin: 26 of 1,951 frames (top-10 peak avg 152.1, mean
// 124.7, median 113.2). By the usual rule (no splits) the day would read 10 frames, 111.9 / 111.9 / 110.5
// (stored 2.17 / 2.17 / 2.14). No News24 stream was found. The note leaves out the police line at Elbasani
// Street, the table outside the PM's office, Rama in Korçë, Berisha's call for 2027 and the protest in Vlorë.
// Day 211 has no figure. News24's 19:00 bulletin (protesta_211.1, KCILvkrjGnA, 279 frames, seven-second
// spacing) has 18 frames of 100 or more, all splits where the crowd counted is another one (Rama's party
// meeting in Dibër, protests in Israel, the Democratic Party in Vlorë); a clip of the group at the concert
// (211.2, eORru1gSUcg, 00:00:50, 17 frames) peaks at 71.4 raw. Missing, not zero. The arrivals are the
// Institute of Statistics' October and November releases added up (1,382,930 against 1,538,610, down 10.1%).
// The note leaves out the opposition's reply, the tourism minister's estimate of 290 million euros, the
// October accommodation figures, the call for 31 December and the landfill protest in Fushë-Krujë.
// Day 212 pools BG On The Scene's two streams, seven-second spacing: 212.1 (NKJmWS0NWq8, 00:31:29, 270 frames,
// 139 kept) and 212.2 (d4CkCdFIjg0, 00:06:10, 56 frames, peak 84.9 raw, none kept). All kept frames are single
// views outside the PM's office (top-10 peak avg 152.7, mean 120.1, median 118.2). The table, the flames, the child
// and the signs are in 212.2 from 04:22. The note leaves out the march among honking cars, the people dressed as
// Santa Claus in the crowd, Rama's claim in Kavajë that about 100 people are paid to protest and the protest in Durrës.
// Day 213 pools BG On The Scene's two streams, seven-second spacing: 213.1 (DC69Hs-5sQk, 00:36:26, 312 frames) and
// 213.2 (rqHRJF1Dg0Q, 00:09:53, 89 frames). 43 single views are kept (top-10 peak avg 148.2, mean 121.3, median
// 115.2); four of 213.1 (33:31 to 33:52) are dropped because hotel lights are counted as people (with them the peak
// would read 150.8 raw). The note leaves out the march to Skanderbeg Square, the 35 members of parliament at the
// Constitutional Court and Faktoje's review (39 of 329 arrests found unlawful).
// Day 214 pools BG On The Scene's two streams, seven-second spacing: 214.1 (Bn_n0PGufss, read from 00:00 to
// 01:06:00, before the holiday market's crowd, 567 frames) and 214.2 (jUourCoJPGk, 00:03:09, 28 frames, peak 85
// raw, none kept). 427 single views are kept (top-10 peak avg 162.4, mean 130.1, median 130.5); three are dropped for
// counted lights. The quote is an activist's on MCN TV. The note leaves out the three laws on assemblies proclaimed that
// day, Rama's remarks on the protest and on foreign interference and France's travel advice.
// Day 215 pools three streams, seven-second spacing: News24's (215.1, yLFuUy6Kb-c, 02:11:08, 1,128 frames, peak 70.4
// raw, none kept) and BG On The Scene's two (215.2, Iqic4NBaRtM, 00:14:59, 130 frames, 84 kept; 215.3, FpQzNqQVHIY,
// 00:16:18, 147 frames, 51 kept), all single views outside the PM's office (top-10 peak avg 140.6, mean 118.6, median
// 117.7). The families, the children and the honking cars follow News24's live report. The note leaves out the seven
// people taken to police stations, six injured by fireworks, the petrol bombs (News24 says two, unconfirmed) and the
// outlets that describe few protesters without a count.
// The notes for days 134 to 215 follow their research files (protest_story_notes_1_134 to _215); day
// 141's injury and arrest figures follow its refresh of 20 October, day 142's those of 21 October,
// day 143's those of 22 October and day 144's those of 23 October, and the notes for days 156 and 157
// follow their refresh of 5 November (day 157's rights statement has 15 signatories, not 13). Day
// 162's police tally for Saturday follows day 161's refresh of 9 November, and day 165's Dublin
// report (the egg, the arrest and the tickets) follows its refresh of 14 November. Day 166's 26 fines
// are the police bulletin of 12 November for Wednesday's gathering. Day 156's
// six taken to police, as they left the gathering, were first reported at 17:26 (CNA), before the
// effigies were reported (News24, 19:23). Tuesday's police notice of 16 fines for Monday, 14 of them to people taken to
// police, is the official follow-up; it does not name the six or reconcile with them. Day 168's note
// follows a same-evening file (cutoff 21:52). At the user's request it leaves out the morning custody
// figure in Manëz, which two outlets reported as ten and twelve; the afternoon one has no number. Rama's
// Assembly remarks were checked against the BalkanWeb report of 12:08. Its refresh of 16 November
// (cutoff 09:34) changes nothing in the note: the ten-versus-twelve report stays unresolved, the police
// figures it adds were announced on Sunday and sit in day 169's note, and the police place the morning
// eggs at Kameras, on the road from Maminas to Gjiri i Lalzit, which the refresh calls a refinement of
// the broader Manëz the note names. Day 169's Tirana figures follow the police statement of 15 November,
// its Durrës ones the police bulletin of that day, tied to the eggs by the police notice Lapsi
// reproduced; News24's report of protesters taken to police on Sunday and Report TV's of no other
// incident are both given. Its refresh of 16 November (cutoff 21:58) changes nothing in the note: the
// police notice of 23 fines for Sunday's gathering came out on Monday and sits in day 170's note, as
// the fines on days 160, 163, 165 and 166 do, and the protest song by a Kosovo rapper it adds is left
// out. Day 170's note follows a same-evening file (cutoff 21:58): it says several taken away, as News24
// and Euronews Albania do (SYRI and Piranjat say two, SYRI "arrested by force"), and the Balluku
// referral is the prosecution office's statement as News24 reproduced it. Its refresh of 17 November
// (cutoff 21:46) changes nothing in the note: VNA and Redaksia, whose recaps may not be independent,
// place the start outside Parliament's presidency building and the end in Skanderbeg Square, which the
// note's march towards the square covers, and no Monday custody tally or police notice of fines for
// Monday emerged (a notice of 10 fines that surfaced is dated 7 November). Day 171's note follows a
// same-evening file (cutoff 21:46): it says several taken away with no total, since the reports may
// overlap; the notification and the mistreatment of women are the interviewed activist's claims;
// News24's closing report gives the next rally as 28 June, against the 28 November of the interviews,
// which the note follows; the open letter's 51 signatories and 246 recipients are the figures of
// Albanians Without Borders, which published it; and the Durrës ruling concerns Saturday's eggs at Rama's convoy, not anyone taken away in
// Tirana on Monday or Tuesday. Its refresh of 19 November (cutoff 07:55) adds the 17 taken away that a
// lawyer gave SYRI TV (21:59) and Exit reported (00:22), not an official total, and the photojournalist
// Hashtag.al reported taken away by force (20:43), which the note now carries; Exit's 17 include a
// photojournalist, and the note, which gives both to local media, reads him as Hashtag.al's. The State Police notice of
// 18 November (24 people facing criminal proceedings over Tuesday's gathering, two officers injured, 28
// administrative measures in 48 hours not split by day) came out on Wednesday and sits in day 172's
// note, as the fines on days 160, 163, 165, 166 and 170 do; two first-person accounts of mistreatment
// published on Wednesday, and the Tirana police's denial of one of them, are left out. Day 172's note
// follows a next-morning file (cutoff 07:55 on 19 November): the treatment of SYRI TV's reporter is
// the outlet's account and the journalists' association's call is a call, not a finding (its statement,
// read on SYRI, names the Agjencia e Mbikëqyrjes Policore); the protesters' objection to the
// restrictions is Piranjat's report, the boulevard clearance Report TV's, the close News24's, the
// reporter's SYRI TV's own and the 5,000 lek Euronews Albania's; News24's
// closing recap calls 18 November Tuesday but gives the day as 172; the rubbish bin set alight near
// Parliament (Piranjat, Dosja) is left out. From days 171 and 172 on, the notes give routine facts to
// local media ("sipas mediave vendase" / "according to local media") instead of naming the outlet, which
// a foreign reader would not know (the user's call, 19 November); this log keeps the outlets.
// The same day the user had both notes trimmed for phone screens, to the main facts. Left out
// of day 171's: the start on the steps, the young women and the older man among those taken away,
// the activist's and the student's interviews and their call for 28 November, the close in Skanderbeg
// Square, the letter's 246 recipients and its other demands. Left out of day 172's: the protesters'
// objection to the restrictions, the stop in Skanderbeg Square and the close outside Parliament, the
// budget vote after midnight and the 28 administrative measures with their fines.
// Day 173's note follows a same-evening file (cutoff 23:03): Thunberg's criticism of the police is her
// own, in a video from the boulevard and an interview with News24; the push onto the pavement and the
// people taken away are the reports of Report TV, News24 and Piranjat, the irritant spray News24's and
// Report TV's; the gathering at Police Station No. 1 and
// the further people taken away there are News24's 22:44 dispatch, with no total. The committee
// approval is Report TV's report, not a plenary vote or a court ruling; the objection is opposition MP
// Jorida Tabaku's and the reply Deputy Interior Minister Xhemal Qefalia's. A SYRI TV item numbering the
// day 174 is set aside, as the research file does. Left out for phone screens: the march along the
// Lana, over the Vasil Shanto bridge and through Tirana e Re towards Wilson Square, and the return to
// the boulevard; the people who felt unwell and were helped on the spot (News24's reporter); SYRI TV's report that its own crew was hit by the spray; Thunberg's link between
// defending nature and opposing corruption; the photo advertising the 28–29 November gatherings; and
// the studio debate between Gazment Bardhi and Poli Hoxha. Its refresh of 20 November (cutoff 22:24)
// changes nothing in the note: Lapsi's Friday recap says the gathering at Police Station No. 1 asked
// for the release of those taken in, with no outcome reported, and Euronews Albania adds people taken
// away after the return to the PM's office, with no total. The State Police bulletin it adds came out
// on Friday and sits in day 174's note, as the notices on days 160, 163, 165, 166, 170 and 172 do.
// Day 174's note follows a same-evening file (cutoff 22:24): the push onto the pavement and the
// scuffles are News24's and Report TV's reports, the people taken away News24's, which gives no number;
// the march towards Myslym Shyri Street, with police following, is News24's (its 19:47 report), the
// banner for 28 November News24's and the students' and lecturers' gatherings for Saturday Euronews
// Albania's. The three people facing criminal proceedings over Thursday's gathering are the State Police
// bulletin of 20 November; its 29 administrative measures in 48 hours are not split by day and are left
// out. Left out for phone screens: the traffic clearance that Report TV and Euronews Albania give as
// the reason for the push, and the protesters' objection to the assembly restrictions; the birthday
// cake protesters brought for an older participant (Report TV, Start News); the studio debate on the
// normative act; and an opposition MP's forecast for 28 November (a News24 interview, quoted by SYRI TV).
// Its refresh of 21 November (cutoff 22:19) adds Rama's meeting late on Friday evening at the Palace of Brigades
// with a group he describes as students (Report TV, 23:22; Exit), which the note now carries. Left out:
// his remark that he agrees with some of their concerns, which the file does not date to Friday or to
// Saturday morning, and the footage he released on Saturday without the discussion. The group's
// mandate from the street is unverified. The refresh finds no Friday police tally or dispersal point.
// Day 175's note follows a same-evening file (cutoff 22:19): the National Student Movement's aims and
// its refusal of talks with Rama are its own statement (carried by News24 and Report TV), the group's
// position rather than a mandate for every protester, and the file keeps the group apart from the one
// Rama met on Friday. The gathering outside the Education Ministry is Euronews Albania's and News24's,
// the march to the PM's office SYRI TV's (by about 17:26) and the close in Skanderbeg Square News24's
// (Lapsi's recap ends at the PM's office); the police entering venues near the Twin Towers and taking
// people away by force is News24's report, which Piranjat covers too, with no count. Left out for phone
// screens: the faculty representatives chosen in place of a chair; the photograph of Rama set alight at
// the ministry (News24); the water cannon vehicles there, whose use is not reported; the police cordon
// on Kavaja Street and the rubbish-bin fire on Myslym Shyri; the flags on the Skanderbeg monument; the
// calls for 28 November; and Rama's release on Saturday of footage from Friday's meeting.
// Day 176's note follows a same-evening file (cutoff 22:08): the gathering near the PM's office and
// the march through central Tirana in the rain after almost an hour there are Ora News's, with Panorama
// and BoldNews also reporting the march in the rain. The forcible removal of people from the pavement
// outside the building is News24's (at 18:52), which Panorama and BoldNews place before the march;
// Ora News's later recap describes no police incidents, and the file does not reconcile the two, so the
// note gives both, attributed. The State Police tally for Saturday (ten people under criminal
// proceedings, 13 administrative violation reports), published on Sunday, follows day 175's refresh of
// 22 November and sits in day 176, the day it was announced, as on days 169, 172 and 174. Left out for
// phone screens: the protesters' objection that they were denied space even off the road; the announced
// larger protest with the diaspora on 28 November; and the News24 interview, aired on Sunday, with a
// teenager taken in on Saturday night.
// Day 177's note follows its research file (cutoff 08:30 on 24 November): the refusal of dialogue
// without Rama's resignation is the position voiced by participants in News24's coverage (BalkanWeb),
// not every protester's. The push off the boulevard towards the pavement near Parliament is NOA's
// (18:56), the attempt to remove people from the pavement outside the PM's office Ora News's (19:09);
// the file does not establish their sequence. The march on the ring road is SYRI's and Piranjat's
// (19:31 to 19:32), and the call to join on 28 November from across Albania and the diaspora is
// Piranjat's and News24's. No official tally for Monday was found by the cutoff. Left out for phone
// screens: the leg along Rruga e Elbasanit (Pamfleti, indexed excerpt only) and the name "Nëntori i
// Tretë" some coverage gives the 28 November mobilization.
// Day 178's note follows its research file (cutoff 09:11 on 25 November): the gathering and the call
// for a national mobilization on 28 November are News24's (BalkanWeb, 18:25); the tension and the push
// off the roadway towards the pavement near Parliament are NOA's (19:00) and SYRI's (19:15); the march
// is News24's (19:31) and the return to Bulevardi Dëshmorët e Kombit Report TV's (19:54, updated 20:05).
// No official tally for Tuesday was found by the cutoff.
// Day 179's note follows its research file (cutoff 20:22 on 25 November): the gathering with umbrellas
// in the rain is CNA's (18:49, from indexed publisher text; direct access was blocked); the demand for
// Rama's resignation, the call for nationwide mobilization on 28 November and the pledge to continue
// afterwards are News24's (BalkanWeb, 18:33). The police request to the Administrative Court to enforce
// earlier protest fines is Euronews Albania's; the file does not establish that the court granted it or
// how many fines date from 24 or 25 November. No march route and no official tally for Wednesday were
// verified by the cutoff. Left out for phone screens: the Citizens.al account of the restrictions on
// assembly and the shift from the boulevard to the pavement.
// Day 180's note follows its research file (cutoff 12:41 on 27 November): the gathering in the rain is
// CNA's (18:37), News24's (18:38) and Dosja's (18:43); the resignation as non-negotiable and the renewed
// call for 28 November are News24's (BalkanWeb, 18:38). The push from the roadway on Dëshmorët e Kombit
// onto the opposite pavement near the Parliament offices is Panorama's (18:56), an attributed report,
// and the march after the gathering News24's (19:06); no route, dispersal time or Thursday tally was
// verified by the cutoff. The Constitutional Court's interim order of 26 November suspends only Article
// 24/1(2) of the assemblies law (added by Article 5 of Normative Act No. 5/2026), the administrative
// sanction for blocking roads and obstructing traffic during a gathering; it does not suspend the whole
// act, decide the challenge or say that earlier fines are cancelled. At the user's request the note
// adds the political initiative "Të Bashkuar për Shqipërinë", announced by a group of students and
// others who say they have begun collecting signatures (Shqiptarja.com; the founders told A2 CNN it grew
// out of their part in the protests); the file establishes neither a party registration nor that the
// movement as a whole adopted it. Left out for phone screens: the Assembly's 79-21 vote on Act No. 5
// (its 27 November plenary recap) and La Radio Plus's report of a solidarity gathering at Place des
// Nations, Geneva, on 28 November at 14:00.
// Day 181's note follows its research file (cutoff 08:24 on 28 November): the gathering outside the PM's
// office is Report TV's (18:42, with traffic still moving on Dëshmorët e Kombit) and Dosja's (19:02); the
// police cordon and the demand for Rama's resignation are News24's (BalkanWeb, 19:05), and the push from
// the boulevard onto the opposite pavement near the Parliament offices is News24's (19:01), an attributed
// report the file does not tie to a moment shared with the open-road reports. The march is Panorama's
// (19:20) and News24's (19:24); no departure time, route, end point or Friday tally was verified by the
// cutoff. The two announced starts for 28 November are Report TV's (15:39, opened with plain curl):
// "organisers of the so-called 'Revolucioni Flamingo'" give 10:00 in Skanderbeg Square, then a march to
// the PM's office, over two days, 28 and 29 November; "groups that say they represent students" give
// 12:00, for 28 November only. They are announcements, not a common schedule or turnout. The normative act is the Council of
// Ministers' decision of 27 November: state compensation for qualifying property damage caused by
// violence during gatherings, recovered from those responsible. Left out for phone screens: the act's
// Article 5 (attendance alone creates no liability) and Article 9 (organisers jointly liable, with an
// exception); the Assembly's overnight 80-20 vote on October's Act No. 6, which covers damage from 13 to
// 22 October; an administrative court's stay, while the challenge is heard, of an earlier 500,000-lek
// fine against a minor (Report TV), not dated to this gathering; the call for diaspora participation;
// and an activist's interview (Report TV) saying the "Të Bashkuar për Shqipërinë" initiative does not
// represent the whole gathering.
// Day 181's referendum signatures are Citizens.al's report of 7 December (filed with the Central Election
// Commission on 27 November), added to the note on 9 December at the user's request.
// Day 182's note follows its research file as refreshed on Sunday 29 November (21:50), whose injury and
// custody totals are still provisional, and, at the user's request, tells the day from the protesters'
// side. The 114th anniversary counts from 1912 (Report TV, SYRI). "The government raises the flag in Vlorë"
// is Report TV's live chronology. "The third November" is the protesters' name for the day in News24's and
// Fax News' on-air captions (about 11:53 and 11:34); the English gloss (independence in 1912, liberation in
// 1944) is the site's. The gathering in Skanderbeg Square from about 10:00 is Euronews's (10:35) and Report
// TV's, and the diaspora convoy joining it News24's (12:30; its article now names Skanderbeg Square,
// formerly Mother Teresa Square). "One of the biggest days since the summer" is Pulsi's own figure: 13.53
// is 16th of the 160 days with a figure, and since 4 July only 24 October (14.77) is higher. The march
// toward the PM's office is Euronews's (12:43). The clashes beginning there, the push back to the Ministry
// of Finance, the return to Skanderbeg Square and the entry into the Ministry of Environment are
// participants' accounts, not in the research file, which has the clashes return to the square and nearby
// streets (News24 at 16:23 and 17:07, Report TV, Euronews, Koha Jonë). Lapsi reported at 15:47 that
// protesters broke the ministry's door ("Tym dhe flakë në Tiranë, protestuesit thyejnë derën e Ministrisë
// së Mjedisit"; only its summary was read), which bears out the door, not the entry. Water cannon and tear
// gas are the Associated Press's and Reuters's. The journalists' organisations are SafeJournalists and
// the Association of Journalists of Albania: at least six media workers hit by rubber rounds, a tear-gas canister or water
// cannon, and a call for an independent investigation; their cases are kept apart from the hospital count.
// Rubber bullets are also Reuters's, Radio Evropa e Lirë's and Lapsi's, with no official account of the
// munitions. The 61 are hospital presentations in the Health Ministry's Sunday follow-up for Saturday
// (Report TV, NTV; Lapsi at 11:59): 50 at the Trauma Hospital and 11 at the Mother Teresa University
// Hospital Centre, among them 25 police, 22 protesters, six media workers, six bystanders, one security
// worker and one MP, five still admitted. It supersedes Saturday's last bulletin (21:00: 47, 36 and 11),
// which the note gave at first; the records do not reconcile transfers between the hospitals or give a
// count of distinct people. Sunday morning reports of 48 added no case to the 21:00 bulletin, and the
// police's 17 injured officers are a separate count.
// The 13 arrests are the police's: 12 in Sunday morning's notice (Koha Jonë) and one more in a later one
// (CNA, Report TV). They replace Saturday's 16 taken in (shoqëruar, Report TV), which were not arrests.
// Left out: the Associated Press's "thousands"; the 19 others under criminal proceedings in the same notice
// (whether the later arrest overlaps them is not established); the peaceful start and the smaller masked
// groups that threw stones and petrol bombs and damaged ministry windows (the Associated Press, Reuters;
// police tie the arrests to petrol-bomb attacks on officers, Report TV and CNA); damage at the Bank of
// Albania and other public buildings (Report TV); the demands for a caretaker government and fair
// elections (News24) and the "Albania is not for sale" banner (Reuters); the responses of President Begaj,
// Interior Minister Demo and Berisha; a separate police operation over alleged supplies for the protest
// (one arrest, two sought), kept apart from the 13; the Ombudsman's Sunday request that Tirana police
// preserve the day's video and radio communications, with the chain of command and the force used; a
// protester in intensive care with head trauma (a Trauma Hospital physician, Sunday; the cause is not
// established); the small protest in Vlorë itself; a solidarity rally announced for Geneva, not verified;
// and Sunday's 10:00 gathering, left to day 183.
// The drones were added on 1 December at the user's request. The tear gas dropped from drones over the
// square is stated plainly: the user saw it first-hand (an account given to the site), and Lapsi (30
// November, 18:34, opened with plain curl) reports it: around 16:00, with protesters back in Skanderbeg
// Square, drones dropped tear-gas canisters (about six a run) and resupplied from the ministries' roof
// terraces, the first such use reported at a protest in Tirana. Protesters destroyed one that fell into
// their hands, opposite the Municipality; a photo of its circuit board reads "SPECRYS - Crystal Grating
// Technology" ("SN 304"), a name the report "Lethal in Disguise 2" gives for the Israeli company SPECRYS
// Ltd, which supplied Israeli forces with a system for dropping gas canisters from drones (the canisters
// by another Israeli company, ISPRA). Lapsi says nothing shows the drone model, how the device reached
// the Albanian police or who authorised its use, so the note does not say Israel supplied it; the
// company's name is Lapsi's finding, attributed to it and linked in the note. Lapsi also reports that
// Politico Europe called Albania's the third police force, after Israel's and India's, to use the method
// (in the note since 2 December at the user's request, attributed to Lapsi citing Politico: politico.eu's
// robots.txt shuts out Claude, so the article was not opened, and web searches found no copy of it; Pakistan's
// government announced tear-gas drones in 2022, use not confirmed, so "third" stays Politico's word), and that Israel's ambassador in Tirana denied on 11 November (Euronews Albania) that his
// country had any part in the protests. The research files for days 182 and 183 mention no tear-gas
// drones, and a quick search found no other report of them. On 2 December, at the user's request, the drones
// also went into day 182's key moment: its sub line "28 nëntor · diaspora, përplasje" became "diaspora · gaz
// nga dronët" (the rail already shows the day number, so the date gave way to keep the chip as short as before).
// Day 183's note follows its research file (cutoff 21:50 on 29 November) and, like day 182's, tells the day
// from the protesters' side. The gathering in Skanderbeg Square is News24's (announced for 10:00, people
// gathering by 11:13), and the march toward the PM's office its 13:12 dispatch; the two chants are its
// on-air captions and the headline "Poshtë diktatura!" (BalkanWeb). "This weekend brings the two biggest
// days since the 31 October protest" is Pulsi's own figure: since 31 October (11.88) only 28 November
// (13.53) and 29 November (7.95) read above 7 November's 7.38; Saturday's peak pools five streams, Sunday's
// is News24's alone. The clashes on Dëshmorët e Kombit and in the square are RTSH's, Euronews's (tear gas
// near the PM's office by 13:17) and Report TV's (17:23); water cannon and tear gas are Reuters's and
// RTSH's. The rubber bullet in the MP's back is Radio Evropa e Lirë's and Euronews's; the officer turning
// and the two moving in opposite directions are an account given to the site, not in the research file or
// those reports. At the user's request the note leaves out the State Police's statement that the officer,
// suspended at the Interior Minister's request, had no order to fire rubber bullets; the Police Oversight
// Agency and the Tirana prosecutors began investigative steps, an announced investigation, not a finding.
// The camera is Report TV's own report (17:37). The 12 are the Health Ministry's 15:00 bulletin as
// reproduced by Report TV (six at the Trauma Hospital and six at the Mother Teresa University Hospital
// Centre: eight protesters, two police officers, the MP and one bystander), not a final count for Sunday;
// Euronews's earlier dispatch (15:16) and its evening recap gave 10 for the same cutoff. Left out: the
// objects some protesters threw and Reuters's rubber bullets beyond the MP's case (Reuters, RTSH); damage
// to roadside infrastructure (RTSH); people taken in by police beyond the arrests below; Reuters's
// "thousands"; Agron Shehaj's call on the Special Prosecution Office (SPAK) to investigate both days'
// police conduct (a request, not a case); and the end of the rally after the stream's cutoff (A2 CNN,
// Euronews).
// Its refresh of 30 November (cutoff 23:31) adds the State Police's notice for Sunday, published on
// Monday (Newsbomb at 09:57, Report TV): nine arrests, which the note now gives. Left out: the 17 others
// facing criminal proceedings, the six administrative measures and one more arrest that the notice ties
// to a separate alleged pyrotechnics incident (Report TV's headline counts ten), kept apart as day 182's
// separate operation is. The refresh keeps 12 as Sunday's hospital figure (A2 CNN's 73 treated and 19
// still admitted, on Monday, cover both days). Also left out: the Tirana prosecutors' registration of the
// MP's case on 29 November, with the rest of the investigation, and three opposition parliamentary
// groups' call for an inquiry and the Interior Minister's resignation.
// Day 184's note follows its research file (cutoff 23:31 on 30 November). The regrouping in Skanderbeg
// Square is News24's (by 13:38) and the departure toward the State Police headquarters, via the New
// Bazaar, MCN's field report (about 14:00). The road blockade, the chants ("Lironi protestuesit!" with
// "Polici e krimit!") and the pepper spray are News24's (BalkanWeb, 14:38, opened with plain curl, which
// names the Drejtoria e Policisë së Shtetit; RTSH, also opened, gives the march's destination as the
// Drejtoria e Përgjithshme e Policisë, by the ring road); the tear gas is A2 CNN's, MCN's and RTSH's, and
// people taken in by police are MCN's and the evening wrap-up's, not a verified count. The release demand
// is the chants' and the movement's Monday statement (via News24); the resignation demand continued. The
// later route past Parliament and the Ministry of Education is VNA's and News24's (16:51, toward Rruga e
// Durrësit). "After the weekend's clashes" refers to days 182 and 183. Left out: the damage reported (a
// broken window at the headquarters' information office, A2 CNN; a headquarters window and damaged street
// fixtures, Report TV; benches, traffic lights and street lamps broken along the route by some masked
// young people, RTSH), which the research file attributes to the groups involved, not the whole march, as
// the weekend's damage was left out of days 182 and 183; Report TV's report of an apparently uninvolved
// person struck, with a lip injury; the caretaker-government and early-election demands (RTSH); the
// statement's call for transparency; the crossing of a police fence and the later police pursuit (News24,
// VNA); the close in Skanderbeg Square; and a rally for Tuesday 1 December, given as 14:00 in one
// headline only (Shekulli), not cross-checked. No official injury or custody total for Monday was found
// by the cutoff. Its refresh of 2 December (cutoff 01:24) adds the police tally published on Tuesday
// (RTSH, VNA, Lapsi): 10 arrests and four others proceeded against without being held, which the note now
// gives. Left out: the two administrative notices, the police's allegation of objects thrown at officers
// and the building, and the fines, whose amounts the outlets present differently.
// Day 185's note follows its research file (cutoff 01:24 on 2 December). The gathering outside the court
// and its demands (the detainees' release, an investigation into police violence) are Syri's, Report TV's
// and CNA's. The 14-person case group of 28 November, the house arrest for one activist instead of the
// detention prosecutors sought, and the 12 reporting requirements are Report TV's, Reporter's and VNA's
// (BalkanWeb for the house arrest). The 18-year-old's custody is disputed: News24 and Report TV's 20:10
// update give detention, VNA's 19:43 account house arrest; no court order was found. At the user's request
// the note leaves him out, and with him the group's size of 14. The Albanian Helsinki Committee's call is its own statement via Shqiptarja, about the 28 and 29
// November protests. Left out: the names of the two activists and the 18-year-old (no protesters'
// names); the molotov allegation against him and the defence's account for the activist; Syri's morning
// figure of 29 hearings, with no matching list; the anti-Rama chants; Tuesday's police tally for Monday,
// which sits in day 184's note; and the 14:00 rally previewed on Monday, which the research pass did not
// verify.
// Day 186's note follows its research file (cutoff 09:14 on 3 December). The gathering on the boulevard,
// the resignation call and the banner for the 18-year-old's release are News24's (BalkanWeb) and Report
// TV's (Shqiptarja); the police moving people off the road onto the pavements, citing the government's
// normative act, is News24's 18:40 dispatch and Report TV's account, attributed to them. The march to
// Police Station No. 3, where he is reportedly held in the nearby security block, is Syri's, Report TV's
// (21:33) and Koha Jonë's. His pretrial detention concerns the 28 November protest (VNA's Wednesday
// dispatch now also reports detention, settling day 185's conflicting accounts); it is not a new arrest.
// The 35 opposition MPs' request for a parliamentary inquiry (24 October, 17 November, 28 and 29
// November) is Euronews Albania's, with the written request, and Shqiptarja's; it is a request, not a
// formed commission. Left out: the 18-year-old's name (no protesters' names); Report TV's banner
// version also calling for Rama's arrest; the Administrative Court of Appeal's interim refusal to suspend
// the electronic register decree (case 396), not a ruling on the merits; and the police bulletin of
// Wednesday, which concerns Tuesday 1 December (two arrested or detained, 14 criminal proceedings, three
// fines). No Wednesday incident tally was verified.
// Day 187's note follows its research file (cutoff 23:03 on 3 December). The gathering outside the PM's
// office and the march are Report TV's running account (Shqiptarja) and the Syri and News24 replays; the
// resignation call is Syri's footage. The red paint at the Tirana Police Directorate is Report TV's 19:56
// dispatch, and the rally at Blloku i Sigurisë, the police detention facility, its 20:24 dispatch, with
// News24's and Syri's footage. The journalist is News24's (the main replay's title). The incident during
// an ad break of a Top Channel programme on Wednesday is the Tirana police's account, via Shqiptarja; the
// union's criticism is its own statement, via BoldNews. His detention is not an arrest made during
// Thursday's march, and no release or court decision was verified by the cutoff. The court measures for
// the ten people arrested on 30 November (day 184) are Shqiptarja's Thursday report. Left out: the names
// of the journalist, the analyst and the detained protester (no detainees' names); the stop near Police
// Station No. 3; the chants against the police and the government and the banner "Police everywhere,
// justice nowhere"; opposition MP Agron Shehaj's allegation of a political motive; and Rama's defence of
// the Zvërnec resort at the Tirana Economic Forum (a projected 12,000 jobs). No Thursday tally of
// arrests, injuries or fines was verified. Day 186's research refresh (23:03 on 3 December) adds a
// source for the station arrival and an opposition request for a special plenary on 28 and 29 November;
// neither changes its note.
// Day 188's note follows its research file (cutoff 01:59 on 6 December). The tree with masks, tear-gas
// canisters and rubber bullets is News24's and Report TV's (Shqiptarja); the objects refer to earlier
// clashes and are no evidence of gas or rubber rounds on Friday. The police moving people onto the
// pavements, citing the government's normative act, is News24's 18:40 dispatch; the march with national
// flags is News24's and Syri's. The court ruling (arrest unlawful, release with no security measure) is
// Shqiptarja's court report of 09:59; it is no verdict on Wednesday's studio altercation. The United
// Nations experts' call is their own release (via Euronews Albania) and concerns October's student-led
// protests, not a Friday incident. The student call (8 December, 12:00, Qyteti Studenti) is the National
// Student Movement's announcement as quoted by Lapsi; it is no evidence the rally took place. Left out:
// the journalist's name and the supporters' welcome outside Blloku i Sigurisë; the Conference of Chairs on
// the inquiry request (Parliament's and the opposition's accounts differ, and no inquiry was set up); a
// News24 journalist's police complaint over a threatening message. No Friday tally of arrests, injuries or
// fines was verified.
// Day 189's note follows its research file (cutoff 01:59 on 6 December). The gathering and the police
// moving people onto the pavements, citing the normative act, are News24's 18:37 and Syri's 18:50
// dispatches; "Arrestoni Ramën!" is Syri's. The march to the security block and the release demand are
// News24's 19:29 and Syri's 19:35 reports; the 19th birthday is News24's (other reports still give 18, his
// age at the arrest). His pretrial detention concerns the 28 November protest; it is no new arrest. The
// destination is named differently: Syri's replay listing gives Blloku i Sigurisë at Mine Peza, Report TV
// and a News24 correspondent "Burg 313"; the note keeps Blloku i Sigurisë, as on day 187. The close in
// Skanderbeg Square is News24's 20:03 wrap. Left out: the detainee's name; the police allegation behind
// his detention; street interviews on the Gaçi–Xhaçka case. No Saturday tally of arrests, injuries or
// fines was verified.
// Day 190's note follows its research file (cutoff 08:06 on 7 December). The gathering and the march are
// News24's 18:59 and 19:43 dispatches. The passage through Skanderbeg Square during the tree lighting, the
// "Nuk harrojmë" banner and the absence of incidents are Report TV's (Shqiptarja, 22:28). The hospital
// visit and the police blocking the entrance are News24's (20:02) and Report TV's, with CNA; the protester's
// head injury dates to the 28 November protest, per News24. The draft constitutional and electoral changes
// are the protest representatives' press statement with their lawyer (Shqiptarja, 15:36; News24); a draft,
// not parliamentary action. Left out: the injured protester's name and the lawyer's; the other proposals
// (open-list proportional elections with 110 MPs, immunity oversight, a citizen referendum route); the
// 8 December Youth Day call, already in day 188's note. No Sunday tally of arrests, injuries or fines was
// verified.
// Day 191's note follows its research file (cutoff 22:32 on 8 December). The gathering and the march are
// News24's 18:55 and 19:22 dispatches; the link to the normative act's limits on gatherings outside the
// building, which protesters call unconstitutional, is News24's and Report TV's reading, not a legal finding
// or proof of a forced dispersal. No incidents is Report TV's dispatch, updated at 19:51. The call to join
// the 8 December protest is Dosja's and Panorama's. The family statement is Panorama's and Report TV's;
// they date the injury to 28 and 29 November, and the note keeps 28 November, as day 190's does. Left out:
// the injured protester's name; the lawyer's studio interview on Sunday's proposals, already in day 190's
// note. No Monday tally of arrests, injuries or fines was verified.
// The Bern Convention item is Citizens.al's (8 December), from the government's report of 4 November for
// the Standing Committee's 46th meeting (Strasbourg, 7 to 11 December); the note dates it by the meeting's
// opening. Added on 9 December at the user's request.
// Day 192's note follows its research file as refreshed on Wednesday 9 December (second pass, cutoff 08:39;
// the first, cutoff 22:31 on 8 December, carried 20 taken in, a running count). The Student City call is
// the National Student Movement's (7 December); the march through Skanderbeg Square to the PM's office is
// A2's, Insajderi's and TV Klan's, calm until about 14:08. The stones and petrol bombs thrown by some masked
// participants and the water cannon are A2's, TV Klan's and Report TV's, from about 14:41; reports differ
// on the order of the first exchange and the first use of tear gas. The spread through central Tirana
// (Parku Rinia, Myslym Shyri, Durrës Street, the square, the Democratic Party headquarters) is the
// liveblogs'. The six cases are the Health Ministry's 18:00 bulletin for that hospital only (Report TV
// 18:19, Euronews 18:21): the police officer with burns in intensive care, four protesters and opposition MP
// Agron Shehaj; the Trauma Hospital's separate reports (two, then three young women) have no verified
// combined total. About 30 taken in, three of them arrested (two foreign nationals), is Report TV's and
// News24's morning tally (08:00, 08:19); no police census, charges or court decisions were verified. Left
// out: the banner remembering a young man killed by a police officer on this date in 2020; the fires in
// bins, the damaged kiosks and the fire near the Et'hem Bey Mosque that protesters helped put out (RTSH: no
// damage to the mosque); a News24 reporter taken in and released, the journalists' associations' calls and
// AGSH's complaint of obstructed crews; the Ombudsman's overnight visits (A2: 25 people, minors among them,
// at Station No. 1); Balla's claim of paid and foreign involvement, Berisha's blame of Rama and the other
// political reactions (no direct response from Rama was verified); the U.S. Embassy's alert; the coverage by
// Reuters, AP, ANSA and Anadolu; the calls to keep protesting, with no date set.

// Day 193's note follows its research file (cutoff 04:48 on 10 December). The return to the PM's office
// is News24's 18:18 dispatch, with VNA and Publik; the calmer gathering is Zhurma's and Lapsi's. The march
// to Police Station No. 1 is MCN's (19:23), News24's (20:05) and Pamfleti's (20:09). Three arrests and 24
// people facing criminal proceedings are the State Police bulletin about 8 December, issued on 9 December;
// the conditions and the damaged first-aid post are the Ombudsman's statement about 8 December. Left out: the
// five administrative notices; the missing interpreters and the Ombudsman's ongoing review of police force;
// Pamfleti's traffic blockages; Interior Minister Demo's remarks in Skanderbeg Square; Berisha's call to keep
// mobilising; the Democratic Party's announced complaint against the police; the dispute over the remit of
// the parliamentary inquiry into protest violence. No Wednesday tally of arrests, injuries or fines was
// verified.
export type ParticipationDay = {
  day: number;
  /** ISO date of the protest day. Day 1 = 2026-05-31. */
  date: string;
  /** Saturday flag: Saturdays drove the biggest turnouts (days 7, 14, 21, 28, 35, 42). */
  saturday: boolean;
  /**
   * Headline index, normalized 0–100 (100 = Day 7), or `null` on a day with no
   * publishable figure, whether the stream was never analyzed or its analysis
   * failed the visual audit. A null day still exists in the series: it keeps the
   * day count honest and carries its note, but it is absent from every plotted
   * line and every average.
   */
  peak: number | null;
  /** Whole-broadcast mean index; null when the day has no publishable figure. */
  mean: number | null;
  /** Whole-broadcast median index; null when the day has no publishable figure. */
  median: number | null;
  /** News24 livestream for this day, or the day's press coverage when no stream was captured. */
  source: string;
  /** Further streams pooled into the day's figures, whether or not any of their frames were kept. */
  moreSources?: { label: string; url: string }[];
  /** Short story note. */
  note: { sq: string; en: string };
  /** Optional inline link inside the note, anchored on `word` (per locale). */
  noteLink?: { href: string; word: { sq: string; en: string } };
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** A day that carries crowd statistics. */
export type MeasuredDay = ParticipationDay & {
  peak: number;
  mean: number;
  median: number;
};

/** Narrows out the days with no livestream analysis, which own no point on any line. */
export const isMeasured = (d: ParticipationDay): d is MeasuredDay => d.peak !== null;

export const participation: ParticipationDay[] = [
  { day: 1, date: "2026-05-31", saturday: false, peak: 4.78, mean: 3.89, median: 4.22, source: yt("7iWYPS0VnmM"),
    note: { sq: "Dita e parë në Tiranë, një ditë pas incidentit në Zvërnec, ku roje private tërhoqën zvarrë një protestues në prani të policisë: qindra qytetarë nisen nga Drejtoria e Policisë, ndalen te Ministria e Brendshme dhe përfundojnë te Kryeministria me thirrjet “Shqipëria nuk shitet” dhe “Anuloni projektin”.", en: "Day one in Tirana, the day after private guards dragged a protester at the Zvërnec site with police present: hundreds set off from the State Police Directorate, stop at the Interior Ministry and end at the PM's office, chanting “Albania is not for sale” and “Cancel the project”." } },
  { day: 2, date: "2026-06-01", saturday: false, peak: 14.90, mean: 6.77, median: 6.66, source: yt("HgwJQHTpqbA"),
    note: { sq: "Zgjerimi i parë i fortë: “Shqipëria nuk është në shitje”.", en: "First strong expansion: “Albania is not for sale”." } },
  { day: 3, date: "2026-06-02", saturday: false, peak: 19.62, mean: 9.90, median: 9.57, source: yt("B4BUo7TGDKg"),
    note: { sq: "E marta, dita e tretë: Rama fton protestuesit të mblidhen “jo më shumë se 20 vetë” për një bisedë publike, sheshi përgjigjet “S'ka dialog”. Para Kryeministrisë lexohen tri kërkesa: dorëheqja e qeverisë, shfuqizimi i ligjit për investimet strategjike e i Paketës së Maleve dhe anulimi i ndryshimeve për zonat e mbrojtura dhe trashëgiminë kulturore.", en: "Tuesday, day three: Rama invites protesters to gather “no more than 20 people” for a public conversation, and the square answers “No dialogue”. Outside the PM's office three demands are read out: the government's resignation, repeal of the strategic-investment law and the Mountain Package, and reversal of the changes to the protected-areas and cultural-heritage laws." } },
  { day: 4, date: "2026-06-03", saturday: false, peak: 16.73, mean: 7.94, median: 7.41, source: yt("6rhPy-NtHCI"),
    note: { sq: "Toni politik ashpërsohet, thirrje të drejtpërdrejta për dorëheqjen e mjekërroshit bardhërosh.", en: "The political tone hardens, with direct calls to resign." } },
  { day: 5, date: "2026-06-04", saturday: false, peak: 9.48, mean: 5.50, median: 5.44, source: yt("IARahhOcEW0"),
    note: { sq: "Dhjetëra mijëra para Kryeministrisë; qëndresa për Zvërnecin vazhdon.", en: "Tens of thousands before the PM's office; the stand for Zvërnec continues." } },
  { day: 6, date: "2026-06-05", saturday: false, peak: 11.58, mean: 4.28, median: 3.80, source: yt("RbL8QeQgC64"),
    note: { sq: "Ndërtimi para kulmit, dita e gjashtë e protestës qytetare; fillojnë protestat kudo në diasporë.", en: "The build-up before the peak, day six of civic protest; protests begin across the diaspora." } },
  { day: 7, date: "2026-06-06", saturday: true, peak: 50.0, mean: 16.25, median: 8.79, source: yt("eH4ASg9Cj-w"),
    note: { sq: "Kulmi i javës së parë: marshim nga Sheshi Skënderbej te Kryeministria me pesë kërkesa, nga dorëheqja e Ramës te shfuqizimi i statusit të investitorit strategjik dhe i Paketës së Maleve; protesta edhe në Shkodër, Elbasan, Fier, Korçë, Londër, Vjenë e Frankfurt. Rama shkruan se morën pjesë vetëm rreth 2 000 vetë, shifër që portali i verifikimit të fakteve Faktoje e vlerëson të pavërtetë.", en: "The first-week climax: a march from Skanderbeg Square to the PM's office with five demands, from Rama's resignation to repeal of strategic-investor status and the Mountain Package; protests also in Shkodër, Elbasan, Fier, Korçë, London, Vienna and Frankfurt. Rama writes that only about 2,000 took part, a figure the Albanian fact-checking site Faktoje rates false." } },
  { day: 8, date: "2026-06-07", saturday: false, peak: 15.39, mean: 6.51, median: 6.17, source: yt("OEqXXc7wUws"),
    note: { sq: "Vazhdimësi pas kulmit të së shtunës.", en: "Continuation after the Saturday peak." } },
  { day: 9, date: "2026-06-08", saturday: false, peak: 38.57, mean: 8.68, median: 4.50, source: yt("zKsG2o2PtEs"),
    note: { sq: "Vala e dytë e madhe: “O sot, o kurrë”, dhjetëra mijëra drejt Kryeministrisë.", en: "The second big wave: “Now or never”, tens of thousands toward the PM's office." } },
  { day: 10, date: "2026-06-09", saturday: false, peak: 14.34, mean: 5.44, median: 4.32, source: yt("o8xp54iwbz8"),
    note: { sq: "Ende fazë me intensitet të lartë; protestë e madhe kundër organizatës me një urrejtje ndaj së bukurës.", en: "Still a high-intensity phase, with another large protest in Tirana." } },
  { day: 11, date: "2026-06-10", saturday: false, peak: 28.54, mean: 7.98, median: 5.51, source: yt("rpm0vMWn1Aw"),
    note: { sq: "Korniza kombëtare forcohet, tubim mbarëkombëtar në Tiranë.", en: "The national framing strengthens, a nationwide gathering in Tirana." } },
  { day: 12, date: "2026-06-11", saturday: false, peak: 26.89, mean: 6.44, median: 4.38, source: yt("sUsIy-gGcI0"),
    note: { sq: "Protesta kombëtare vazhdon, vëmendje edhe nga jashtë.", en: "The national protest continues, drawing attention from abroad." } },
  { day: 13, date: "2026-06-12", saturday: false, peak: 28.75, mean: 6.96, median: 4.35, source: yt("tKIm67wi4RM"),
    note: { sq: "Dhjetëra mijëra kërkojnë dorëheqjen e mjekrrës; “Shqipëria nuk shitet”.", en: "Tens of thousands demand Rama's resignation; “Albania is not for sale”." } },
  { day: 14, date: "2026-06-13", saturday: true, peak: 17.33, mean: 5.28, median: 4.76, source: yt("Zw_MkCa2UiY"),
    note: { sq: "E shtuna e dytë, me mijëra emigrantë, sipas portalit të lajmeve Lapsi.al: para Kryeministrisë protestuesit vendosin një palë këpucë për çdo të larguar nga vendi dhe një copë të gardhit të rrëzuar në Rrjoll; pastaj një marshim kilometrik kalon para Bashkisë, Kuvendit dhe Drejtorisë së Policisë dhe kthehet në Sheshin Skënderbej.", en: "The second Saturday, with thousands of emigrants present according to the Albanian news site Lapsi.al: outside the PM's office protesters lay out a pair of shoes for every person who has emigrated, and a piece of the fence torn down in Rrjoll; a kilometre-long march then passes the Municipality, Parliament and the Police Directorate and returns to Skanderbeg Square." } },
  { day: 15, date: "2026-06-14", saturday: false, peak: 22.38, mean: 4.94, median: 4.20, source: yt("aEeytnfjc-k"),
    note: { sq: "E diela: pas fjalimeve në bulevard, marshimi del në autostradën Tiranë–Durrës dhe në rrugën e Rinasit, hera e parë që autostrada bllokohet plotësisht; pas rreth 20 km një kordon policie e ndal disa kilometra para aeroportit dhe protestuesit kthehen në Tiranë. Policia procedon penalisht në gjendje të lirë 19 vetë, pa arrestime.", en: "Sunday: after speeches on the boulevard the march heads onto the Tirana–Durrës highway and the Rinas road, the first time the highway is fully blocked; after about 20 km a police cordon stops it several kilometres short of the airport and the marchers turn back to Tirana. Police open criminal proceedings against 19 people at liberty, with no arrests." } },
  { day: 16, date: "2026-06-15", saturday: false, peak: 12.25, mean: 3.85, median: 3.46, source: yt("Ad8-oEU4B-k"),
    note: { sq: "Pas Rinasit: sheshe plot dhe thirrje për dorëheqje.", en: "After Rinas: full squares and continued calls to resign." } },
  { day: 17, date: "2026-06-16", saturday: false, peak: 9.88, mean: 4.66, median: 4.21, source: yt("u0W2FifJEhI"),
    note: { sq: "Këmbëngulje qytetare ditë pas dite.", en: "Civic persistence, day after day." } },
  { day: 18, date: "2026-06-17", saturday: false, peak: 10.82, mean: 4.05, median: 3.83, source: yt("iK8Q6_ylPPk"),
    note: { sq: "Rrugë plot qytetarë, edhe pse jo të gjithë duken në kamera.", en: "Streets full of citizens, even if the cameras don't catch them all." } },
  { day: 19, date: "2026-06-18", saturday: false, peak: 9.04, mean: 4.00, median: 3.72, source: yt("7qY8tX7_VpM"),
    note: { sq: "Ditë vazhdimësie: shqiptarët nuk dorëzohen ndaj tarafit kanceroz.", en: "A day of continuity: the protest carries on." } },
  { day: 20, date: "2026-06-19", saturday: false, peak: 8.09, mean: 4.28, median: 4.16, source: yt("KNX_sy-1GD0"),
    note: { sq: "Marshim i gjatë nëpër Tiranë drejt Sheshit Skënderbej.", en: "A long march through Tirana toward Skanderbeg Square." } },
  { day: 21, date: "2026-06-20", saturday: true, peak: 100.0, mean: 19.43, median: 15.76, source: yt("LDYTp4i8PEY"),
    note: { sq: "Dita më e madhe: diaspora vjen me autokolona nga Britania, Franca, Gjermania dhe Austria dhe marshon nga Sheshi Skënderbej te Kryeministria, me mbi 100 mijë në shesh, sipas vlerësimit gjeometrik. Një grup qëndron gjithë natën në bulevard; policia procedon në gjendje të lirë 9 vetë që nuk largohen pas orës 22:00.", en: "The biggest day: the diaspora arrives in car convoys from the UK, France, Germany and Austria and marches from Skanderbeg Square to the PM's office, with an estimated 100,000+ in the square by ground geometry. A group stays overnight on the boulevard; police open proceedings at liberty against 9 people who refuse to leave after 22:00." } },
  { day: 22, date: "2026-06-21", saturday: false, peak: 7.50, mean: 4.24, median: 4.15, source: yt("vfPgNSgL054"),
    note: { sq: "Shenja e tri javëve; prani ende masive.", en: "The three-week marker; still a massive presence." } },
  { day: 23, date: "2026-06-22", saturday: false, peak: 7.76, mean: 3.93, median: 3.76, source: yt("92EfnnD9MHo"),
    note: { sq: "Grupi koordinues lexon platformën me pesë kërkesa: dorëheqja e panegociueshme e Ramës dhe e qeverisë, një qeveri teknike jopartiake me mandat 12-mujor, ndryshime kushtetuese të miratuara me referendum, shfuqizimi i ndryshimeve për zonat e mbrojtura dhe trashëgiminë kulturore, i Paketës së Maleve e i ligjit për investimet strategjike dhe një kontratë e re sociale; PS-ja e quan protestë politike.", en: "The coordinating group reads out a five-point platform: the non-negotiable resignation of Rama and the government, a non-partisan technical government with a 12-month mandate, constitutional changes approved by referendum, repeal of the protected-areas and cultural-heritage changes, the Mountain Package and the strategic-investment law, and a new social contract; the Socialist Party calls it a political protest." } },
  { day: 24, date: "2026-06-23", saturday: false, peak: 6.75, mean: 3.80, median: 3.83, source: yt("cRHVNDIJuq0"),
    note: { sq: "Platforma me pesë pika përsëritet para Kryeministrisë, ndërsa pankartat dhe sloganet i drejtohen SPAK-ut (“Arrestoni Ballukun”); pjesëmarrja, sipas Euronews, është më e vogël se në ditët e mëparshme dhe një folës nga diaspora fton për protestë më 4 korrik.", en: "The five-point platform is restated outside the PM's office, while placards and chants turn to SPAK (“Arrest Balluku”); turnout is smaller than on earlier days according to Euronews, and a diaspora speaker calls people out for 4 July." } },
  { day: 25, date: "2026-06-24", saturday: false, peak: 5.51, mean: 3.41, median: 3.37, source: yt("KYS-Ln89w-c"),
    note: { sq: "Dita me shi: pika më e ulët e qershorit, por sheshi mbetet aktiv.", en: "The rainy day: June's lowest index point, yet the square stays active." } },
  { day: 26, date: "2026-06-25", saturday: false, peak: 7.38, mean: 4.03, median: 3.83, source: yt("okiM_gxThDk"),
    note: { sq: "Rikuperim pas shiut; vazhdojnë thirrjet për dorëheqje.", en: "Recovery after the rain; the calls to resign continue." } },
  { day: 27, date: "2026-06-26", saturday: false, peak: 6.37, mean: 3.74, median: 3.74, source: yt("JaJsOgGSLXY"),
    note: { sq: "Protesta vazhdon çdo ditë para Kryeministrisë.", en: "The protest continues every day before the PM's office." } },
  { day: 28, date: "2026-06-27", saturday: true, peak: 8.49, mean: 3.92, median: 3.77, source: yt("1keRQvt05cQ"),
    note: { sq: "Thirrje kombëtare e së shtunës, nga Shqipëria dhe diaspora.", en: "A Saturday national call, from Albania and the diaspora." } },
  { day: 29, date: "2026-06-28", saturday: false, peak: 6.96, mean: 3.51, median: 3.46, source: yt("M9s2hDUHyMk"),
    note: { sq: "Prag i shenjës njëmujore: “s’dalim nga sheshi pa rënë mjekrra”.", en: "On the eve of the one-month mark: “we won't leave the square until Rama falls”." } },
  { day: 30, date: "2026-06-29", saturday: false, peak: 9.47, mean: 3.81, median: 3.61, source: yt("Hi8GIraUxSo"),
    note: { sq: "Një muaj protestë pa ndalim: te Politekniku shfaqet banderola me flamingo “Ju erdhi fundi”; policia e heq, protestuesit e marrin sërish dhe e sjellin në shesh. Eurodeputetë të Gjelbër të pranishëm i thonë Ramës “Dëgjo qytetarët!”; nga sheshi thirret protestë para Kuvendit të martën në orën 10:00.", en: "One month of nonstop protest: a flamingo banner reading “Your time is up” goes up at the Polytechnic University; police remove it, and protesters take it back and carry it into the square. Visiting Green MEPs tell Rama “Listen to the citizens!”, and the square calls a protest at Parliament for Tuesday at 10:00." } },
  { day: 31, date: "2026-06-30", saturday: false, peak: 13.51, mean: 4.45, median: 4.11, source: yt("eXqGp85o7uk"),
    note: { sq: "Para Kuvendit, gjatë seancës, protestuesit hedhin vezë mbi makinat e deputetëve dhe shtyjnë kordonin; policia shoqëron gjashtë vetë, të liruar po atë pasdite. Avokati i Popullit, i shqetësuar nga pamjet e goditjeve gjatë shoqërimit, nis hetim administrativ për përdorim joproporcional të forcës; në mbrëmje protesta rikthehet te Kryeministria me thirrjen për dorëheqje.", en: "Outside Parliament during the session, protesters throw eggs at MPs' cars and push against the cordon; police detain six, all released that afternoon. The Ombudsman, concerned by footage of blows during the detentions, opens an inquiry into possible disproportionate force; in the evening the protest returns to the PM's office with the call to resign." },
    noteLink: { href: "https://youtu.be/Nye2pigb8fc", word: { sq: "pamjet e goditjeve", en: "footage of blows" } } },
  { day: 32, date: "2026-07-01", saturday: false, peak: 6.34, mean: 3.69, median: 3.42, source: yt("CbddHOZPo3s"),
    note: { sq: "Presion institucional: dosja “Albanian Files” dorëzohet në SPAK; marshimi i mbrëmjes ndalon para Parlamentit.", en: "Institutional pressure: the “Albanian Files” dossier is submitted to SPAK, and the evening march stops before Parliament." } },
  { day: 33, date: "2026-07-02", saturday: false, peak: 7.54, mean: 4.18, median: 4.16, source: yt("Wq-5bgoNv8w"),
    note: { sq: "Në mëngjes qindra protestues përpiqen t'u dalin përballë deputetëve te Kuvendi; policia përdor spërkatëse piperi dhe autobot uji; sipas saj, 15 efektivë plagosen, 19 vetë arrestohen dhe 12 procedohen në gjendje të lirë. Organizatorët akuzojnë policinë për dhunë; natën protestuesit ulen në rrugë para Komisariatit Nr. 3 dhe kërkojnë lirimin e 11 të arrestuarve që mbahen aty.", en: "In the morning hundreds try to confront MPs at Parliament; police use pepper spray and a water cannon and say 15 officers are injured, 19 people arrested and 12 proceeded against at liberty. Organizers accuse the police of violence; at night protesters sit in the road outside Police Station No. 3, where 11 of those arrested are held, demanding their release." } },
  { day: 34, date: "2026-07-03", saturday: false, peak: 5.80, mean: 3.37, median: 3.38, source: yt("lOz1SMino3Q"),
    note: { sq: "Ditë urë drejt 4 korrikut: nga sheshi bëhet thirrja për protestë mbarëkombëtare, “nga Konispoli në Vermosh”.", en: "A bridge day toward 4 July: from the square comes the call for a nationwide protest, “from Konispol to Vermosh”." } },
  { day: 35, date: "2026-07-04", saturday: true, peak: 60.0, mean: 12.84, median: 10.55, source: yt("LPBjPPJiU6w"),
    note: { sq: "Protesta mbarëkombëtare e 4 korrikut, në ditëlindjen e 62-të të Ramës: autokolonat e diasporës bashkohen me marshimin nga Sheshi Skënderbej te Kryeministria, ku me litar rrëzohet një bust i Ramës me mbishkrimin “diktatori i fundit”. Natën një grup marshon te Komisariati Nr. 3 për të 19 të arrestuarit e 2 korrikut, thyhen xhamat dhe policia përdor autobotin e ujit; të nesërmen gjykata i liron nga qelia, dy prej tyre në arrest shtëpie.", en: "The 4 July nationwide protest, on Rama's 62nd birthday: diaspora convoys join the march from Skanderbeg Square to the PM's office, where a bust of Rama labelled “the last dictator” is pulled down with a rope. At night a group marches to Police Station No. 3 over the 19 people arrested on 2 July, windows are smashed and police use a water cannon; the next day the court releases them from custody, two of them to house arrest." } },
  { day: 36, date: "2026-07-05", saturday: false, peak: 7.07, mean: 3.70, median: 3.61, source: yt("rTf-MJiVoBY"),
    note: { sq: "Dita pas kulmit: protestës i bashkohen protestuesit e liruar po atë ditë; në shesh flitet për organizim politik.", en: "The day after the peak: protesters released that same day join the protest; talk in the square turns to political organizing." } },
  { day: 37, date: "2026-07-06", saturday: false, peak: 5.18, mean: 3.03, median: 3.00, source: yt("I8u9NuBICTk"),
    note: { sq: "Pas fundjavës së protestës mbarëkombëtare pjesëmarrja bie ndjeshëm, por marshimi i përditshëm drejt Kryeministrisë vazhdon; revista franceze Paris Match shkruan për lëvizjen, nga Tirana në Paris.", en: "After the nationwide-protest weekend, turnout dips noticeably, but the daily march toward the PM's office continues; the French magazine Paris Match covers the movement, from Tirana to Paris." } },
  { day: 38, date: "2026-07-07", saturday: false, peak: 4.76, mean: 2.92, median: 2.82, source: yt("lC9FOr2p6W4"),
    note: { sq: "Nata e 38-të: zinxhiri i protestave vazhdon me intensitet më të ulët pas kulmit; mesazhi zgjerohet drejt halleve të përditshme: shëndetësia, emigrimi, arsimi, kostoja e jetesës.", en: "Night 38: the protest chain continues at lower intensity after the peak; the message widens into everyday grievances: healthcare, emigration, education, the cost of living." } },
  { day: 39, date: "2026-07-08", saturday: false, peak: 7.78, mean: 3.53, median: 3.32, source: yt("vlKZO72e2RE"),
    note: { sq: "Rikthim i dukshëm pas dy netëve më të qeta: fjalimet fokusohen te fondet publike, shëndetësia dhe pensionet; edhe Korça del sërish në shesh.", en: "A visible rebound after two quieter nights: speeches focus on public funds, healthcare and pensions; Korça takes to the square again as well." } },
  { day: 40, date: "2026-07-09", saturday: false, peak: 9.20, mean: 3.28, median: 3.13, source: yt("vkYnv02T3kc"),
    note: { sq: "40 ditë dhe piku më i fortë që nga 4 korriku: para Kryeministrisë protestuesit vendosin pjata me hallvë për “të 40-tat” ironike të Ramës dhe i ndajnë edhe me policët; marshimi kundërshton 4 milionë eurot për koncertin e Kanye West dhe bëhet thirrje për protestë të madhe më 11 korrik.", en: "40 days and the strongest peak since 4 July: outside the PM's office protesters set out plates of halva for Rama's ironic “40-day memorial” and share it with police officers; the march protests the €4 million spent on the Kanye West concert, and a call goes out for a big protest on 11 July." } },
  { day: 41, date: "2026-07-10", saturday: false, peak: 7.04, mean: 3.26, median: 2.93, source: yt("0FHgFaUsLWk"),
    note: { sq: "Marshim i qëndrueshëm nëpër Tiranë: piku më i ulët se një natë më parë, por vala e marshimit më e dendur dhe më e gjatë; të rinjtë në krye dhe diaspora zbret vetë në shesh.", en: "A sustained march through Tirana: a lower peak than the night before, but a denser and longer marching wave; young people at the front and the diaspora itself stepping into the square." } },
  { day: 42, date: "2026-07-11", saturday: true, peak: 10.62, mean: 3.93, median: 3.59, source: yt("6yp-zOIdO-E"),
    note: { sq: "Protestë kombëtare me diasporën në shesh: rikthimi më i gjerë pas 4 korrikut; marshimi ndalon para Kuvendit me thirrjen për mobilizim më 23 korrik, ndërsa pankartat vënë përballë fondet e koncertit me hallet e njerëzve.", en: "A national protest with the diaspora in the square: the broadest rebound since 4 July; the march stops in front of Parliament with a call to mobilize on 23 July, while placards set the concert's public funds against people's everyday needs." } },
  { day: 43, date: "2026-07-12", saturday: false, peak: 5.86, mean: 3.04, median: 2.82, source: yt("zAEyxwOQXhg"),
    note: { sq: "E diela ka ulje pas aksionit kombëtar, por marshimi mbetet i dendur: kolona ndalon para Kuvendit dhe selisë së PD-së; në shesh njoftohet kallëzim penal në SPAK për hetimin e vlerësimeve negative online.", en: "Sunday pulls back after the national action, but the march stays dense: the column stops at Parliament and the Democratic Party headquarters; a criminal complaint at SPAK is announced over the investigation of negative online reviews." } },
  { day: 44, date: "2026-07-13", saturday: false, peak: 6.12, mean: 3.30, median: 3.11, source: yt("oyzrkwHy93U"),
    note: { sq: "E hëna rikthehet pjesërisht në ritmin e zakonshëm të netëve: sheshi konsolidon platformën me pesë kërkesa; kallëzimi në SPAK depozitohet zyrtarisht dhe diaspora njofton protestë në Bruksel gjatë konferencës Shqipëri-BE.", en: "Monday partly returns to the usual nightly rhythm: the square consolidates its five-demand platform; the SPAK complaint is formally filed and the diaspora announces a protest in Brussels during the Albania-EU conference." } },
  { day: 45, date: "2026-07-14", saturday: false, peak: 6.24, mean: 2.93, median: 2.66, source: yt("B2BGh2Kiz0o"),
    note: { sq: "E marta ka sinjal më të ulët, por vala më e dendur e marshimit mbetet pothuajse e pandryshuar: kolona kalon pranë ambasadës amerikane dhe stadiumit; diaspora proteston në Bruksel para Këshillit Evropian dhe qeveria njofton shfuqizimin e ligjit të investimeve strategjike, në përputhje me një nga pesë kërkesat.", en: "Tuesday shows a lower overall signal, but the densest stretch of the march holds almost unchanged: the column passes the US embassy and the stadium; the diaspora protests in Brussels outside the European Council and the government announces the repeal of the strategic investments law, in line with one of the five demands." } },
  { day: 46, date: "2026-07-15", saturday: false, peak: 5.26, mean: 2.74, median: 2.45, source: yt("S7m2IKaASO0"),
    note: { sq: "E mërkura e thellon rënien e netëve të javës, por marshimi ruan një valë të dendur nëpër qendër: kolona kalon Kuvendin dhe mbyllet para Kryeministrisë me thirrjen “Nesër më shumë”; nga podiumi përmendet mbështetja publike e Dua Lipës për protestat dhe mbrojtjen e mjedisit.", en: "Wednesday deepens the weekday decline, but the march keeps a dense wave through the centre: the column passes Parliament and closes in front of the Prime Minister's office with the call “More tomorrow”; from the podium, Dua Lipa's public support for the protests and environmental protection is invoked." } },
  { day: 47, date: "2026-07-16", saturday: false, peak: 6.25, mean: 3.41, median: 3.37, source: yt("zKO6lCXuxCI"),
    note: { sq: "E enjtja e rikthen sinjalin pas dy netëve në rënie: të rinjtë dalin me pelerina diplomimi dhe hedhin kapelet në shesh si simbol i diplomave pa të ardhme; marshimi përshkon Shallvaret dhe ish-Bllokun, ndërsa asfalti para Kryeministrisë mban thirrjen drejtuar SPAK-ut.", en: "Thursday brings the signal back after two declining nights: young people appear in graduation gowns and throw their caps in the square as a symbol of diplomas without a future; the march sweeps through Shallvaret and the former Blloku, while the asphalt in front of the Prime Minister's office carries the call addressed to SPAK." } },
  { day: 48, date: "2026-07-17", saturday: false, peak: 6.47, mean: 2.94, median: 2.83, source: yt("aq0rEsb69hA"),
    note: { sq: "E premtja e mban pikun pothuajse të pandryshuar nga një ditë më parë: kolona marshon pas parullës “Shqipëri e re” drejt ambasadës amerikane dhe stadiumit; para nisjes policia ndalon një qytetar që protestoi pranë makinës së kryeministrit, ndërsa nga podiumi thirret mobilizimi para Kuvendit më 23 korrik.", en: "Friday holds the peak almost unchanged from the day before: the column marches behind the “Shqipëri e re” banner toward the US embassy and the stadium; before the start, police detain a citizen who protested near the prime minister's car, while the podium calls for a mobilization outside Parliament on 23 July." } },
  { day: 49, date: "2026-07-18", saturday: true, peak: 9.20, mean: 2.94, median: 2.77, source: yt("7fLa42rpud8"),
    note: { sq: "Rritje e ndjeshme e pjesëmarrjes si çdo të shtunë. Gjatë ditës “kuvenduçit kombëtar” farsë i del boja. Kuvendi i vetëm ngelet një dhe vetëm në shesh.", en: "A marked rise in participation, as every Saturday; protesters dismiss the “national assembly” held during the day, saying the only real assembly is the one in the square." } },
  { day: 50, date: "2026-07-19", saturday: false, peak: 4.23, mean: 2.70, median: 2.66, source: yt("qKOTTYDWadg"),
    note: { sq: "Të dielën, në ditën e 50-të, sinjali bie nga piku i së shtunës. Nga podiumi thirret protesta simbolike nesër para Kuvendit dhe mobilizimi i madh më 23 korrik, ditën e seancës plenare.", en: "On Sunday, day 50, the signal drops from Saturday's peak. From the podium, a symbolic protest is called for tomorrow outside Parliament, and the larger mobilization for 23 July, the day of the plenary sitting." } },
  { day: 51, date: "2026-07-20", saturday: false, peak: 5.27, mean: 2.99, median: 2.81, source: yt("baivC05O5xs"),
    note: { sq: "Ditë me dy aksione: në mesditë protestë me vezë para Kuvendit dhe rikthimi i PD-së nga bojkoti; në mbrëmje marshimi rimerr forcë, me thirrje të fortë për mobilizimin e 23 korrikut.", en: "A day with two actions: a midday egg-throwing protest outside Parliament and the opposition's return from its boycott; in the evening the march rebounds, with a strong call to mobilize on 23 July." } },
  { day: 52, date: "2026-07-21", saturday: false, peak: 5.00, mean: 2.79, median: 2.67, source: yt("8MeBoqs3Yhk"),
    note: { sq: "Nga podiumi kritikohet Paketa e Maleve, në të njëjtën ditë kur mjekrra e mbron atë në Theth; thirrja për mobilizimin te Kuvendi më 23 korrik, në orën 08:00, bëhet eksplicite.", en: "From the podium the Mountain Package is criticized, the same day Rama defends it in Theth; the call to mobilize outside Parliament on 23 July, at 08:00, becomes explicit." } },
  { day: 53, date: "2026-07-22", saturday: false, peak: 5.66, mean: 3.11, median: 3.01, source: yt("29710sUIVdU"),
    note: { sq: "Marshimi drejt Kuvendit pas një flamuri të gjatë kuq e zi; thirrja përfundimtare zgjidh orët kontradiktore të mëparshme, duke caktuar mbledhjen para Kuvendit nesër në orën 08:30.", en: "The march reaches Parliament behind a long red-and-black banner; the final call resolves the earlier conflicting times, settling on a gathering outside Parliament tomorrow at 08:30." } },
  { day: 54, date: "2026-07-23", saturday: false, peak: 6.04, mean: 3.17, median: 3.11, source: yt("xxG6yJ8Z0JI"),
    note: { sq: "Ditë me dy aksione: në mëngjes protestuesit përballen me dhunë shtazarake nga policia te Kuvendi, me gaz lotsjellës e top uji dhe (sipas mediave) deri në 23 të shoqëruar; në mbrëmje marshimi del po aq i fortë sa i djeshmi dhe mbyllet pa asnjë incident të ri, shenjë se dhuna e mëngjesit s'i largoi njerëzit nga sheshi.", en: "A day with two actions: in the morning protesters face savage police violence outside Parliament, with tear gas, water cannon and, according to media reports, up to 23 people detained; in the evening turnout holds as strong as the day before, a sign the morning's violence didn't keep people away, and the march closes without a repeat incident." },
    noteLink: { href: "https://www.youtube.com/watch?v=FES5uF0hXhs", word: { sq: "Kuvendi", en: "Parliament" } } },
  { day: 55, date: "2026-07-24", saturday: false, peak: 6.40, mean: 3.34, median: 3.09, source: yt("33F1BJsg-BM"),
    note: { sq: "Mjekrra i prezanton dokumentin “Besa” organizatës me një urrejtje të nxehtë ndaj së bukurës, si përgjigje ndaj protestave; sheshi e refuzon të njëjtën mbrëmje, duke thënë se besa është thyer prej kohësh dhe dorëheqja mbetet e panegociueshme.", en: "Rama presents the “Besa” document to the Socialist parliamentary group and cabinet, framed as a response to the protests; the square rejects it that same evening, saying trust was broken long ago and resignation remains non-negotiable." } },
  { day: 56, date: "2026-07-25", saturday: true, peak: 7.64, mean: 3.35, median: 3.18, source: yt("BCfuFy-sXW0"),
    note: { sq: "E shtuna sjell pikun më të lartë që nga e shtuna e kaluar, rreth 19% mbi një ditë më parë; një kopje e “Besës” shqyhet para Kryeministrisë, ndërsa marshimi ndryshon rrugë drejt Komisariatit Nr. 3, duke kërkuar lirimin e të ndaluarve nga dita e 54-të.", en: "Saturday brings the highest peak since the previous Saturday, about 19% above the day before; a copy of “Besa” is torn up outside the PM's office, while the march changes route to Police Station No. 3, demanding the release of day 54's detainees." } },
  { day: 57, date: "2026-07-26", saturday: false, peak: 5.20, mean: 3.06, median: 3.04, source: yt("sYLsq3E6jP8"),
    note: { sq: "E diela sjell vazhdimësi të qetë pas së shtunës: nga Skënderbeu te Kryeministria jehojnë parullat “Ju erdhi fundi” dhe “Parlamenti i krimit”; marshimi nëpër qendër mbyllet pa asnjë incident dhe bëhet urë drejt aksionit para Kuvendit të nesërmen në mëngjes.", en: "Sunday brings a quiet continuation after Saturday: from Skanderbeg Square to the PM's office echo the chants “your time is up” and “parliament of crime”; the march through the centre closes without incident and becomes the bridge to the next morning's Parliament action." } },
  { day: 58, date: "2026-07-27", saturday: false, peak: 5.52, mean: 2.62, median: 2.38, source: yt("YRl9PvsjWFY"),
    note: { sq: "Ditë me dy aksione: në mëngjes protestuesit hedhin vezë drejt Kuvendit gjatë seancës së fundit plenare, policia përgjigjet me spërkatëse piperi dhe shoqërime, pastaj protestuesit marshojnë te Ministria e Brendshme dhe Komisariati Nr. 1 për lirimin e të ndaluarve; në mbrëmje marshimi kthehet te formati i zakonshëm nga Skënderbeu te Kryeministria dhe mbyllet me thirrjen “Nesër më shumë”.", en: "A day with two actions: in the morning protesters throw eggs outside Parliament during the final plenary sitting, police respond with pepper spray and escorts, and protesters then march on to the Interior Ministry and Police Station No. 1 demanding the detainees' release; in the evening the march returns to its usual format from Skanderbeg Square to the PM's office and closes with the call “more tomorrow”." },
    noteLink: { href: "https://www.youtube.com/watch?v=b-4gr2v8E9g", word: { sq: "Kuvendit", en: "Parliament" } } },
  { day: 59, date: "2026-07-28", saturday: false, peak: 4.72, mean: 2.88, median: 2.86, source: yt("vd-ViLr9I_w"),
    note: { sq: "E marta kthehet te një aksion i vetëm mbrëmjeje pas ditës me dy aksione te Kuvendi: në bulevard shtrohet mesazhi gjigant “DORËHEQJE” përballë Kryeministrisë, ndërsa marshimi kalon nga Rruga e Elbasanit dhe stadiumi Air Albania drejt Kuvendit dhe mbyllet me thirrjen “Nesër më shumë”.", en: "Tuesday returns to a single evening action after Monday's two actions at Parliament: a giant “RESIGN” message is laid out on the boulevard facing the PM's office, while the march passes Rruga e Elbasanit and the Air Albania stadium toward Parliament and closes with the call “more tomorrow”." } },
  { day: 60, date: "2026-07-29", saturday: false, peak: 6.16, mean: 3.06, median: 2.97, source: yt("YYLb6Kedcxw"),
    note: { sq: "Dita e 60-të shënon dy muaj protestë të pandërprerë: marshimi arrin te Sheshi Willson me këngë patriotike e mesazhe mbështetjeje për diasporën, ndërsa gazetarja e Channel 4 Lindsey Hilsum e pyet mjekrrën për protestuesit që i dalin çdo natë prej pothuajse 60 ditësh.", en: "Day 60 marks two uninterrupted months of protest: the march reaches Willson Square with patriotic songs and messages of support for the diaspora, while Channel 4's Lindsey Hilsum asks Rama about protesters showing up outside his office almost every night for nearly 60 days." } },
  { day: 61, date: "2026-07-30", saturday: false, peak: 4.32, mean: 2.44, median: 2.30, source: yt("OmGJWdl7cvM"),
    note: { sq: "E enjtja bie pas jubileut dymujor, ritëm i pritshëm nate; risia është thirrja e hapur për 1 gusht, kur qytetarë nga mbarë Shqipëria ftohen të bashkohen, ndërsa diaspora po niset drejt Tiranës për protestën kombëtare.", en: "Thursday dips after the two-month milestone, an expected nightly rhythm; the news is the open call for 1 August, when citizens from across Albania are invited to join while the diaspora heads to Tirana for the national protest." } },
  { day: 62, date: "2026-07-31", saturday: false, peak: 5.61, mean: 2.88, median: 2.80, source: yt("BFI628pGRdk"),
    note: { sq: "E premtja sjell rimëkëmbje të gjerë në çdo tregues, para aksionit të 1 gushtit: marshimi zgjatet deri te shkolla “1 Maji” në Ali Demi, ndërsa parulla “Rama në burg, Berisha në burg” vazhdon si përherë të refuzojë të dyja polet politike; e shtuna paralajmërohet si aksion për Shqipërinë, jo për një parti.", en: "Friday brings a broad rebound across every measure ahead of the 1 August action: the march extends to the “1 Maji” school in Ali Demi, while the chant “Rama in prison, Berisha in prison” continues, as always, rejecting both political poles; Saturday is billed as an action for Albania, not for a party." } },
  { day: 63, date: "2026-08-01", saturday: true, peak: 6.10, mean: 3.29, median: 3.19, source: yt("yTWeDcffAx0"),
    note: { sq: "E shtuna sjell aksionin kombëtar të premtuar për diasporën: banderola gjigante “Shqiptarët e bashkuar, pushteti i tmerruar” dhe flamuri i gjatë shoqërojnë marshimin nga Sheshi Skënderbej te Kryeministria; aktivistë thërrasin qytetarët e 15 bashkive të vogla të bashkohen, ndërsa për të nesërmen njoftohet protestë e veçantë në Shkodër.", en: "Saturday delivers the promised diaspora-focused national action: the giant banner “Albanians united, those in power terrified” and a long flag banner accompany the march from Skanderbeg Square to the PM's office; activists call on citizens from 15 small municipalities to join, while a separate Shkodër protest is announced for the next day." } },
  { day: 64, date: "2026-08-02", saturday: false, peak: 6.82, mean: 2.86, median: 2.59, source: yt("nh4LON9uHcs"),
    note: { sq: "E diela rikthen qarkun e zakonshëm pas fundjavës së diasporës, me bazë më të ulët se e shtuna, por kulm më të dendur në rrugët e ngushta të ish-Bllokut; nga Firencja, një e re e diasporës thotë para Kryeministrisë: “Sot është dita ime e parë e pushimeve dhe ku ka vend më të bukur për t'i kaluar se këtu?” Marshimi mban pankartën “Ne thamë arresto Ballukun, jo liro Beqajn”.", en: "Sunday returns to the usual central circuit after the diaspora weekend, on a lower baseline than Saturday but with a denser crest in the narrow streets of the former Blloku; outside the PM's office a young woman from the Florence diaspora says: “Today is my first day of holiday, and where is there a better place to spend it than here?” The march carries the placard “We said arrest Balluku, not release Beqaj”." } },
  { day: 65, date: "2026-08-03", saturday: false, peak: 7.04, mean: 3.07, median: 2.94, source: yt("ruo4KgfUFBY"),
    note: { sq: "E hëna ngre bazën e dukshme edhe pak mbi të dielën, me valë më pak të qëndrueshme: nga sheshi kërkohen qeveri kalimtare, zgjedhje të lira dhe ndryshim sistemi, ndërsa mbyllja njofton mobilizimin e madh me diasporën më 14-16 gusht; rikthimi i tretë i madh i diasporës pas 20 qershorit dhe 4 korrikut.", en: "Monday lifts the visible baseline slightly above Sunday, with a less sustained wave: the square demands a transitional government, free elections and system change, while the closing call announces the large mobilization with the diaspora on 14-16 August, the third major diaspora return after 20 June and 4 July." } },
  { day: 66, date: "2026-08-04", saturday: false, peak: 5.17, mean: 2.45, median: 2.19, source: yt("afwu1c4_Zns"),
    note: { sq: "Marshimi nëpër qendër mbyllet te Sheshi Nënë Tereza, ku jehon “Shqipëria kërkon Revolucion”; thirrjet godasin edhe patronazhistët, ndërsa SPAK-ut i kërkohet të arrestojë politikanët e korruptuar.", en: "The march through the centre closes at Mother Teresa Square, where “Albania demands Revolution” echoes; the chants also target the patronage networks, while SPAK is called on to arrest the corrupt politicians." } },
  { day: 67, date: "2026-08-05", saturday: false, peak: 5.17, mean: 2.52, median: 2.29, source: yt("vfN1F1jkFQQ"),
    note: { sq: "E mërkura çon marshimin drejt Liqenit Artificial dhe Sheshit Willson, ndërsa nga kolona jehojnë “Poshtë diktatura” dhe “Qeveri e krimit”; banderolat mbajnë thirrjen “Edi Rama dorëhiqu”.", en: "Wednesday takes the march out toward the Artificial Lake and Willson Square, while the column echoes with “Down with the dictatorship” and “Government of crime”; the banners carry the call “Edi Rama, resign”." } },
  { day: 68, date: "2026-08-06", saturday: false, peak: 3.57, mean: 2.80, median: 2.76, source: yt("GEQaHIOJSps"),
    note: { sq: "E enjtja sjell paralajmërimin për përshkallëzim dhe bllokim rrugësh nëse mjekrra nuk largohet; marshimi i gjatë drejt ish-Bllokut ecën nën parullat “Atdheu nuk shitet” dhe “Bashkimi bën fuqinë”.", en: "Thursday brings a warning of escalation and road blockades if Rama does not go; the long march toward the former Blloku moves behind the chants “The homeland is not for sale” and “Unity makes strength”." } },
  { day: 69, date: "2026-08-07", saturday: false, peak: 3.13, mean: 2.21, median: 2.13, source: yt("lxvRDQEWpX4"),
    note: { sq: "E premtja mban të njëjtën kërkesë: kolona mbush Bulevardin Dëshmorët e Kombit me flamuj e banderola dorëheqjeje, ndërsa kulmi i mbrëmjes dhe baza e dukshme bien nën ditët e fundit.", en: "Friday holds the same demand: the column fills Bulevardi Dëshmorët e Kombit with flags and resignation banners, while the evening's crest and the visible baseline both fall below recent days." } },
  { day: 70, date: "2026-08-08", saturday: true, peak: 3.70, mean: 2.37, median: 2.30, source: yt("YptXeh_mNLI"),
    note: { sq: "E shtuna rikthen rritjen në çdo tregues, në javën e dhjetë të protestës: kulmi zë kolonën e dendur në bulevard nën banderolën “Shqiptarët e bashkuar”, ndërsa vala më e fortë nis me marshimin nëpër rrugët e qendrës.", en: "Saturday brings a rebound across every measure, in the tenth week of protest: the crest catches the dense column on the boulevard beneath the “Shqiptarët e bashkuar” banner, while the strongest stretch begins with the march through the central streets." } },
  { day: 71, date: "2026-08-09", saturday: false, peak: 2.88, mean: 2.33, median: 2.19, source: yt("OzlnNgK-_CY"),
    note: { sq: "E diela nis me fjalime para Kryeministrisë dhe çon marshimin pranë Drejtorisë së Policisë dhe ambasadave të Serbisë e të Ukrainës, ku shpaloset mesazhi “Rruga Dardania e Lirë” dhe jehojnë thirrjet “UÇK”.", en: "Sunday opens with speeches outside the PM's office and takes the march past the police directorate and the Serbian and Ukrainian embassies, where the message “Rruga Dardania e Lirë” is unfurled and “UÇK” chants echo." } },
  { day: 72, date: "2026-08-10", saturday: false, peak: 5.80, mean: 2.78, median: 2.67, source: yt("l5hpFvB8lCU"),
    note: { sq: "E hëna e ngre kulmin ndjeshëm mbi ditët e fundit: pas fjalimeve te Kryeministria, marshimi nëpër akset kryesore bllokon përkohësisht qarkullimin, ndërsa nga kolona jehon “Nuk tërhiqemi deri në rrëzimin e Ramës”.", en: "Monday brings the crest back well above recent days: after the speeches outside the PM's office, the march through the main arteries temporarily blocks traffic, while the column echoes with “We will not withdraw until Rama falls”." } },
  { day: 73, date: "2026-08-11", saturday: false, peak: 4.26, mean: 2.75, median: 2.74, source: yt("BPaRrfbGvlI"),
    note: { sq: "E marta zgjeron platformën përtej dorëheqjes: nga podiumi kërkohet kushtetutë e re, ndërsa fjalimet lidhin 73 ditët e protestës me korrupsionin, zbrazjen e vendit dhe shëndetësinë; kulmi bie, por baza qëndron pranë së hënës.", en: "Tuesday widens the platform beyond resignation: the podium calls for a new constitution, while the speeches tie the 73 days of protest to corruption, the emptying of the country and healthcare; the crest falls but the baseline holds close to Monday." } },
  { day: 74, date: "2026-08-12", saturday: false, peak: 3.44, mean: 2.39, median: 2.29, source: yt("M9UOefJX8po"),
    note: { sq: "E mërkura flet me banderola: “74 ditë, bulevardi flet” dhe “Ju përfaqësoni xhepat tuaj, jo Shqipërinë” shoqërojnë marshimin nga Sheshi Skënderbej, që pas një qarku të gjatë rikthehet në bulevard dhe mbyllet te Kryeministria.", en: "Wednesday speaks through banners: “74 days, the boulevard speaks” and “You represent your own pockets, not Albania” accompany the march from Skanderbeg Square, which after a long circuit returns to the boulevard and closes at the PM's office." } },
  { day: 75, date: "2026-08-13", saturday: false, peak: 5.59, mean: 2.69, median: 2.58, source: yt("b8w-zuVD6SU"),
    note: { sq: "E enjtja i reziston të nxehtit: nga sheshi kërkohet ultimatum për mjekrrën dhe bashkim nga veriu në jug, ndërsa fjalimet lidhin 75 ditët me korrupsionin, institucionet e dobëta dhe kërkesën për kushtetutë të re.", en: "Thursday holds out against the heat: the square calls for an ultimatum to Rama and for unity from north to south, while the speeches tie the 75 days to corruption, weak institutions and the demand for a new constitution." } },
  { day: 76, date: "2026-08-14", saturday: false, peak: 6.17, mean: 2.97, median: 2.52, source: yt("o38QqiZ9b18"),
    note: { sq: "Nis mobilizimi i diasporës i 14-16 gushtit: as i nxehti, as pushimet nuk e ndalin kolonën që mbush bulevardin drejt Kryeministrisë, nën pankartën “76 ditë, koha nuk na hesht” dhe thirrjet për një shtator më të fortë.", en: "The 14-16 August diaspora mobilization opens: neither the heat nor the holidays stop the column filling the boulevard toward the PM's office, beneath the placard “76 ditë, koha nuk na hesht” and calls for a stronger September." } },
  { day: 77, date: "2026-08-15", saturday: true, peak: 5.54, mean: 3.21, median: 2.68, source: yt("gf-m36CU1_o"),
    note: { sq: "E shtuna, dita e mesme e mobilizimit, shpalos flamurin gjigant në Bulevardin Dëshmorët e Kombit, ku protestues nga Nju Jorku deri në Divjakë marshojnë nën thirrjet “Dorëheqje”, “Revolucion” dhe “Shqipëri e re”, ndërsa nga sheshi thuhet se shqiptarët “e vranë frikën”.", en: "Saturday, the middle day of the mobilization, unrolls the giant flag down Bulevardi Dëshmorët e Kombit, where protesters from New York to Divjaka march beneath the chants “Dorëheqje”, “Revolucion” and “Shqipëri e re”, while the square says Albanians have “killed fear”." } },
  { day: 78, date: "2026-08-16", saturday: false, peak: 7.91, mean: 3.23, median: 2.87, source: yt("l7Nphe_e2uI"),
    note: { sq: "E diela mbyll tri ditët e diasporës me kulmin më të lartë që nga 18 korriku: bulevardi mbushet me flamuj, banderola dhe flamingot rozë të “Revolucionit të Flamingove”, ndërsa nga sheshi thuhet se askush nuk largohet pa u ndërruar e gjithë klasa politike.", en: "Sunday closes the diaspora's three days with the highest crest since 18 July: the boulevard fills with flags, banners and the pink flamingos of the “Flamingo Revolution”, while the square says no one leaves until the whole political class changes." } },
  { day: 79, date: "2026-08-17", saturday: false, peak: 4.50, mean: 2.47, median: 2.34, source: yt("LUSm9CYZj7c"),
    note: { sq: "E hëna bie nën fundjavën e diasporës, por mesazhi ashpërsohet ndaj gjithë klasës politike: para Kryeministrisë shkruhet “Rama në burg, Berisha në burg”.", en: "Monday falls below the diaspora weekend, but the message hardens against the whole political class: “Rama në burg, Berisha në burg” is written out in front of the PM's office." } },
  { day: 80, date: "2026-08-18", saturday: false, peak: 6.46, mean: 2.85, median: 2.66, source: yt("R9F_PD9ex0Q"),
    note: { sq: "80 ditë: pas fjalimeve te Kryeministria, marshimi ndalon edhe para selisë së PD-së, ku opozita cilësohet e shitur; kërkohet qeveri teknike dhe SPAK-ut i kërkohet të prekë “peshqit e mëdhenj”.", en: "80 days: after the speeches at the PM's office, the march also stops outside the Democratic Party headquarters, where the opposition is called sold out; the demands are a technical government and SPAK action against the “big fish”." } },
  { day: 81, date: "2026-08-19", saturday: false, peak: 5.55, mean: 2.63, median: 2.36, source: yt("uO_AZJKr8Eg"),
    note: { sq: "E mërkura shton në platformë pensionet, emigrimin dhe ekonominë, ndërsa marshimi mbyllet me “Shqiptarët e bashkuar, pushteti i tmerruar” dhe “Arrestoni Ramën, arrestoni Ballukun”.", en: "Wednesday adds pensions, emigration and the economy to the platform, while the march closes with “Shqiptarët e bashkuar, pushteti i tmerruar” and “Arrestoni Ramën, arrestoni Ballukun”." } },
  { day: 82, date: "2026-08-20", saturday: false, peak: 4.16, mean: 2.54, median: 2.35, source: yt("8mqIQ5OuYNA"),
    note: { sq: "E enjtja kërkon dorëheqje, kushtetutë të re dhe qeveri tranzitore pas saj; nga podiumi flasin një mësues për shkollën e shëndetësinë dhe një ish-sportist i kthyer nga Franca, që thotë se shqiptarët po dëbohen çdo ditë.", en: "Thursday demands resignation, a new constitution and a transitional government after it; from the podium a teacher speaks on schools and healthcare and an ex-athlete back from France says Albanians are being driven out every day." } },
  { day: 83, date: "2026-08-21", saturday: false, peak: 4.06, mean: 2.45, median: 2.35, source: yt("RARyOz5BHSw"),
    note: { sq: "E premtja njofton shtatorin: një pankartë te bulevardi thërret për prani masive para Parlamentit më 10, 17 dhe 24 shtator, në orën 08:00, ndërsa marshimi nis nën banderolat “Edi Rama dorëhiqu” dhe “Shqipëri e re”.", en: "Friday announces September: a placard on the boulevard calls for a mass presence outside Parliament on 10, 17 and 24 September at 08:00, while the march sets off beneath the banners “Edi Rama dorëhiqu” and “Shqipëri e re”." } },
  { day: 84, date: "2026-08-22", saturday: true, peak: 4.03, mean: 2.32, median: 2.19, source: yt("cLeqRvMn15U"),
    note: { sq: "E shtuna rendit gjithë paketën e kërkesave: dorëheqje, qeveri tranzitore 12-mujore jopartiake dhe shfuqizim i ndryshimeve zgjedhore të 2008-ës, i ligjit për zonat e mbrojtura, i investitorit strategjik dhe i Paketës së Maleve, nën thirrjen “Shqipëria kërkon revolucion”.", en: "Saturday lays out the full demand package: resignation, a 12-month non-partisan transitional government and repeal of the 2008 electoral changes, the protected-areas law, the strategic-investor law and the Mountain Package, beneath the chant “Shqipëria kërkon revolucion”." } },
  { day: 85, date: "2026-08-23", saturday: false, peak: 3.64, mean: 2.59, median: 2.53, source: yt("O9NG7tW3b4s"),
    note: { sq: "E diela çon fjalimet nga Kryeministria në marshim nëpër rrugët kryesore, me dorëheqjen si kërkesë të panegociueshme dhe thirrjet “Arrestoni Ramën” e “Rama në burg, Berisha në burg”; nga sheshi premtohet një shtator më i fortë.", en: "Sunday carries the speeches from the PM's office into a march through the main streets, with resignation as the non-negotiable demand and the chants “Arrestoni Ramën” and “Rama në burg, Berisha në burg”; the square promises a stronger September." } },
  { day: 86, date: "2026-08-24", saturday: false, peak: 5.20, mean: 2.96, median: 2.97, source: yt("YmaLOqDqekA"),
    note: { sq: "E hëna e sjell platformën me pesë kërkesa te Kryeministria dhe i vë mjekrrës një afat treditor për t'u përgjigjur ose për të dhënë dorëheqjen, ndërsa bulevardi mban një nga sinjalet më të qëndrueshme të fundit të gushtit.", en: "Monday brings the five-demand platform to the PM's office and gives Rama a three-day deadline to respond or resign, while the boulevard holds one of the steadiest signals of late August." } },
  { day: 87, date: "2026-08-25", saturday: false, peak: 4.20, mean: 2.58, median: 2.56, source: yt("XSvEwzaT_WY"),
    note: { sq: "E marta hap mbledhjen e firmave për referendumin që shfuqizon ligjin e zonave të mbrojtura, ndërsa nga podiumi studentët, pedagogët dhe mësuesit ftohen të mobilizohen në shtator dhe Pakti për Universitetin quhet i dështuar.", en: "Tuesday opens the signature drive for a referendum to repeal the protected-areas law, while from the podium students, lecturers and teachers are called to mobilize in September and the Pact for the University is called a failure." } },
  { day: 88, date: "2026-08-26", saturday: false, peak: 4.74, mean: 2.70, median: 2.66, source: yt("nhqOBCvhR4c"),
    note: { sq: "E mërkura ndalon marshimin edhe para Drejtorisë së Policisë së Tiranës, ku arrestimi i një biznesmeni kthehet në temë dhe kërkohet që hetimet të prekin zyrtarët e lartë, ndërsa pankartat ironizojnë komunikimin qeveritar dhe “Pasqyra Albania”.", en: "Wednesday halts the march outside the Tirana police directorate too, where a businessman's arrest becomes a theme and the demand is for investigations to reach senior officials, while the placards mock government communication and “Pasqyra Albania”." } },
  { day: 89, date: "2026-08-27", saturday: false, peak: 4.01, mean: 2.42, median: 2.32, source: yt("jWKGGGYvqUg"),
    note: { sq: "E enjtja zhvendos fjalën te kostoja e jetesës, banesat e shtrenjta dhe perspektiva e ngushtë e të rinjve, ndërsa pankartat godasin SPAK-un dhe korrupsionin krahas kërkesës për arrestimin e Ramës e të Ballukut.", en: "Thursday shifts the speeches to the cost of living, expensive housing and the narrow prospects facing young people, while the placards hit SPAK and corruption alongside the demand to arrest Rama and Balluku." } },
  { day: 90, date: "2026-08-28", saturday: false, peak: 3.53, mean: 2.46, median: 2.44, source: yt("XnTVa50eNC0"),
    note: { sq: "Dita e 90-të kërkon ndryshim sistemi, jo vetëm dorëheqje: nga sheshi kërkohet një Shqipëri e udhëhequr nga të rinjtë e jo nga partitë, ndërsa satira godet “Besën” dhe gjithë klasën politike.", en: "Day 90 demands a change of system, not just a resignation: the square calls for an Albania led by its young people rather than by the parties, while the satire targets “Besa” and the whole political class." } },
  { day: 91, date: "2026-08-29", saturday: true, peak: 4.21, mean: 2.48, median: 2.27, source: yt("sBedodX4r1o"),
    note: { sq: "E shtuna flet për qëndresë, “Koha nuk na lodh, na forcon”, me pjesëmarrjen e diasporës dhe të të rinjve në qendër të fjalimeve; nga sheshi caktohet 12 shtatori si mobilizimi i ardhshëm kombëtar.", en: "Saturday speaks of endurance, “Koha nuk na lodh, na forcon”, with diaspora and youth participation running through the speeches; from the square 12 September is set as the next national mobilization." } },
  { day: 92, date: "2026-08-30", saturday: false, peak: 4.46, mean: 2.79, median: 2.27, source: yt("c_4LpG6Q5rE"),
    note: { sq: "E diela e fundit e gushtit i lë shtatorit përshkallëzimin e radhës: te Kryeministria përsëriten kërkesat për dorëheqje dhe thirrjet drejt studentëve e pedagogëve për t'u bashkuar.", en: "The last Sunday of August leaves the next escalation to September: at the PM's office the resignation demands are repeated, along with the calls for students and lecturers to join." } },
  { day: 93, date: "2026-08-31", saturday: false, peak: 3.43, mean: 2.42, median: 2.20, source: yt("gh4YWCWaUfI"),
    note: { sq: "E hëna marshon nën “Rama ciao” dhe flet për mosbindje civile: nga sheshi caktohen dita e 100-të më 7 shtator dhe një mobilizim më i gjerë më 12 shtator.", en: "Monday marches beneath “Rama ciao” and talks of civil disobedience: the square sets day 100 on 7 September and a wider mobilization on 12 September." } },
  { day: 94, date: "2026-09-01", saturday: false, peak: 4.39, mean: 2.96, median: 2.66, source: yt("_RbgKeaFTts"),
    note: { sq: "E marta përqendrohet te hyrjet e Kryeministrisë, ndërsa Rama është brenda; pas ndërhyrjes së policisë disa protestues shoqërohen dhe marshimi vijon te Komisariati Nr. 1 në solidaritet me ta.", en: "Tuesday concentrates at the entrances of the PM's office while Rama is inside; after police intervene, several protesters are taken in and the march moves on to Police Station No. 1 in solidarity with them." } },
  { day: 95, date: "2026-09-02", saturday: false, peak: 4.90, mean: 2.69, median: 2.64, source: yt("HbGqBIEstcs"),
    note: { sq: "E mërkura kërkon lirimin e të ndaluarve: pas rrethimit simbolik të Kryeministrisë, studentët i prijnë marshimit deri te Blloku i Sigurisë në rrugën Mine Peza.", en: "Wednesday demands the detainees' release: after a symbolic encirclement of the PM's office, students lead the march to the detention block on Mine Peza Street." } },
  { day: 96, date: "2026-09-03", saturday: false, peak: 4.69, mean: 2.70, median: 2.51, source: yt("JqYOG7M5OS4"),
    note: { sq: "E enjtja vijon me kërkesën për lirimin e protestuesve të ndaluar, ndërsa thirret tubim para Gjykatës së Tiranës nesër në orën 10:00, për seancën e 14 të arrestuarve.", en: "Thursday keeps up the demand to free the detained protesters, while a gathering is called outside the Tirana court tomorrow at 10:00 for the hearing of the 14 arrested." } },
  { day: 97, date: "2026-09-04", saturday: false, peak: 4.41, mean: 2.53, median: 2.32, source: yt("2w3Hg9AqIg4"),
    note: { sq: "Gjykata e shpall të paligjshëm arrestimin e 14 protestuesve dhe i liron pa masë sigurie; në mbrëmje sheshi thërret për tubim më të madh më 7 shtator dhe për qeveri teknike.", en: "The court rules the arrest of the 14 protesters unlawful and releases them without security measures; in the evening the square calls for a bigger gathering on 7 September and a technical government." } },
  { day: 98, date: "2026-09-05", saturday: true, peak: 4.30, mean: 2.66, median: 2.38, source: yt("JmBsr_-seiM"),
    note: { sq: "E shtuna lidh kërkesën për dorëheqje me pronat publike dhe zonat e mbrojtura: nga sheshi njoftohet rikthimi në Rrjoll më 12 shtator dhe i kërkohet SPAK-ut të hetojë ndërtimet e kontestuara, para marshimit nëpër Tiranë.", en: "Saturday ties the resignation demand to public land and protected areas: the square announces a return to Rrjoll on 12 September and calls on SPAK to investigate the disputed construction, before a march through Tirana." } },
  { day: 99, date: "2026-09-06", saturday: false, peak: 3.85, mean: 2.49, median: 2.20, source: yt("6WSQsxDW7Kc"),
    note: { sq: "E diela kritikon njëkohësisht qeverinë dhe opozitën; nga sheshi thirret tubim kombëtar për ditën e 100-të më 7 shtator dhe protestë para Kuvendit më 8 shtator, për seancën e orës 17:00.", en: "Sunday criticizes the government and the opposition alike; the square calls a national gathering for day 100 on 7 September and a protest at Parliament on 8 September, for its 17:00 session." } },
  { day: 100, date: "2026-09-07", saturday: false, peak: 4.75, mean: 2.78, median: 2.62, source: yt("ACKyhkokb3U"),
    note: { sq: "Dita e 100-të shënohet me rrethimin simbolik të Kryeministrisë: gratë lidhin duart në zinxhir njerëzor dhe protestuesit parakalojnë me flakadanë.", en: "Day 100 is marked with a symbolic encirclement of the PM's office: women link hands in a human chain and protesters parade with flares." } },
  { day: 101, date: "2026-09-08", saturday: false, peak: 6.20, mean: 3.45, median: 2.97, source: yt("ew08NLe6Mdc"),
    note: { sq: "Të martën protestohet te Kuvendi në ditën e hapjes së sesionit, ku makinat goditen me vezë; në mbrëmje marshimi kalon te Kryeministria dhe mbërrin te Drejtoria e Policisë për lirimin e rreth 20 të shoqëruarve, sipas organizatorëve.", en: "Tuesday protests at Parliament as the session opens, where cars are pelted with eggs; in the evening the march passes the PM's office and reaches the police directorate to demand the release of around 20 people taken in, according to the organizers." } },
  { day: 102, date: "2026-09-09", saturday: false, peak: 3.57, mean: 2.40, median: 2.30, source: yt("B1ByO6-xz2g"),
    note: { sq: "E mërkura ndahet mes bllokimit të Unazës së Vogël dhe marshimit drejt Kryeministrisë, me thirrje për tubimin e diasporës më 12 shtator; policia njofton 16 të shoqëruar, një të arrestuar dhe 15 të proceduar në gjendje të lirë.", en: "Wednesday splits between a Small Ring roadblock and a march on the PM's office, with calls to join the diaspora gathering on 12 September; police report 16 people taken in, one arrested and 15 investigated without detention." } },
  { day: 103, date: "2026-09-10", saturday: false, peak: 5.44, mean: 2.51, median: 2.30, source: yt("mH7lBRp9Kxk"),
    note: { sq: "E enjtja marshon nga Kryeministria drejt Sheshit Nënë Tereza, me pankarta kundër ndërrimit të ministrave dhe për hetimin e kontratave në shëndetësi, ndërsa pritet tubimi i diasporës të shtunën.", en: "Thursday marches from the PM's office toward Mother Teresa Square, with placards against the reshuffling of ministers and for an investigation into healthcare contracts, as Saturday's diaspora gathering approaches." } },
  { day: 104, date: "2026-09-11", saturday: false, peak: 4.59, mean: 2.64, median: 2.38, source: yt("CIlnLPdqEj8"),
    note: { sq: "E premtja mbyllet me thirrje për pjesëmarrje më të madhe në protestën kombëtare të nesërme, ndërsa emigrantë rrugës për në Shqipëri raportojnë se u ndaluan në Mal të Zi.", en: "Friday ends with calls for a bigger turnout at the next day's national protest, while emigrants on their way to Albania report being stopped in Montenegro." } },
  { day: 105, date: "2026-09-12", saturday: true, peak: 10.80, mean: 4.20, median: 3.96, source: yt("n23uXiSxtQE"),
    note: { sq: "Protesta kombëtare sjell diasporën në marshimin nga Sheshi Skënderbej te Kryeministria; në vend të marshimit të zakonshëm, protestuesit qëndrojnë para ndërtesës, e rrethojnë dhe thërrasin për mosbindje civile, ndërsa një pjesë bllokon Unazën e Vogël.", en: "The national protest brings the diaspora into the march from Skanderbeg Square to the PM's office; instead of the usual onward march, protesters stay outside the building, surround it and call for civil disobedience, while some block the Small Ring road." } },
  { day: 106, date: "2026-09-13", saturday: false, peak: 4.08, mean: 2.77, median: 2.71, source: yt("iomHIIf5yrE"),
    note: { sq: "E diela sjell sërish diasporën në shesh dhe në marshim; nga sheshi thirret një javë mosbindjeje civile dhe tubim nesër në orën 18:30.", en: "Sunday brings the diaspora back to the square and the march; the square calls for a week of civil disobedience and a gathering tomorrow at 18:30." } },
  { day: 107, date: "2026-09-14", saturday: false, peak: 4.65, mean: 2.71, median: 2.61, source: yt("Uopuo1Iddao"),
    note: { sq: "E hëna nis që në mëngjes me bllokimin e rrugës te Zogu i Zi, ku policia ndërhyn pranë gjimnazit “Qemal Stafa” dhe shoqëron protestues; në mbrëmje marshimi shkon nga Kryeministria te Blloku i Sigurisë në Mine Peza, në solidaritet me të ndaluarit.", en: "Monday starts in the morning with a road blockade at Zogu i Zi, where police intervene near the Qemal Stafa high school and take protesters in; in the evening the march goes from the PM's office to the Mine Peza detention block in solidarity with those detained." } },
  { day: 108, date: "2026-09-15", saturday: false, peak: 4.89, mean: 2.69, median: 2.46, source: yt("KXWNH_tQPAs"),
    note: { sq: "E marta i mban në shesh edhe pjesëtarët e diasporës, që, sipas organizatorëve, qëndrojnë në Tiranë deri më 17 shtator, ndërsa para Kryeministrisë kërkohet qeveri teknike me mandat njëvjeçar dhe shfuqizimi i ligjeve të kontestuara.", en: "Tuesday keeps the diaspora participants in the square too, in Tirana until 17 September according to the organizers, while outside the PM's office the demand is a technical government with a one-year mandate and the repeal of the disputed laws." } },
  { day: 109, date: "2026-09-16", saturday: false, peak: 4.34, mean: 2.70, median: 2.53, source: yt("xAE7lGjs8tQ"),
    note: { sq: "E mërkura e mbyll marshimin te Blloku i Sigurisë në Mine Peza me kërkesën për lirimin e të ndaluarve, ndërsa nga sheshi thirret tubim para Kuvendit të enjten në orën 10:00, në ditën e seancës plenare.", en: "Wednesday ends the march at the Mine Peza detention block with the demand to free those detained, while the square calls a gathering outside Parliament on Thursday at 10:00, on the day of the plenary session." } },
  { day: 110, date: "2026-09-17", saturday: false, peak: 4.94, mean: 2.93, median: 2.91, source: yt("73xeOPE5V6c"),
    note: { sq: "E enjtja nis në mëngjes para Kuvendit gjatë seancës plenare, ndërsa gjykata i shpall të paligjshme arrestimet e 14 shtatorit dhe i liron 12 protestuesit; në mbrëmje marshimi kalon në Rrugën e Elbasanit dhe mbërrin te Komisariati Nr. 1.", en: "Thursday starts in the morning outside Parliament during the plenary session, while the court rules the 14 September arrests unlawful and frees the 12 protesters; in the evening the march goes along Rruga e Elbasanit to Police Station No. 1." } },
  { day: 111, date: "2026-09-18", saturday: false, peak: 3.65, mean: 2.40, median: 2.28, source: yt("j2azmin8WaM"),
    note: { sq: "E premtja godet nismën e Ramës “Prania Besnike”: pankartat kërkojnë ministrat në SPAK, ndërsa marshimi nëpër Tiranë përsërit kërkesën për dorëheqje.", en: "Friday hits Rama's “Prania Besnike” initiative: the placards demand the ministers go to SPAK, while the march through Tirana repeats the resignation demand." } },
  { day: 112, date: "2026-09-19", saturday: true, peak: 4.59, mean: 2.58, median: 2.36, source: yt("OPGmt5cfxow"),
    note: { sq: "E shtuna marshon nga Kryeministria deri te Sheshi Nënë Tereza; nga sheshi thirren banorët e bashkive që do të shkrihen në protestë para Kuvendit më 8 tetor, ditën kur pritet të votohet harta e re territoriale.", en: "Saturday marches from the PM's office to Mother Teresa Square; the square calls residents of the municipalities set to be merged to a protest outside Parliament on 8 October, the day the new territorial map is expected to be voted." } },
  { day: 113, date: "2026-09-20", saturday: false, peak: 4.20, mean: 2.78, median: 2.65, source: yt("Os618Aq6Tmo"),
    note: { sq: "E diela marshon me studentët, gratë dhe vajzat në krye dhe me kërkesën “Anuloni ligjet!” për zonat e mbrojtura, investimet strategjike dhe Paketën e Maleve; nga sheshi thirret tubim para Kuvendit më 24 shtator.", en: "Sunday marches with students, women and girls at the front and the demand “Anuloni ligjet!” over the protected areas, strategic investments and the Mountain Package; the square calls a gathering outside Parliament on 24 September." } },
  { day: 114, date: "2026-09-21", saturday: false, peak: 4.72, mean: 2.76, median: 2.44, source: yt("HTOcZWpqD84"),
    note: { sq: "E hëna marshon nga Sheshi Skënderbej te Kryeministria dhe më pas në Bulevardin “Zogu i Parë”, para se të kthehet në shesh; thirrjet kërkojnë dorëheqjen e Ramës dhe mbështetjen e diasporës.", en: "Monday marches from Skanderbeg Square to the PM's office and then onto Zogu i Parë Boulevard, before returning to the square; the chants demand Rama's resignation and the diaspora's support." } },
  { day: 115, date: "2026-09-22", saturday: false, peak: 3.26, mean: 2.30, median: 2.22, source: yt("R7pfbmQWTaY"),
    note: { sq: "E marta marshon nga Sheshi Skënderbej te Kryeministria dhe në ish-Bllok me thirrjen “Arrestoni Ramën”, në ditën kur raportohen arrestime të krerëve të institucioneve në çështjen AKSHI.", en: "Tuesday marches from Skanderbeg Square to the PM's office and on into the former Blloku with the chant “Arrestoni Ramën”, on a day when arrests of institution heads in the AKSHI case are reported." } },
  { day: 116, date: "2026-09-23", saturday: false, peak: 2.84, mean: 2.31, median: 2.26, source: yt("DVtvZ1USbD8"),
    note: { sq: "E mërkura e çon marshimin deri para Kuvendit me thirrjen “Parlament i krimit”, ndërsa kërkohet qeveri kalimtare njëvjeçare; nga sheshi thirret aksion para Kuvendit nesër në mëngjes.", en: "Wednesday takes the march to Parliament with the chant “Parlament i krimit”, while the demand is a one-year transitional government; the square calls an action outside Parliament tomorrow morning." } },
  { day: 117, date: "2026-09-24", saturday: false, peak: 3.28, mean: 2.36, median: 2.26, source: yt("qXPKhAjCJv8"),
    note: { sq: "E enjtja nis në mëngjes para Kuvendit gjatë seancës plenare dhe vijon te Ministria e Brendshme, me përplasje me policinë dhe protestues të shoqëruar; në mbrëmje marshimi kthehet nga sheshi te Kryeministria.", en: "Thursday starts in the morning outside Parliament during the plenary session and continues to the Interior Ministry, with clashes with police and protesters taken in; in the evening the march goes from the square back to the PM's office." } },
  { day: 118, date: "2026-09-25", saturday: false, peak: 3.56, mean: 2.41, median: 2.26, source: yt("fjeTh-9vS5M"),
    note: { sq: "E premtja marshon me pankartën “Me SHISH e polici nuk e mbani dot këtë tirani” dhe me kërkesën që SPAK të hetojë shëndetësinë.", en: "Friday marches with the placard “Me SHISH e polici nuk e mbani dot këtë tirani” and the demand that SPAK investigate the health system." } },
  { day: 119, date: "2026-09-26", saturday: true, peak: 3.53, mean: 2.32, median: 2.17, source: yt("diZnf2oQeqQ"),
    note: { sq: "E shtuna e gjen rrugën të mbyllur nga kordoni i policisë pranë Liqenit Artificial gjatë ndeshjes Shqipëri-Bjellorusi; marshimi ndërron drejtim dhe në bulevard shkruhet “Arrestoni Ramën”.", en: "Saturday finds the road closed by a police cordon near the Artificial Lake during the Albania-Belarus match; the march changes direction and “Arrestoni Ramën” is written on the boulevard." } },
  { day: 120, date: "2026-09-27", saturday: false, peak: 5.23, mean: 3.00, median: 2.70, source: yt("tDFUD_zGoc8"),
    note: { sq: "Dita e 120-të shënon katër muaj protestë: marshimi ndalet para Kuvendit me tymuese, ndërsa nga sheshi thirret tubim i diasporës në Bruksel më 3 tetor.", en: "Day 120 marks four months of protest: the march stops outside Parliament with smoke flares, while the square calls a diaspora gathering in Brussels on 3 October." } },
  { day: 121, date: "2026-09-28", saturday: false, peak: 3.73, mean: 2.48, median: 2.27, source: yt("F7ik6-jUgPA"),
    note: { sq: "E hëna hap muajin e pestë të protestës: marshimi vijon deri në Qytetin Studenti me thirrjen “Pa rini nuk ka Shqipëri”, ndërsa studentët thirren në protestë më 5 tetor.", en: "Monday opens the fifth month of protest: the march carries on to Student City with the chant “Pa rini nuk ka Shqipëri”, while students are called to protest on 5 October." } },
  { day: 122, date: "2026-09-29", saturday: false, peak: 4.56, mean: 2.97, median: 2.80, source: yt("W7rq1IIwsyg"),
    note: { sq: "E marta marshon nga Kryeministria nëpër Tiranë me thirrjet “Poshtë patronazhistët” dhe “Arrestoni Ramën”, ndërsa pankartat përmendin edhe Belinda Ballukun dhe Këshillin e Sigurisë Kombëtare.", en: "Tuesday marches from the PM's office through Tirana chanting “Poshtë patronazhistët” and “Arrestoni Ramën”, while placards also name Belinda Balluku and the National Security Council." } },
  { day: 123, date: "2026-09-30", saturday: false, peak: 4.81, mean: 2.77, median: 2.59, source: yt("qZR03lmiNWY"),
    note: { sq: "E mërkura del në rrugë që pasdite, gjatë vizitës së Ursula von der Leyen: protestuesit qëndrojnë përballë kordonit të policisë pranë takimit të saj me Ramën, me mesazhe drejtuar asaj dhe thirrjen “Rama në burg”.", en: "Wednesday takes to the street in the afternoon, during Ursula von der Leyen's visit: protesters stand facing the police cordon near her meeting with Rama, with messages addressed to her and the chant “Rama në burg”." } },
  { day: 124, date: "2026-10-01", saturday: false, peak: 3.04, mean: 2.59, median: 2.61, source: yt("5xey3Ch0uKs"),
    note: { sq: "E enjtja mban ende pankarta kundër takimit të Ramës me von der Leyen; gjatë marshimit ka përplasje me policinë pranë Drejtorisë së Policisë.", en: "Thursday still carries placards against Rama's meeting with von der Leyen; during the march there is a clash with police near the Police Directorate." } },
  { day: 125, date: "2026-10-02", saturday: false, peak: 3.64, mean: 2.51, median: 2.40, source: yt("O9ESIRVOT08"),
    note: { sq: "E premtja marshon pas pankartës “Bashkohuni studentë, kombi na thërret”; nga sheshi thirret protestë masive në Tiranë më 8 tetor, lidhur me votimin e pritshëm për reformën territoriale.", en: "Friday marches behind the placard “Bashkohuni studentë, kombi na thërret”; the square calls a mass protest in Tirana on 8 October, tied to the expected vote on territorial reform." } },
  { day: 126, date: "2026-10-03", saturday: true, peak: 3.17, mean: 2.42, median: 2.32, source: yt("GOwrLNF6ZJw"),
    note: { sq: "E shtuna marshon nga Sheshi Skënderbej te Kryeministria dhe ndalet para Ministrisë së Arsimit dhe asaj të Shëndetësisë; studentët thirren të bojkotojnë mësimin dhe të protestojnë para Ministrisë së Arsimit më 13 tetor në orën 14:00.", en: "Saturday marches from Skanderbeg Square to the PM's office and stops outside the Education and Health ministries; students are called to boycott classes and to protest outside the Education Ministry on 13 October at 14:00." } },
  { day: 127, date: "2026-10-04", saturday: false, peak: 4.01, mean: 2.51, median: 2.21, source: yt("odPJ1dydnhw"),
    note: { sq: "E diela marshon me studentët në krye drejt Qytetit Studenti, në fillim të vitit akademik; nga sheshi thirret protestë te Kryesia e Kuvendit të hënën.", en: "Sunday marches with students at the front toward Student City as the academic year begins; the square calls a protest at Parliament on Monday." } },
  { day: 128, date: "2026-10-05", saturday: false, peak: null, mean: null, median: null, source: yt("h6Sfr8ITC74"),
    note: { sq: "E hëna nis në mëngjes para Kuvendit me banorët e bashkive që rrezikojnë shkrirjen, ndërsa Komisioni i Ligjeve miraton në parim reformën territoriale; në mbrëmje protestuesit kërkojnë para Komisariatit Nr. 1 lirimin e tre protestuesve të shoqëruar në mëngjes. Pa pamje të përdorshme: transmetohet vetëm protesta para Kuvendit gjatë ditës, kryesisht në ekran të ndarë me sallën e Komisionit; pamjet nuk mjaftojnë për një matje të krahasueshme.", en: "Monday starts in the morning outside Parliament with residents of the municipalities facing merger, while the Legal Affairs Committee approves the territorial reform in principle; in the evening protesters outside Police Station No. 1 demand the release of three protesters taken in that morning. No usable footage: only the daytime protest at Parliament is streamed, mostly split-screen beside the committee room, and the footage isn't enough for a comparable measurement." } },
  { day: 129, date: "2026-10-06", saturday: false, peak: 3.01, mean: 2.34, median: 2.23, source: yt("-0P3hL7aX_Q"),
    note: { sq: "E marta marshon nga Kryeministria nëpër Tiranën e Re dhe kthehet sërish aty, me kërkesat për dorëheqjen e Ramës, shfuqizimin e ligjit për zonat e mbrojtura dhe hetime nga SPAK.", en: "Tuesday marches from the PM's office through New Tirana and back again, demanding Rama's resignation, the repeal of the protected-areas law and SPAK investigations." } },
  { day: 130, date: "2026-10-07", saturday: false, peak: 2.73, mean: 2.30, median: 2.22, source: yt("ccfVL5saOIE"),
    note: { sq: "E mërkura, në prag të votimit për reformën territoriale, marshon pranë Kuvendit dhe kthehet te Kryeministria, ku një protestues arrestohet pasi godet makinën që raportohet se mbante Ramën.", en: "Wednesday marches past Parliament on the eve of the territorial reform vote and returns to the PM's office, where a protester is arrested after striking the car reported to be carrying Rama." } },
  { day: 131, date: "2026-10-08", saturday: false, peak: null, mean: null, median: null, source: yt("a2r3pWKCFFU"),
    note: { sq: "E enjtja qëndron gjithë ditën para Kuvendit, në shi, në ditën e votimit për hartën territoriale që shkrin 15 bashki; pas përplasjeve me policinë, tetë persona shoqërohen në Komisariatin Nr. 1. Pa pamje të përdorshme: shiu i mban kamerat afër, mes çadrave, transmetimi i dytë është kryesisht në studio dhe pamjet nuk mjaftojnë për një matje të krahasueshme.", en: "Thursday holds outside Parliament all day, in the rain, on the day of the vote on the territorial map that merges 15 municipalities; after clashes with police, eight people are taken to Police Station No. 1. No usable footage: the rain keeps the cameras close, among umbrellas, the second broadcast is mostly studio, and the footage isn't enough for a comparable measurement." } },
  { day: 132, date: "2026-10-09", saturday: false, peak: 1.98, mean: 1.98, median: 1.96, source: yt("_xPhOq6IvA8"),
    note: { sq: "E premtja, një ditë pas votimit, marshon nga Sheshi Skënderbej te Kryeministria me pankarta kundër Ramës dhe Erion Braçes, që foli kundër reformës territoriale dhe votoi për të; kërkohet dorëheqja e Ramës dhe një qeveri tranzitore 12-mujore. Transmetimi live i asaj nate nuk e tregon qartë turmën, ndaj kjo shifër është më pak e besueshme se zakonisht.", en: "Friday, the day after the vote, marches from Skanderbeg Square to the PM's office with placards against Rama and Erion Braçe, who spoke against the territorial reform and voted for it; the demands are Rama's resignation and a 12-month transitional government. That night's livestream doesn't show the crowd clearly, so this figure is less reliable than usual." } },
  { day: 133, date: "2026-10-10", saturday: true, peak: 3.01, mean: 2.50, median: 2.50, source: yt("B0-bQTE2JbM"),
    note: { sq: "E shtuna marshon nga Sheshi Skënderbej te Kryeministria, pastaj nëpër Shallvare dhe Unazën e Vogël drejt Komisariatit Nr. 3, me thirrje për lirimin e një protestuesi të ndaluar.", en: "Saturday marches from Skanderbeg Square to the PM's office, then through Shallvare and the Small Ring toward Police Station No. 3, calling for the release of a detained protester." } },
  { day: 134, date: "2026-10-11", saturday: false, peak: 3.61, mean: 2.58, median: 2.51, source: yt("-TE4pRMGIJw"),
    note: { sq: "E diela marshon nga Kryeministria nëpër Shallvare dhe Tiranën e Re me mesazhet “Jemi kundër sistemit” dhe “Rama në burg, Berisha në burg”; nga sheshi i kërkohet SPAK-ut arrestimi i Ramës dhe i Ballukut.", en: "Sunday marches from the PM's office through Shallvare and New Tirana with the messages “Jemi kundër sistemit” and “Rama në burg, Berisha në burg”; the square calls on SPAK to arrest Rama and Balluku." } },
  { day: 135, date: "2026-10-12", saturday: false, peak: 2.72, mean: 2.15, median: 2.12, source: yt("LE55MhD5pOw"),
    note: { sq: "Të hënën, pas fjalimeve, protestuesit bllokojnë rrugën te një nga hyrjet e Kryeministrisë, pasi njoftohet se Rama është brenda; policia rrethon godinën dhe shoqëron dy aktivistë.", en: "Monday, after the speeches, protesters block the road at one of the PM's office entrances on word that Rama is inside, and police surround the building; two activists are taken in by police." } },
  { day: 136, date: "2026-10-13", saturday: false, peak: 6.27, mean: 3.43, median: 2.85, source: yt("RJlqCEGnTa4"),
    note: { sq: "Të martën studentët mblidhen para Ministrisë së Arsimit në orën 14:00 me thirrjen “Kur zgjohet rinia, bie qeveria”, për kushtet në universitete dhe kostot e studimeve. Drejt ministrisë hidhen vezë e bidonë; policia përdor gaz lotsjellës e top uji dhe i ndjek studentët nëpër rrugicat e Tiranës, ndërsa në mbrëmje një grup hyn në hollin e Bashkisë dhe ndizen zjarre në rrugë. Policia arreston 16 vetë dhe nis procedim penal për 49 të tjerë; pesë policë pezullohen pasi një të riu 19-vjeçar i thyhet këmba; Avokati i Popullit nis hetim për përdorimin e forcës.", en: "Tuesday, students gather outside the Education Ministry at 14:00 chanting “Kur zgjohet rinia, bie qeveria”, over university conditions and study costs. Eggs and bottles are thrown at the ministry; police use tear gas and water cannon and chase the students through Tirana's side streets, and in the evening a group enters the City Hall lobby and fires are lit in the streets. Police arrest 16 people and open criminal proceedings against 49 more; five officers are suspended after a 19-year-old's leg is broken, and the Ombudsman opens an inquiry into the use of force." } },
  { day: 137, date: "2026-10-14", saturday: false, peak: 7.12, mean: 3.59, median: 3.12, source: yt("IX5-V9bI_MI"),
    note: { sq: "E mërkura, dita e dytë e studentëve, nis me bojkot të mësimit dhe marshim te Ministria e Arsimit, ku shkulen kangjellat, thyhen xhamat dhe ndizet zjarr. Protesta shtrihet pastaj te Ministria e Ekonomisë, Piramida, Kryeministria dhe Kryesia e Kuvendit, ku protestuesit hapin derën dhe ndizet zjarr te hyrja, ndërsa policia përdor gaz lotsjellës e top uji; në mbrëmje digjet një makinë patrulle te Komisariati Nr. 2. Pas mbi 12 orësh protestë, policia arreston 55 vetë dhe nis procedim penal për 98 të tjerë; 51 efektivë raportohen të lënduar, ndërsa Ministria e Shëndetësisë numëron 89 të mjekuar.", en: "Wednesday, the students' second day, starts with a class boycott and a march to the Education Ministry, where railings are torn down, windows broken and a fire lit. The protest then spreads to the Economy Ministry, the Pyramid, the PM's office and the Assembly Presidency, where protesters force the door and a fire is lit at the entrance, while police use tear gas and water cannon; in the evening a patrol car burns at Police Station No. 2. After more than 12 hours of protest, police arrest 55 people and open criminal proceedings against 98 more; 51 officers are reported injured, while the Health Ministry counts 89 people treated." } },
  { day: 138, date: "2026-10-15", saturday: false, peak: 9.86, mean: 3.49, median: 3.09, source: yt("O77b_Z3bWW8"),
    note: { sq: "E enjtja, dita e tretë e studentëve: gjimnazistët bashkohen me bojkotin, protestat përhapen në Durrës, Shkodër, Korçë, Elbasan e Vlorë dhe seanca plenare e Kuvendit anulohet. Te Ministria e Arsimit protestuesit qëndrojnë përballë topit të ujit; në mbrëmje ngrihen barrikada para Ministrisë së Brendshme, hidhet gaz lotsjellës dhe ndizet zjarr te hyrja e Ministrisë së Ekonomisë. Natën civilë me makina pa shenja identifikuese marrin protestues nga rruga; 40 vetë mjekohen në Trauma: 14 protestues (katër prej tyre të mitur) dhe 26 policë; policia raporton 56 të arrestuar (16 prej tyre të mitur) dhe procedim penal për 97 të tjerë.", en: "Thursday, the students' third day: high-school pupils join the boycott, protests spread to Durrës, Shkodër, Korçë, Elbasan and Vlorë, and Parliament's plenary session is cancelled. At the Education Ministry protesters stand their ground against the water cannon; in the evening barricades go up outside the Interior Ministry, tear gas is fired and a fire is lit at the Economy Ministry entrance. At night plainclothes men in unmarked cars take protesters off the street; 40 people are treated at the Trauma hospital: 14 protesters (four of them minors) and 26 officers; police report 56 arrested (16 of them minors) and criminal proceedings against 97 others." } },
  { day: 139, date: "2026-10-16", saturday: false, peak: 7.97, mean: 3.75, median: 3.37, source: yt("mXFJZK3MNeA"),
    note: { sq: "E premtja, dita e katërt e studentëve: bojkoti i mësimit përhapet në Shkodër, Elbasan, Durrës, Korçë, Vlorë, Peshkopi, Burrel e Fushë-Arrëz, ndërsa në Tiranë marshimin e mëngjesit te Ministria e Arsimit e pasojnë përplasje para Kryeministrisë, gaz lotsjellës, top uji dhe zjarr te hyrja e një ministrie. Në mbrëmje tensioni bie dhe protestuesit u shtrëngojnë dorën policëve para Kryeministrisë. Gjykata vendos për 19 të ndaluar të së martës dhe të së mërkurës: një në burg, gjashtë në arrest shtëpie; dy policë pezullohen për tejkalim kompetencash. Për ditën e premte policia raporton 10 të arrestuar në Tiranë dhe procedim penal për 22 të tjerë, ndërsa në Trauma mjekohen 21 vetë: 10 protestues (tre prej tyre të mitur), tetë policë dhe tre kalimtarë.", en: "Friday, the students' fourth day: the school boycott spreads to Shkodër, Elbasan, Durrës, Korçë, Vlorë, Peshkopi, Burrel and Fushë-Arrëz, while in Tirana a morning march to the Education Ministry is followed by clashes outside the PM's office, tear gas, water cannon and a fire at a ministry entrance. In the evening the tension eases and protesters shake hands with officers outside the PM's office. The court rules on 19 people detained on Tuesday and Wednesday: one is sent to prison and six are put under house arrest; two officers are suspended for overstepping their powers. For Friday police report 10 arrests in Tirana and criminal proceedings against 22 others, while 21 people are treated at the Trauma hospital: 10 protesters (three of them minors), eight officers and three bystanders." } },
  { day: 140, date: "2026-10-17", saturday: true, peak: 8.31, mean: 3.62, median: 3.14, source: yt("Ib8C2Ow9nLY"),
    note: { sq: "E shtuna, dita e pestë e studentëve: para Ministrisë së Arsimit digjet një valixhe kundër emigrimit dhe thirret “Rama n'burg, Berisha n'burg”, pastaj marshimi kthehet drejt Kryeministrisë. Policia përdor gaz lotsjellës, top uji dhe plumba gome, ndërsa Reuters raporton dy gazetarë të saj të goditur; pas shpërndarjes në bulevard protestuesit ndiqen deri te Blloku dhe Sheshi Skënderbej, merr flakë ish-hoteli Dajti dhe një zjarr nga një lokal ngjitur përhapet në zyra të Gjykatës së Lartë. 65 vetë paraqiten në spital: 37 policë, 24 protestues dhe katër kalimtarë. Policia raporton 27 të arrestuar dhe procedim penal për 27 të tjerë; protesta zhvillohet edhe në Durrës, Korçë, Shkodër e Elbasan.", en: "Saturday, the students' fifth day: outside the Education Ministry a suitcase is burned in protest against emigration and the crowd chants “Rama n'burg, Berisha n'burg”, then the march turns toward the PM's office. Police use tear gas, water cannon and rubber bullets, while Reuters reports two of its journalists hit; after the boulevard is cleared, protesters are chased as far as the Blloku and Skanderbeg Square, the former Dajti hotel catches fire and a fire from an adjoining shop spreads into Supreme Court offices. 65 people go to hospital: 37 officers, 24 protesters and four bystanders. Police report 27 arrests and criminal proceedings against 27 others; protests also take place in Durrës, Korçë, Shkodër and Elbasan." } },
  { day: 141, date: "2026-10-18", saturday: false, peak: 7.64, mean: 3.76, median: 3.43, source: yt("_2Nek8srnMU"),
    note: { sq: "E diela, dita e gjashtë e studentëve: nga Ministria e Arsimit protesta shpërndahet e rimblidhet disa herë nëpër qendrën e Tiranës. Gurët thyejnë xhamat e selisë së PS-së, nga ku dalin persona të maskuar me shkopinj; merr flakë Komisariati Nr. 3, ku, sipas policisë, plagosen dhjetë efektivë. Në mbrëmje policia hedh gaz lotsjellës edhe në oborrin e selisë së PD-së, ku versionet e PD-së dhe të policisë nuk përputhen. 36 vetë mjekohen: 23 policë, tetë protestues, katër kalimtarë dhe një punonjës i medias; policia raporton 68 të arrestuar dhe procedim penal për 22 të tjerë. 141 pedagogë kërkojnë dorëheqjen e Ramës dhe një qeveri kujdestare, 97 akademikë të diasporës kërkojnë hetim të pavarur për dhunën policore dhe anulohet vizita e Ramës në Vjenë e 19 tetorit.", en: "Sunday, the students' sixth day: from the Education Ministry the protest is dispersed and regroups several times across central Tirana. Stones break the windows of the Socialist Party headquarters, from which masked men with sticks emerge; Police Station No. 3 catches fire, and police say ten officers are injured there. In the evening police also fire tear gas into the courtyard of the Democratic Party headquarters, where the party's and the police's accounts do not match. 36 people are treated: 23 officers, eight protesters, four bystanders and one media worker; police report 68 arrests and criminal proceedings against 22 others. 141 lecturers call for Rama's resignation and a caretaker government, 97 diaspora academics call for an independent inquiry into police violence, and Rama's 19 October visit to Vienna is cancelled." } },
  { day: 142, date: "2026-10-19", saturday: false, peak: 6.24, mean: 3.39, median: 3.25, source: yt("KCiCMUIlPEw"),
    note: { sq: "E hëna, dita e shtatë e studentëve: bojkoti i shkollave rinis në Lezhë e Mirditë, ku bllokohet rruga me goma të djegura; në Vlorë policia hyn në auditorët e universitetit, sipas saj me kërkesë të administratës. Në Tiranë protestuesit shpërndahen disa herë nëpër qendër dhe një grup i maskuar thyen dyert e xhamat e Gjykatës së Apelit, ku, sipas policisë, arrestohen pesë vetë; në mbrëmje policia ndjek protestuesit deri në oborrin e Katedrales Ortodokse dhe Kisha bën thirrje për respektimin e vendeve të shenjta. Qeveria miraton shpërblime prej 269 120 lekësh për secilin nga 2 750 policë, ndërsa Rama kërcënon studentët me heqjen e bursave dhe të arsimit falas. Shtatë vetë mjekohen, mes tyre një polic, një protestues i mitur dhe dy punonjës të medias; policia raporton 33 të arrestuar (gjashtë prej tyre të mitur) dhe procedim penal për 41 të tjerë. Sindikata e punonjësve të universiteteve thërret marshim solidariteti të martën më 20 tetor në orën 10:00 nga Universiteti Politeknik.", en: "Monday, the students' seventh day: school boycotts resume in Lezhë and Mirditë, where a road is blocked with burning tyres; in Vlorë police enter university lecture halls, at the administration's request according to police. In Tirana protesters are dispersed several times across the centre and a masked group breaks the doors and windows of the Appeals Court, where police say five people are arrested; in the evening police chase protesters into the courtyard of the Orthodox Cathedral and the Church calls for sacred spaces to be respected. The government approves bonuses of about €3,000 for each of 2,750 officers, while Rama threatens students with the loss of scholarships and free education. Seven people are treated, among them an officer, a minor protester and two media workers; police report 33 arrested (six of them minors) and criminal proceedings against 41 others. The university staff union calls a solidarity march for Tuesday 20 October at 10:00 from the Polytechnic University." } },
  { day: 143, date: "2026-10-20", saturday: false, peak: 11.91, mean: 5.09, median: 4.48, source: yt("-JwS1Aig_Gg"),
    note: { sq: "E marta, dita e tetë e studentëve: sindikata e punonjësve të universiteteve organizon një marshim të pedagogëve, prindërve e profesionistëve nga Universiteti Politeknik te Kryeministria, ku karriget e vendosura për dialog përmbysen dhe ftesa e qeverisë për bisedime refuzohet. Më pas protestuesit mblidhen para Ministrisë së Arsimit, ku hidhen gurë drejt godinës dhe policia përdor ujë e gaz lotsjellës; në mbrëmje, sipas Euronews, hidhet një molotov drejt Kryeministrisë dhe policia i shpërndan protestuesit drejt Zogut të Zi. Rama mbron policinë, thotë se protestat drejtohen nga jashtë dhe paralajmëron një paketë sanksionesh e dëmshpërblimesh. Sipas Ministrisë së Shëndetësisë, tetë vetë marrin ndihmë në spital, katër prej tyre kalimtarë dhe dy policë; policia raporton 11 të arrestuar (dy prej tyre të mitur) dhe procedim penal për shtatë të tjerë. Sindikata shpall bojkot të pacaktuar të mësimit nga e mërkura, 21 tetor, me mbledhje çdo ditë në orën 10:00 te Universiteti Politeknik.", en: "Tuesday, the students' eighth day: the university staff union organizes a march of lecturers, parents and professionals from the Polytechnic University to the PM's office, where chairs set out for dialogue are overturned and a government invitation to talks is rejected. Protesters then gather at the Education Ministry, where stones are thrown at the building and police use water cannon and tear gas; in the evening, according to Euronews, a Molotov cocktail is thrown toward the PM's office and police disperse protesters toward Zogu i Zi. Rama defends the police, says the protests are directed from abroad and announces a package of sanctions and compensation for damage. According to the Health Ministry, eight people go to hospital, four of them bystanders and two officers; police report 11 arrested (two of them minors) and criminal proceedings against seven others. The union calls an open-ended teaching boycott from Wednesday 21 October, with gatherings every day at 10:00 at the Polytechnic University." } },
  { day: 144, date: "2026-10-21", saturday: false, peak: 5.69, mean: 3.0, median: 2.59, source: yt("KvQ02U7XrwY"),
    note: { sq: "E mërkura, dita e nëntë e studentëve: bojkoti i mësimit i shpallur nga sindikata zbatohet në mënyrë të pabarabartë, me pedagogë e studentë që lënë auditorët në Elbasan e Korçë (në Korçë edhe marshojnë), ndërsa në Vlorë, Gjirokastër, Durrës e Sarandë mësimi vazhdon. Në Tiranë marshimi nga Universiteti Politeknik kalon te Kryeministria, ku karriget e dialogut përmbysen sërish, pastaj vijon te Ministria e Arsimit. Në mbrëmje, sipas SYRI, digjet një nga karriget e dialogut, ndërsa sipas Euronews dhe Lapsi.al hidhen gurë e molotovë drejt Kryeministrisë dhe policia përgjigjet me ujë; më pas protesta zhvendoset në Sheshin Skënderbej. Rama përsërit ftesën për dialog, paralajmëron pasoja ligjore e financiare dhe premton mbulimin e gjysmës së qirasë së studentëve me një projektligj të dërguar në Kuvend; qeveria rrit numrin e policëve që marrin shpërblim nga 2 750 në 2 821. Disa mësues e pedagogë marrin mesazhe kërcënuese; policia mohon se vijnë prej saj. Protestuesit thirren para Kuvendit të enjten më 22 tetor në orën 09:00.", en: "Wednesday, the students' ninth day: the union's teaching boycott takes hold unevenly, with lecturers and students leaving classes in Elbasan and Korçë (in Korçë they also march) while teaching continues in Vlorë, Gjirokastër, Durrës and Sarandë. In Tirana the march from the Polytechnic University goes to the PM's office, where the dialogue chairs are overturned again, then on to the Education Ministry. In the evening, according to SYRI, one of the dialogue chairs is set on fire, while according to Euronews and Lapsi.al stones and Molotov cocktails are thrown toward the PM's office and police respond with water; the protest then moves to Skanderbeg Square. Rama renews his offer of dialogue, warns of legal and financial consequences and promises to cover half of students' rent under a housing bill sent to Parliament; the government raises the number of officers receiving bonuses from 2,750 to 2,821. Some teachers and lecturers receive threatening messages; police deny sending them. Protesters are called to Parliament on Thursday 22 October at 09:00." } },
  { day: 145, date: "2026-10-22", saturday: false, peak: 4.35, mean: 3.65, median: 3.81, source: yt("7qbFOG8d12c"),
    note: { sq: "E enjtja, dita e dhjetë e studentëve: studentë e pedagogë mblidhen para Kuvendit gjatë seancës plenare, ku deputetët e opozitës bllokojnë foltoren, ndodhin përplasje fizike dhe mazhoranca miraton projektligjet e mbyll seancën. Pas mesdite protestuesit marshojnë te Kryeministria dhe heqin stolat prej guri me ftesat e Ramës për dialog; në mbrëmje policia përdor ujë në bulevard. Bojkoti i mësimit vijon në Korçë e Shkodër. Studentët thërrasin protestë kombëtare të shtunën më 24 tetor para Ministrisë së Arsimit.", en: "Thursday, the students' tenth day: students and lecturers gather outside Parliament during the plenary session, where opposition MPs block the rostrum, scuffles break out and the majority passes its bills and closes the session. In the early afternoon protesters march to the PM's office and remove the stone benches carrying Rama's invitations to dialogue; in the evening police use water cannon on the boulevard. The teaching boycott continues in Korçë and Shkodër. Students call a national protest for Saturday 24 October outside the Education Ministry." } },
  { day: 146, date: "2026-10-23", saturday: false, peak: 4.39, mean: 3.02, median: 2.72, source: yt("wB7Pi4kLzQw"),
    note: { sq: "E premtja, dita e njëmbëdhjetë e studentëve: studentë të Mjekësisë e mjekë rezidentë i bashkohen protestës para Kryeministrisë. Rama përsërit ftesën për dialog dhe pretendon se protesta orkestrohet nga qarqe kriminale e nga jashtë; një student i Mjekësisë që ai e paraqet si trafikant droge e hedh poshtë akuzën, për të cilën, sipas BIRN, Kryeministria nuk ka paraqitur prova. Zëvendësministrja Silva Caka raporton deri tani shtatë policë të pezulluar dhe 55 ankesa për tejkalim detyre. Sipas A2 CNN, të shtunën thirren dy protesta: PD-ja në orën 12:00 para Kryeministrisë dhe studentët në orën 14:00 te Ministria e Arsimit.", en: "Friday, the students' eleventh day: medical students and resident doctors join the protest outside the PM's office. Rama renews his offer of dialogue and claims the protest is orchestrated by criminal circles and from abroad; a medical student he describes as a drug trafficker rejects the accusation, for which, according to BIRN, the PM's office has provided no evidence. Deputy minister Silva Caka reports seven officers suspended so far and 55 complaints of officers exceeding their authority. According to the broadcaster A2 CNN, two protests are called for Saturday: the Democratic Party's at 12:00 outside the PM's office and the students' at 14:00 at the Education Ministry." } },
  { day: 147, date: "2026-10-24", saturday: true, peak: 14.77, mean: 4.41, median: 3.32, source: yt("E86KwXr5hAw"),
    note: { sq: "E shtuna, dita e dymbëdhjetë e studentëve: deputetë e mbështetës të PD-së marshojnë në mesditë te Kryeministria, ku digjen jastëkët e vendosur për dialog, pastaj drejt Ministrisë së Arsimit, ku studentët thirren në orën 14:00, me pedagogë e mjekë në krah. Te ministria hidhen gurë e mjete piroteknike dhe policia përdor top uji, gaz lotsjellës dhe plumba gome; përplasjet përhapen te Sheshi Skënderbej, Ministria e Brendshme dhe selia e PS-së. Sipas Ministrisë së Shëndetësisë, 23 vetë marrin ndihmë në spital: 13 protestues, gjashtë policë, tre punonjës të medias dhe një deputet; një protestues 28-vjeçar operohet në sy. Policia njofton hetim për dëmtimin në sy, pezullon veçmas një inspektor të Shqiponjave për tejkalim detyre dhe raporton 23 të arrestuar, procedim penal për 13 të tjerë dhe 30 të shpallur në kërkim. Studentët thirren sërish të dielën, 25 tetor, para Ministrisë së Arsimit.", en: "Saturday, the students' twelfth day: Democratic Party MPs and supporters march at midday to the PM's office, where the cushions set out for dialogue are burned, then on to the Education Ministry, where students are called for 14:00, with lecturers and doctors alongside them. At the ministry stones and pyrotechnics are thrown and police use water cannon, tear gas and rubber bullets; the clashes spread to Skanderbeg Square, the Interior Ministry and the Socialist Party headquarters. According to the Health Ministry, 23 people go to hospital: 13 protesters, six officers, three media workers and one MP; a 28-year-old protester undergoes eye surgery. Police announce an inquiry into the eye injury, separately suspend an inspector of the Shqiponja unit for overstepping their powers, and report 23 arrests, criminal proceedings against 13 others and 30 people wanted. Students are called back to the Education Ministry on Sunday 25 October." } },
  { day: 148, date: "2026-10-25", saturday: false, peak: 8.33, mean: 5.38, median: 5.55, source: yt("upRWoGgjhp0"),
    note: { sq: "E diela, dita e trembëdhjetë e studentëve: Rama prezanton paketën ligjore \"kundër dhunës dhe anarkisë urbane\", që propozon gjoba deri në 500 mijë lekë dhe perimetra sigurie deri në 72 orë. Studentë, prindër e qytetarë marshojnë nën shi nga Ministria e Arsimit te Kryeministria, ku digjen karriget e vendosura për dialog; te Kryesia e Kuvendit hidhen gurë e thyhen xhama. Në mbrëmje policia shpërndan protestuesit në bulevard me top uji e gaz lotsjellës dhe largon mediat nga Kryeministria, veprim që AGSH e dënon. Sipas bilancit paraprak të Ministrisë së Shëndetësisë, katër vetë marrin ndihmë mjekësore: dy protestues dhe dy policë. Protestuesi i plagosur në sy të shtunën njofton se ka mbërritur në Romë për mjekim të specializuar.", en: "Sunday, the students' thirteenth day: Rama presents a legal package \"against violence and urban anarchy\", proposing fines of up to about €5,500 and security perimeters of up to 72 hours. Students, parents and citizens march in the rain from the Education Ministry to the PM's office, where the chairs set out for dialogue are burned; at the Parliament presidency stones are thrown and windows broken. In the evening police disperse protesters on the boulevard with water cannon and tear gas and remove the media from outside the PM's office, a move the Albanian Journalists' Association condemns. According to the Health Ministry's preliminary count, four people receive medical help: two protesters and two officers. The protester injured in the eye on Saturday reports arriving in Rome for specialist treatment." } },
  { day: 149, date: "2026-10-26", saturday: false, peak: 3.91, mean: 2.7, median: 2.58, source: yt("ugfPjWdZjV8"),
    note: { sq: "E hëna, dita e katërmbëdhjetë e studentëve: nga Ministria e Arsimit protestuesit marshojnë te Kryeministria, ku mbi tryezën e dialogut digjen fotot e Ramës dhe të Vuçiçit; sipas A2 CNN, pjesëmarrja është më e ulët dhe situata e qetë. Kreu i sindikatës së punonjësve të universiteteve thotë se pedagogët do të jenë çdo ditë në krah të studentëve në tubimet e tyre të orës 14:00. Sipas RTSH, qeveria synon t'i miratojë me akt normativ ndryshimet në ligjin për tubimet, para se t'i dërgojë në Kuvend, ndërsa Rama, në një intervistë për median greke, përsërit se nuk jep dorëheqje. Prokuroria e Tiranës nis hetim penal për plagosjen në sy të një protestuesi të shtunën dhe për përdorimin e mundshëm joproporcional të forcës nga policia. Studentët thirren të martën, 27 tetor, në orën 13:00 para fakulteteve, me marshim më pas drejt Ministrisë së Arsimit.", en: "Monday, the students' fourteenth day: from the Education Ministry protesters march to the PM's office, where photographs of Rama and Vučić are burned on the dialogue table; according to the broadcaster A2 CNN, turnout is lower and the situation calm. The head of the university staff union says lecturers will stand with the students every day at their 14:00 gatherings. According to the public broadcaster RTSH, the government intends to adopt changes to the law on assemblies by normative act before sending them to Parliament, while Rama, in an interview with Greek media, repeats that he will not resign. The Tirana prosecutor's office opens a criminal investigation into a protester's eye injury on Saturday and into possible disproportionate use of force by police. Students are called to gather outside their faculties on Tuesday 27 October at 13:00, then march to the Education Ministry." } },
  { day: 150, date: "2026-10-27", saturday: false, peak: 2.86, mean: 2.45, median: 2.19, source: yt("RIV0mxrToiA"),
    note: { sq: "E marta, dita e pesëmbëdhjetë e studentëve: studentë të Mjekësisë marshojnë nga Ministria e Arsimit te Kryeministria, në një protestë më të vogël e më të qetë se në fundjavë, me zjarre të vogla në kosha plehrash e kartonë te ministria; sipas Report TV, protesta mbyllet pa përplasje me policinë. Rama e përsërit ftesën për dialog me një tryezë prej guri dhe ftesa me shkrim. Qeveria publikon projektin e paketës fiskale për 2027-n, që ul TVSH-në për ushqimet bazë nga 20 në 6 për qind dhe rrit normën standarde në 21 për qind. Sipas News24, gjykata liron 12 protestues të arrestuar me detyrim paraqitjeje, ndërsa prokuroria mbledh pamje kamerash, municione e kartela mjekësore në hetimin për plagosjen në sy të 24 tetorit. Komisioni Evropian i thotë A2 CNN se as ai, as delegacioni i BE-së nuk kanë marrë pjesë në hartimin e masave kundër protestave të dhunshme që Rama prezantoi të dielën. PD-ja thërret protestë kombëtare të shtunën, 31 tetor, në mbështetje të studentëve dhe gjimnazistëve.", en: "Tuesday, the students' fifteenth day: medical students march from the Education Ministry to the PM's office, in a smaller and calmer protest than at the weekend, with small fires in rubbish bins and cardboard at the ministry; according to Report TV, the protest ends without clashes with police. Rama renews his offer of dialogue with a stone table and written invitations. The government publishes its draft 2027 fiscal package, which cuts VAT on basic foods from 20% to 6% and raises the standard rate to 21%. According to News24, a court releases 12 arrested protesters under an obligation to report to police, while prosecutors collect camera footage, ammunition and medical records in the inquiry into the eye injury of 24 October. The European Commission tells the broadcaster A2 CNN that neither it nor the EU delegation took part in drafting the measures against violent protests that Rama presented on Sunday. The Democratic Party calls a national protest for Saturday 31 October in support of university and high-school students." } },
  { day: 151, date: "2026-10-28", saturday: false, peak: 3.33, mean: 2.54, median: 2.45, source: yt("4Vqc5GWCfsk"),
    note: { sq: "E mërkura, dita e gjashtëmbëdhjetë e studentëve: protestuesit marshojnë nëpër Tiranë dhe hyjnë gjatë mësimit në Fakultetin Ekonomik e në atë të Drejtësisë, duke u bërë thirrje studentëve t'u bashkohen. Këshilli i Ministrave miraton paketën ligjore që Rama prezantoi të dielën, me perimetra sigurie deri në 72 orë dhe gjoba deri në 500 mijë lekë. Me një vendim të veçantë krijohet edhe një regjistër policor për personat e referuar në prokurori ose nën hetim për dhunë në tubime, të cilëve Policia Kufitare mund t'u refuzojë daljen nga vendi edhe pa një masë gjykate që ua ndalon largimin. Në një fjalim ku përsërit se nuk jep dorëheqjen, Rama prezanton paketën fiskale dhe buxhetin e 2027-s: TVSH 6 për qind për 54 ushqime bazë, bursa më të larta për studentët nga familjet me të ardhura të ulëta dhe heqja e taksës së qarkullimit nga nafta, që sipas tij e ul çmimin me 32 lekë. Në një letër të 22 tetorit, të raportuar të mërkurën, kongresmenët republikanë amerikanë Joe Wilson e Keith Self i kërkojnë Sekretarit të Shtetit Marco Rubio të vendosë kufizime vizash ndaj zyrtarëve shqiptarë të përfshirë në korrupsion të rëndë.", en: "Wednesday, the students' sixteenth day: protesters march through Tirana and enter the Economics and Law faculties during classes, calling on students to join them. The cabinet approves the legal package Rama presented on Sunday, with security perimeters of up to 72 hours and fines of up to about €5,500. A separate decision sets up a police register of people referred to prosecutors or under investigation for violence at assemblies, whom border police may refuse exit from the country even without a court order barring them from leaving. In a speech in which he repeats that he will not resign, Rama presents the 2027 fiscal package and budget: 6% VAT on 54 basic foods, higher grants for students from low-income families and the removal of the circulation tax from diesel, which he says cuts its price by about 35 euro cents. In a letter dated 22 October and reported on Wednesday, Republican US congressmen Joe Wilson and Keith Self urge Secretary of State Marco Rubio to impose visa restrictions on Albanian officials involved in significant corruption." } },
  { day: 152, date: "2026-10-29", saturday: false, peak: null, mean: null, median: null, source: yt("tZ_zfYKxZqA"),
    note: { sq: "E enjtja, dita e shtatëmbëdhjetë e studentëve: protestuesit mblidhen në mëngjes para Kuvendit, pastaj te Ministria e Arsimit dhe në mbrëmje para Kryeministrisë, në grupe të vogla e të qeta. Në sallën e Kuvendit deputetë të opozitës bllokojnë foltoren, shfaqin fotografi të protestuesve të plagosur dhe ndezin flakadanë e tymuese; sipas News24, katër prej tyre përjashtohen nga seanca. Kuvendi miraton me 84 vota ndryshimet në ligjin për Bankën e Shqipërisë, të cilat, sipas BIRN, kërkojnë autorizimin e Kuvendit për arrestimin ose kontrollin e guvernatorit në procedime që lidhen me detyrën. Një hetim i BIRN numëron të paktën 16 protestues e qytetarë të plagosur nga 17 deri më 24 tetor. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday, the students' seventeenth day: protesters gather in the morning outside Parliament, then at the Education Ministry and in the evening outside the PM's office, in small, calm groups. In the chamber, opposition MPs block the podium, hold up photographs of injured protesters and light flares and smoke devices; according to News24, four of them are removed from the sitting. Parliament passes changes to the Bank of Albania law with 84 votes, which according to BIRN require Parliament's authorization to arrest or search the governor in proceedings related to their duties. A BIRN investigation counts at least 16 protesters and citizens injured between 17 and 24 October. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 153, date: "2026-10-30", saturday: false, peak: null, mean: null, median: null, source: "https://euronews.al/protesta-ne-diten-e-18-te-rama-perserit-ftesen-per-dialog-te-shtunen-pritet-nje-tjeter-tubim/",
    note: { sq: "E premtja, dita e tetëmbëdhjetë e studentëve: Rama e përsërit ftesën për dialog, ndërsa studentët vijojnë të kërkojnë dorëheqjen e tij; sipas A2 CNN, numri i protestuesve është zvogëluar. Sipas ministrit të Brendshëm Ervin Demo dhe policisë, gjatë dy javëve të fundit të protestave janë lënduar 347 vetë (201 policë, 107 protestues dhe 39 kalimtarë, mes tyre edhe gazetarë), 269 të mitur janë shoqëruar në polici dhe shtatë efektivë janë pezulluar e janë nën hetim; Demo paralajmëron rikthimin e kamerave të trupit për policët, fillimisht në Tiranë. Rama paralajmëron konsultime për kufizimin e rrjeteve sociale për të miturit (me 16 ose 18 vjeç si prag të mundshëm) dhe thotë se nga viti i ardhshëm nxënësit do të qëndrojnë në shkollë deri në orën 17:00. Për të shtunën, 31 tetor, PD-ja dhe PL-ja thërrasin tubim në orën 12:00 para Kryeministrisë, ndërsa studentët thirren në orën 14:00 për një marshim drejt Ministrisë së Arsimit. Pa shifër: për të premten nuk u gjet asnjë transmetim i drejtpërdrejtë nga rruga.", en: "Friday, the students' eighteenth day: Rama renews his offer of dialogue while students keep demanding his resignation; according to the broadcaster A2 CNN, the number of protesters has fallen. According to Interior Minister Ervin Demo and the police, 347 people have been injured over the past two weeks of protests (201 police officers, 107 protesters and 39 passers-by, journalists among them), 269 minors have been taken to police stations and seven officers have been suspended and put under investigation; Demo announces that police body cameras will return, starting in Tirana. Rama announces consultations on limiting minors' access to social media (with 16 or 18 as possible age thresholds) and says that from next year pupils will stay in school until 17:00. For Saturday 31 October, the Democratic Party and the Freedom Party call a gathering at 12:00 outside the PM's office, while students are called at 14:00 for a march to the Education Ministry. No figure: no live stream from the street was found for Friday." } },
  { day: 154, date: "2026-10-31", saturday: true, peak: 11.88, mean: 5.6, median: 4.99, source: yt("ihFvh5iZNWc"),
    note: { sq: "E shtuna, dita e nëntëmbëdhjetë e studentëve: studentët mblidhen në mesditë te Ministria e Arsimit, ndërsa opozita para Kryeministrisë. Kur deputetë e mbështetës të PD-së arrijnë te ministria, disa studentë kundërshtojnë bashkimin me ta, me thirrje kundër Ramës e Berishës. Te ministria digjen kosha plehrash dhe hidhen tymuese; policia përdor top uji dhe gaz lotsjellës, ndërsa disa protestues hedhin gurë e molotovë. Në shi, protesta zhvendoset te Kryeministria, ku përplasjet vijojnë dhe shtrihen në rrugët anësore, si te Myslym Shyri; pas shpërndarjes, protestuesit rikthehen në mbrëmje para Kryeministrisë. Shoqata e gazetarëve AGSH raporton të paktën dy raste pengimi të gazetarëve dhe tre punonjës të medias të prekur nga spraji me piper, ndaj i kërkon policisë të ndalojë përdorimin e pajustifikuar të forcës ndaj medias.", en: "Saturday, the students' nineteenth day: students gather at noon at the Education Ministry, while the opposition gathers outside the PM's office. When Democratic Party MPs and supporters reach the ministry, some students object to merging with them, chanting against both Rama and Berisha. At the ministry rubbish bins are set alight and smoke devices thrown; police use water cannon and tear gas, while some protesters throw stones and Molotov cocktails. In the rain the protest moves to the PM's office, where the clashes continue and spread into side streets such as Myslym Shyri; after being dispersed, protesters return outside the PM's office in the evening. The journalists' association AGSH reports at least two cases of journalists being obstructed and three media workers hit by pepper spray, and calls on police to stop using unjustified force against the media." } },
  { day: 155, date: "2026-11-01", saturday: false, peak: 2.4, mean: 2.15, median: 2.12, source: yt("d4QW39-kb1g"),
    note: { sq: "E diela, dita e njëzetë e studentëve: pas tubimit te Ministria e Arsimit, studentë e qytetarë marshojnë nën shi te Kryeministria duke kërkuar dorëheqjen e Ramës; sipas Vizion Plus, nuk raportohen incidente. Rama e përsërit në mëngjes ftesën për dialog, ndërsa protestuesit shkruajnë përgjigjen mbi tryezën prej guri para Kryeministrisë: \"Dorëheqje\". Për protestën e së shtunës, Avokati i Popullit raporton nëntë vetë të shoqëruar në polici (katër prej tyre të mitur) dhe kërkon verifikimin e përdorimit të forcës; policia raporton gjashtë të arrestuar (dy prej tyre të mitur). Sipas Koha Jonë dhe Politiko, gjykata liron me detyrim paraqitjeje një protestues të arrestuar më 29 tetor, por i ndalon pjesëmarrjen në tubime. Protesta mbyllet me thirrjen për të vazhduar të hënën.", en: "Sunday, the students' twentieth day: after gathering at the Education Ministry, students and citizens march in the rain to the PM's office demanding Rama's resignation; according to the broadcaster Vizion Plus, no incidents are reported. Rama renews his offer of dialogue in the morning, while protesters write their answer on the stone table outside the PM's office: \"Resignation\". Regarding Saturday's protest, the Ombudsman reports nine people taken to police stations (four of them minors) and calls for scrutiny of the use of force; police report six arrests (two of them minors). According to the newspaper Koha Jonë and the news site Politiko, a court releases a protester arrested on 29 October under an obligation to report to police but bars them from taking part in gatherings. The protest closes with a call to continue on Monday." } },
  { day: 156, date: "2026-11-02", saturday: false, peak: null, mean: null, median: null, source: yt("CYNG1cLyvqI"),
    note: { sq: "E hëna, dita e njëzetenjëtë e studentëve: protestuesit hyjnë në disa fakultete të Tiranës, duke u bërë thirrje studentëve të bojkotojnë mësimin, pastaj mblidhen para Kryeministrisë me thirrjet \"Rama në burg, Berisha në burg\". Sipas mediave vendase, policia shoqëron me forcë gjashtë vetë teksa largohen nga tubimi; në mbrëmje protestuesit djegin aty dordolecët e Ramës dhe të Berishës. Pa shifër: pamjet e ditës nuk lejojnë një matje të krahasueshme, sepse kamera ecën mes studentëve gjatë marshimit dhe kap vetëm ata që janë pranë saj.", en: "Monday, the students' twenty-first day: protesters enter several Tirana faculties calling on students to boycott classes, then gather outside the PM's office chanting \"Rama to prison, Berisha to prison\". According to local media, police forcibly take six people as they leave the gathering; in the evening protesters burn effigies of Rama and Berisha there. No figure: the day's footage doesn't allow a comparable measurement, because the camera walks among the students as they march and only catches those close to it." } },
  { day: 157, date: "2026-11-03", saturday: false, peak: null, mean: null, median: null, source: yt("7FDjD8gjhYI"),
    note: { sq: "E marta, dita e njëzetedytë e studentëve: nën shi, studentët marshojnë nga Politekniku te Fakulteti Ekonomik dhe ai i Inxhinierisë së Ndërtimit, duke u bërë thirrje studentëve të tjerë të bojkotojnë mësimin; para Politeknikut vendosin dhjetë karrige me fotografi të protestuesve të plagosur në protestat e mëparshme, që mediat vendase i përshkruajnë si përgjigje ndaj ftesës së re të Ramës për dialog. Pranë Ministrisë së Arsimit, në Rrugën e Durrësit, policia shoqëron disa protestues dhe rihap qarkullimin e mjeteve; sipas mediave vendase, një reporter televiziv shtyhet nga policia ndërsa filmon. Më pas një grup marshon para selisë së PD-së duke shprehur pakënaqësi me opozitën, ndërsa në mbrëmje protestuesit para Kryeministrisë kundërshtojnë gjobat për bllokim rrugësh, duke thënë se kanë protestuar paqësisht. Policia njofton 16 gjoba për bllokimin e qarkullimit gjatë protestës së 2 nëntorit dhe procedim penal për dy të mitur. Pesëmbëdhjetë organizata të shoqërisë civile kundërshtojnë masat e reja të qeverisë që kufizojnë të drejtën e protestës. Në Bruksel, shqiptarë protestojnë kundër Ramës gjatë vizitës së tij. Pa shifër: pamjet e ditës nuk lejojnë një matje të krahasueshme, sepse kamera ecën mes studentëve gjatë marshimit dhe kap vetëm ata që janë pranë saj.", en: "Tuesday, the students' twenty-second day: in the rain, students march from the Polytechnic to the Economics and Civil Engineering faculties, calling on other students to boycott classes; outside the Polytechnic they set out ten chairs with photographs of protesters injured in earlier protests, which local media describe as a response to Rama's renewed offer of dialogue. Near the Education Ministry, on Rruga e Durrësit, police take several protesters away and reopen the road to traffic; according to local media, a television reporter is pushed by police while filming. Later a group marches past the Democratic Party headquarters voicing discontent with the opposition, and in the evening protesters outside the PM's office dispute fines for blocking roads, saying they protested peacefully. Police announce 16 fines for blocking traffic during the protest of 2 November and criminal proceedings against two minors. Fifteen civil-society organisations oppose the government's new measures restricting the right to protest. In Brussels, Albanians protest against Rama during his visit. No figure: the day's footage doesn't allow a comparable measurement, because the camera walks among the students as they march and only catches those close to it." } },
  { day: 158, date: "2026-11-04", saturday: false, peak: 3.46, mean: 2.57, median: 2.54, source: yt("kWlZMjj-CSs"),
    note: { sq: "E mërkura, dita e njëzetetretë e studentëve: studentët marshojnë nga Politekniku te Fakulteti Ekonomik, ku hyjnë nëpër korridore duke u bërë thirrje studentëve të bojkotojnë mësimin, pastaj te Ministria e Arsimit dhe para Kryeministrisë, duke kërkuar dorëheqjen e Ramës; në disa fakultete mësimi vijon. Në mbrëmje, para Kryeministrisë, policia gjobit protestues dhe shoqëron dy aktivistë pas një debati për identifikimin dhe gjobat; protestuesit rrethojnë furgonin e policisë për ta penguar të largohet dhe përplasen me efektivët, ndërsa, sipas mediave vendase, policia përdor spraj me piper dhe disa gra marrin ndihmë mjekësore. Protestuesit mblidhen më pas para Drejtorisë së Policisë së Tiranës dhe të dy aktivistët lirohen po atë mbrëmje. Policia njofton 36 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë protestës së 3 nëntorit, të vendosura në zbatim të paketës ligjore për tubimet që qeveria miratoi një javë më parë, më 28 tetor. Studentët njoftojnë tubime kombëtare çdo të mërkurë e të shtunë në orën 14:00, me tubimin e radhës të shtunën, 7 nëntor, te Ministria e Arsimit. Raporti i Komisionit Evropian për Shqipërinë, i publikuar të mërkurën, i lidh protestat me mosmarrëveshjet për mjedisin dhe kërkesat për llogaridhënie, shënon përplasjet e tetorit dhe akuzat për përdorim të tepruar të forcës nga policia, si dhe bën thirrje për dialog.", en: "Wednesday, the students' twenty-third day: students march from the Polytechnic to the Economics faculty, where they walk through the corridors calling on students to boycott classes, then on to the Education Ministry and outside the PM's office, demanding Rama's resignation; in some faculties teaching continues. In the evening outside the PM's office, police fine protesters and take two activists away after a dispute over identification and fines; protesters surround the police van to stop it leaving and clash with officers, while according to local media police use pepper spray and several women receive medical assistance. Protesters then gather outside the Tirana Police Directorate, and both activists are released the same evening. Police announce 36 fines of about €55 each for blocking the road during the protest of 3 November, imposed under the legal package on assemblies that the government approved a week earlier, on 28 October. Students announce national rallies every Wednesday and Saturday at 14:00, with the next on Saturday 7 November at the Education Ministry. The European Commission's report on Albania, published on Wednesday, links the protests to disputes over the environment and demands for accountability, notes October's clashes and allegations of excessive force by police, and calls for dialogue." } },
  { day: 159, date: "2026-11-05", saturday: false, peak: null, mean: null, median: null, source: yt("0o6Pa9XYjYg"),
    note: { sq: "E enjtja, dita e njëzetekatërt e studentëve: dy grupe studentore dhe katër organizata të shoqërisë civile depozitojnë në Gjykatën Kushtetuese tri ankime kundër paketës për tubimet që qeveria miratoi më 28 tetor, duke kërkuar pezullimin e saj të përkohshëm; sipas kërkuesve, masat kufizojnë të drejtën e protestës. Rama e përsërit ftesën për dialog, thotë se dorëheqja e tij nuk imponohet nga rruga dhe njofton për të premten një dritare dialogu online. Ambasadorja e BE-së, Sofia Moreira de Sousa, kërkon përgjigje proporcionale dhe të ligjshme ndaj dhunës; sipas saj, raportimet për forcë joproporcionale të policisë ndaj gazetarëve duhen trajtuar me përparësi. Në mbrëmje protestuesit rikthehen para Kryeministrisë pavarësisht gjobave; policia njofton 31 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë protestës së 4 nëntorit. Pa shifër: pamjet nga rruga në transmetimin e mbrëmjes nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday, the students' twenty-fourth day: two student groups and four civil-society organisations file three applications with the Constitutional Court against the package on assemblies that the government approved on 28 October, asking for it to be suspended in the meantime; according to the applicants, the measures restrict the right to protest. Rama renews his offer of dialogue, says his resignation will not be imposed from the street and announces an online dialogue window for Friday. The EU ambassador, Sofia Moreira de Sousa, calls for a proportionate and lawful response to violence and says reports of disproportionate police force against journalists must be addressed as a priority. In the evening protesters return outside the PM's office despite the fines; police announce 31 fines of about €55 each for blocking the road during the protest of 4 November. No figure: the street views in the evening broadcast aren't enough for a measurement comparable with other days." } },
  { day: 160, date: "2026-11-06", saturday: false, peak: 2.27, mean: 2.27, median: 2.34, source: yt("lgTtX1EBh4I"),
    note: { sq: "E premtja, dita e njëzetepestë e studentëve: protestuesit mblidhen në mbrëmje para Kryeministrisë duke kërkuar dorëheqjen e Ramës. Rama e përsërit në mëngjes ftesën për dialog me tryezën prej guri, pastaj prezanton \"Fol me Kryeministrin\", një kanal komunikimi online 24 orë në ditë; grupi Studentët n'Protestë e refuzon dialogun dhe e mban kërkesën për dorëheqjen e tij. Policia njofton 12 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë protestës së 5 nëntorit. Në Korçë, ambasadorja e Holandës, Marleen Monster, thotë se protestat janë një e drejtë themelore dhe se liria e medias kërkon më shumë vëmendje, duke shprehur shqetësim për dhunën. Sipas një hetimi të Shteg Investigativ, Autoriteti i Mediave Audiovizive (AMA) ka vendosur më 30 tetor gjashtë sanksione ndaj televizioneve për debate në studio; televizionet paralajmërojnë censurë dhe autocensurë, ndërsa AMA thotë se liria e shprehjes nuk justifikon thirrjet për dhunë. Për të shtunën, 7 nëntor, studentët mbajnë thirrjen për tubim kombëtar në orën 14:00 para Ministrisë së Arsimit, ndërsa degët e PD-së mobilizojnë mbështetësit. Për të premten nuk u gjet asnjë transmetim i drejtpërdrejtë nga rruga: shifra vjen nga katër pamje të tubimit të mbrëmjes në një video të shkurtër të Top News.", en: "Friday, the students' twenty-fifth day: protesters gather in the evening outside the PM's office demanding Rama's resignation. In the morning Rama renews his offer of dialogue at the stone table, then presents \"Fol me Kryeministrin\" (Talk to the Prime Minister), an online channel open 24 hours a day; the group Studentët n'Protestë rejects the dialogue and keeps its demand for his resignation. Police announce 12 fines of about €55 each for blocking the road during the protest of 5 November. In Korçë, the Dutch ambassador, Marleen Monster, says protests are a fundamental right and that media freedom needs more attention, expressing concern about the violence. According to an investigation by Shteg Investigativ, the Audiovisual Media Authority (AMA) issued six sanctions against broadcasters over studio debates on 30 October; broadcasters warn of censorship and self-censorship, while AMA says freedom of expression does not justify calls for violence. For Saturday 7 November, students keep their call for a national rally at 14:00 outside the Education Ministry, while Democratic Party branches mobilise supporters. No live stream from the street was found for Friday: the figure comes from four shots of the evening gathering in a short Top News clip." } },
  { day: 161, date: "2026-11-07", saturday: true, peak: 7.38, mean: 3.58, median: 3.5, source: yt("wujhM1kxu0Q"),
    note: { sq: "E shtuna, dita e njëzetegjashtë e studentëve: tubimi i tyre nis në orën 14:00 para Ministrisë së Arsimit, ndërsa mbështetës të PD-së marshojnë veçmas nga selia e partisë drejt Kryeministrisë. Kur mbështetësit e PD-së tentojnë t'i bashkohen tubimit, disa studentë nuk i pranojnë dhe mes pjesëmarrësve ka përplasje fizike. Te ministria disa protestues djegin kosha plehrash dhe hedhin gurë, ndërsa policia përdor spraj, gaz lotsjellës dhe top uji. Protesta vijon te Kryeministria, ku disa protestues hedhin gurë, fishekzjarrë e molotovë dhe policia përdor gaz lotsjellës e top uji; pas shpërndarjes, policia shoqëron disa protestues pranë selisë së PD-së, ndërsa në mbrëmje protestuesit rigrupohen para Kryeministrisë me thirrjet \"Rama në burg, Berisha në burg\". Sipas një shkrese të SPAK-ut të datës 6 nëntor, të bërë publike të shtunën, kallëzimi ndaj Ramës dhe Këshillit Kombëtar të Territorit për projektet e resorteve në Zvërnec, Baks-Rrjoll e Divjakë-Karavasta është regjistruar si procedim penal që më 10 shtator; shkresa nuk emërton të dyshuar. Në një deklaratë të publikuar të shtunën, zëvendëspresidentja e Asamblesë Parlamentare të OSBE-së, Gudrun Kugler, kërkon hetimin e abuzimeve të pretenduara të policisë, ndalimin e frikësimit të studentëve dhe përmbajtje nga protestuesit. Aktivistët paralajmërojnë për 28 nëntor një protestë masive dhe presin pjesëmarrjen e diasporës.", en: "Saturday, the students' twenty-sixth day: their rally starts at 14:00 outside the Education Ministry, while Democratic Party supporters march separately from the party's headquarters towards the PM's office. When the Democratic Party supporters try to join the rally, some students refuse to let them in and scuffles break out among participants. At the ministry some protesters set rubbish bins alight and throw stones, while police use spray, tear gas and water cannon. The protest moves on to the PM's office, where some protesters throw stones, fireworks and Molotov cocktails and police use tear gas and water cannon; after the dispersal police take several protesters away near the Democratic Party headquarters, and in the evening protesters regroup outside the PM's office chanting \"Rama to prison, Berisha to prison\". According to a SPAK letter dated 6 November and made public on Saturday, the complaint against Rama and the National Territory Council over resort projects in Zvërnec, Baks-Rrjoll and Divjakë-Karavasta was registered as criminal proceedings on 10 September; the letter names no suspects. In a statement published on Saturday, the vice-president of the OSCE Parliamentary Assembly, Gudrun Kugler, calls for an investigation into alleged police abuse, an end to the intimidation of students and restraint from protesters. Activists announce a mass protest on 28 November and expect the diaspora to take part." } },
  { day: 162, date: "2026-11-08", saturday: false, peak: null, mean: null, median: null, source: yt("gsk3j5LZeFk"),
    note: { sq: "E diela, dita e njëzeteshtatë e studentëve: nën shi, protestuesit mblidhen në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun. Në mëngjes Rama e përsërit thirrjen për dialog përmes kanalit online \"Fol me Kryeministrin\". Policia njofton për protestën e së shtunës katër arrestime, shtatë persona të tjerë të proceduar penalisht dhe 12 masa administrative, mes tyre një gjobë prej 500 mijë lekësh. Në Londër, shqiptarë të diasporës mblidhen para ambasadës së Shqipërisë në solidaritet me protestat, duke kërkuar dorëheqjen e Ramës. Pa shifër: për të dielën nuk u gjet asnjë transmetim i drejtpërdrejtë nga rruga dhe dy videot e shkurtra të News24 nuk mjaftojnë për një matje të krahasueshme.", en: "Sunday, the students' twenty-seventh day: in the rain, protesters gather in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue. In the morning Rama renews his call for dialogue through the online channel \"Fol me Kryeministrin\" (Talk to the Prime Minister). Police announce four arrests, seven other people facing criminal proceedings and 12 administrative measures over Saturday's protest, among them a fine of about €5,500. In London, members of the Albanian diaspora gather outside Albania's embassy in solidarity with the protests, demanding Rama's resignation. No figure: no live stream from the street was found for Sunday, and two short News24 clips aren't enough for a comparable measurement." } },
  { day: 163, date: "2026-11-09", saturday: false, peak: null, mean: null, median: null, source: yt("2mKHGVcPGds"),
    note: { sq: "E hëna, dita e njëzetetetë e studentëve: një grup protestuesish mblidhet në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun; sipas mediave vendase, ka debate të tensionuara me policinë për identifikimin dhe gjobat, pas të cilave efektivët largohen. Policia njofton 21 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë tubimit të 8 nëntorit. Sindikata e punonjësve të universiteteve mbështet protestat studentore të së mërkurës dhe të së shtunës dhe u kërkon institucioneve të përshtatin kalendarin akademik pa penalizuar pjesëmarrësit, ndërsa këshilli studentor i Fakultetit të Teknologjisë së Informacionit pezullon nga e hëna bojkotin total të mësimit. Në një deklaratë të përbashkët, Federata Evropiane e Gazetarëve dhe organizata partnere regjistrojnë 55 incidente ndaj gazetarëve nga 13 deri më 31 tetor (shumicën prej tyre të atribuara policisë) dhe kërkojnë hetime. Në një seancë dëgjimore në Kuvend, drejtori i policisë mbron përdorimin e mjeteve speciale dhe thotë se për to nuk janë shpenzuar fonde nga buxheti i shtetit. Pa shifër: pamjet nga rruga në transmetimin e mbrëmjes nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Monday, the students' twenty-eighth day: a group of protesters gathers in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue; according to local media, there are tense exchanges with police over identity checks and fines, after which the officers leave. Police announce 21 fines of about €55 each for blocking the road during the gathering of 8 November. The university employees' union backs the students' Wednesday and Saturday protests and asks institutions to adjust the academic calendar without penalising participants, while the student council of the Information Technology faculty suspends its total boycott of classes from Monday. In a joint statement, the European Federation of Journalists and partner organisations record 55 incidents against journalists from 13 to 31 October (most of them attributed to police) and call for investigations. At a parliamentary hearing, the police chief defends the use of special equipment and says no state-budget funds were spent on it. No figure: the street views in the evening broadcast aren't enough for a measurement comparable with other days." } },
  { day: 164, date: "2026-11-10", saturday: false, peak: null, mean: null, median: null, source: yt("o_Xn6G8Qba4"),
    note: { sq: "E marta, dita e njëzetenëntë e studentëve: qytetarë, studentë dhe pedagogë mblidhen në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun. Në Forumin e Paqes në Paris, Rama thotë se protestat e mëdha të fillimit të qershorit i nxiti projekti i lidhur me Kushnerin, ndërsa dhunën e mëvonshme ia atribuon një grupi të vogël. Në Komisionin e Punëve të Jashtme të Parlamentit Evropian, kryetari David McAllister shpreh shqetësim për korrupsionin, abuzimin me pushtetin dhe koston e jetesës; eurodeputeti Andrey Kovatchev kërkon mbrojtjen e së drejtës për protestë paqësore dhe hetimin e pretendimeve për forcë joproporcionale të policisë, por edhe të dhunës dhe dëmtimit të pronës nga protestuesit, ndërsa eurodeputeti gjerman Michael Gahler mbështet një qeveri teknike. Një hetim i BIRN përshkruan gjoba dhe shoqërime të përsëritura të protestuesve; sipas tij, deri të shtunën në mesditë policia kishte njoftuar 105 gjoba me vlerë gjithsej 525 mijë lekë. Për të mërkurën, 11 nëntor, njoftohet protestë kombëtare në orën 14:00 para Ministrisë së Arsimit, me marshim drejt Kryeministrisë. Pa shifër: pamjet nga rruga në transmetimin e mbrëmjes nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Tuesday, the students' twenty-ninth day: citizens, students and lecturers gather in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue. At the Paris Peace Forum, Rama says the large protests of early June were sparked by the Kushner-linked project, while attributing the later violence to a small group. In the European Parliament's Foreign Affairs Committee, its chair David McAllister voices concern about corruption, abuse of power and the cost of living; MEP Andrey Kovatchev calls for the right to peaceful protest to be protected and for alleged disproportionate police force to be investigated, as well as violence and property damage by protesters, while German MEP Michael Gahler backs a technical government. A BIRN investigation describes repeated fines and police escorts of protesters; according to it, police had announced 105 fines totalling about €5,800 by Saturday midday. A national protest is announced for Wednesday 11 November at 14:00 outside the Education Ministry, with a march to the PM's office. No figure: the street views in the evening broadcast aren't enough for a measurement comparable with other days." } },
  { day: 165, date: "2026-11-11", saturday: false, peak: 3.36, mean: 2.59, median: 2.62, source: yt("BM70nN4PR9k"),
    note: { sq: "E mërkura, dita e tridhjetë e studentëve: sipas mediave vendase, bojkoti i mësimit është vetëm i pjesshëm dhe mobilizimi nis pranë Politeknikut, me thirrje drejtuar fakulteteve të tjera. Pas një tubimi pa incidente para Ministrisë së Arsimit, protestuesit marshojnë drejt Kryeministrisë, ku kërkojnë dorëheqjen e Ramës dhe një qeveri teknike që të organizojë zgjedhje të lira. Në mbrëmje, sipas News24, policia gjobit një të ri tjetër, megjithëse tubimi është i qetë. Policia njofton 37 gjoba për bllokimin e rrugës gjatë tubimeve të 9 dhe 10 nëntorit. Sipas News24, studentë të Mjekësisë mblidhen te Qendra Spitalore Universitare \"Nënë Tereza\" për një leksion të hapur që kishte njoftuar ministrja e Arsimit, Mirela Kumbaro, por ministrja nuk paraqitet. Në Dublin, shqiptarë protestojnë gjatë vizitës së Ramës, duke kërkuar dorëheqjen e tij dhe duke thënë se Shqipëria nuk është në shitje; aty Rama thotë se në protesta tani janë përfshirë opozita dhe ekstremistët dhe se ka edhe ndërhyrje iraniane në rrjetet sociale. Sipas gazetës The Irish Times, gjatë vizitës një vezë hidhet drejt Ramës dhe policia irlandeze arreston një burrë, i cili lirohet pa akuzë; protestuesit thonë se biletat e tyre për fjalimin e Ramës u anuluan, ndërsa organizatori, Instituti i Çështjeve Ndërkombëtare dhe Evropiane, thotë se pjesëmarrjen në sallë e kufizoi te anëtarët dhe se listën e pjesëmarrësve nuk ua dha përfaqësuesve shqiptarë.", en: "Wednesday, the students' thirtieth day: according to local media, the boycott of classes is only partial and the mobilisation starts near the Polytechnic, with calls to other faculties. After an incident-free rally outside the Education Ministry, protesters march towards the PM's office, where they demand Rama's resignation and a technical government to organise free elections. In the evening, according to News24, police fine another young protester even though the gathering is calm. Police announce 37 fines for blocking the road during the gatherings of 9 and 10 November. According to News24, medical students gather at the Mother Teresa University Hospital Centre for an open lecture announced by Education Minister Mirela Kumbaro, but the minister does not turn up. In Dublin, Albanians protest during Rama's visit, demanding his resignation and saying Albania is not for sale; there, Rama says the opposition and extremists are now involved in the protests and that there is also Iranian interference on social media. According to The Irish Times, an egg is thrown at Rama during the visit and Irish police arrest a man, who is released without charge; protesters say their tickets for Rama's talk were cancelled, while the host, the Institute of International and European Affairs, says it restricted in-person attendance to its members and did not give the attendee list to Albanian representatives." } },
  { day: 166, date: "2026-11-12", saturday: false, peak: null, mean: null, median: null, source: yt("zBlvFfArb3o"),
    note: { sq: "E enjtja, dita e tridhjetenjëtë e studentëve: studentë dhe qytetarë mblidhen në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun. Sipas News24, gjatë ndeshjes së Shqipërisë me Finlandën në stadiumin Air Albania disa tifozë kërkojnë me thirrje dorëheqjen e Ramës, ndërsa në tribunë Tifozat Kuqezi shpalosin një koreografi në mbështetje të protestuesit të plagosur në sy më 24 tetor. Policia njofton 26 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë tubimit të 11 nëntorit. Në një intervistë për News24, një protestues thotë se diaspora pritet në Tiranë më 28 dhe 29 nëntor dhe se më 28 nëntor ata që vijnë nga veriu do të takohen me ata nga jugu te ish-stacioni i trenit, para se të nisen drejt sheshit. Në Dublin, në samitin e Komunitetit Politik Evropian, Rama mbron mandatin zgjedhor dhe thotë se negociatat për projektin e lidhur me Kushnerin vazhdojnë. Pa shifër: për të enjten nuk u bë matje; transmetimi i News24 në mbrëmje është program studioje që e tregon tubimin në një panel pranë studios.", en: "Thursday, the students' thirty-first day: students and citizens gather in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue. According to News24, during Albania's match against Finland at the Air Albania stadium some fans chant for Rama's resignation, while in the stands the national team's supporters' group Tifozat Kuqezi stages a display in support of the protester injured in the eye on 24 October. Police announce 26 fines of about €55 each for blocking the road during the gathering of 11 November. In an interview with News24, a protester says the diaspora is expected in Tirana on 28 and 29 November and that on 28 November those arriving from the north will meet those from the south at the former railway station before setting off towards the square. In Dublin, at the European Political Community summit, Rama defends the electoral mandate and says negotiations on the Kushner-linked project are continuing. No figure: no measurement was made for Thursday; News24's evening broadcast is a studio programme that shows the gathering in a panel beside the studio." } },
  { day: 167, date: "2026-11-13", saturday: false, peak: null, mean: null, median: null, source: yt("iZxH83kzdes"),
    note: { sq: "E premtja, dita e tridhjetedytë e studentëve: studentë dhe qytetarë mblidhen në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun. Sindikata e punonjësve të universiteteve fton pedagogët dhe stafin universitar t'i bashkohen protestës kombëtare të studentëve të shtunën, 14 nëntor, në orën 14:00 para Ministrisë së Arsimit. News24 shkruan për një studim mbi zgjerimin e Bashkimit Evropian, të kërkuar nga Komisioni i Punëve të Jashtme i Parlamentit Evropian, që trajton edhe protestat e verës me të dhëna deri në fund të korrikut; sipas një të intervistuari në studim, protestat nxorën në pah përqendrimin e pushtetit. Autorët shënojnë se mendimet e tyre nuk përfaqësojnë qëndrimin zyrtar të Parlamentit. Pa shifër: transmetimi i mbrëmjes përzien studion me pamje nga rruga dhe matja e tij u ndërpre; tri videot e shkurtra nga rruga nuk mjaftojnë për një matje të krahasueshme.", en: "Friday, the students' thirty-second day: students and citizens gather in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue. The university employees' union invites lecturers and university staff to join the students' national protest on Saturday 14 November at 14:00 outside the Education Ministry. News24 reports on a study of European Union enlargement, requested by the European Parliament's Foreign Affairs Committee, which also covers the summer protests with evidence up to the end of July; according to one interviewee in the study, the protests exposed a concentration of power. The authors note that their views are not the Parliament's official position. No figure: the evening broadcast mixes studio and street footage and its measurement was stopped; three short street clips aren't enough for a comparable measurement." } },
  { day: 168, date: "2026-11-14", saturday: true, peak: 5.13, mean: 2.59, median: 2.39, source: yt("VrE2yx6sM6I"),
    note: { sq: "E shtuna, dita e tridhjetetretë e studentëve: nën shi, protesta kombëtare e studentëve nis në orën 14:00 para Ministrisë së Arsimit, ku studentë dhe qytetarë bllokojnë Rrugën e Durrësit dhe kërkojnë dorëheqjen e Ramës, jo dialog; sipas mediave vendase, u bashkohen edhe pedagogë dhe përfaqësues të diasporës. Pas rreth një ore e gjysmë, protestuesit marshojnë nëpër Zogun e Zi, 21 Dhjetorin dhe Rrugën Vasil Shanto drejt Kryeministrisë; sipas mediave vendase, gjatë rrugës disa prej tyre dëmtojnë panele reklamash, parmakë e stacione autobusi. Më pas, sipas Euronews Albania, dy protestues tentojnë të thyejnë me një shtyllë hekuri derën e Kryesisë së Kuvendit, ndërsa media të tjera raportojnë gurë të hedhur drejt godinës dhe disa persona të shoqëruar nga policia. Në mëngjes, në Manëz, protestues hedhin vezë drejt eskortës së Ramës, që po shkonte në Asamblenë e Partisë Socialiste. Në Asamble, Rama mbron mandatin zgjedhor dhe u bën thirrje socialistëve të dalin në çdo lagje e fshat për të biseduar me qytetarët.", en: "Saturday, the students' thirty-third day: in the rain, the students' national protest starts at 14:00 outside the Education Ministry, where students and citizens block Rruga e Durrësit and demand Rama's resignation, not dialogue; according to local media, lecturers and representatives of the diaspora join them. After about an hour and a half the protesters march through Zogu i Zi, 21 Dhjetori and Rruga Vasil Shanto towards the PM's office; according to local media, some of them damage advertising panels, railings and bus stops along the way. Later, according to Euronews Albania, two protesters try to break down the door of the Parliament presidency with a metal pole, while other outlets report stones thrown at the building and several people taken away by police. In the morning in Manëz, protesters throw eggs at Rama's convoy on its way to the Socialist Party Assembly. At the Assembly, Rama defends the electoral mandate and calls on Socialists to go out to every neighbourhood and village to talk with citizens." } },
  { day: 169, date: "2026-11-15", saturday: false, peak: null, mean: null, median: null, source: yt("xbeWpJq-Ym0"),
    note: { sq: "E diela, dita e tridhjetekatërt e studentëve: qytetarë dhe studentë mblidhen sërish në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës dhe duke refuzuar dialogun; disa të rinj gjuajnë topa futbolli drejt godinës. Sipas News24, policia shoqëron disa protestues ndonëse tubimi është paqësor; sipas Report TV, tubimi i shkurtër ka pak pjesëmarrës dhe asnjë incident tjetër përveç topave. Për protestën e së shtunës në Tiranë, policia njofton tre të arrestuar (njëri 15 vjeç), 18 persona të tjerë të proceduar penalisht dhe 44 masa administrative, mes tyre dy gjoba nga 500 mijë lekë; për vezët e hedhura po atë mëngjes drejt eskortës së Ramës, njofton dy të arrestuar në Durrës dhe nëntë persona të tjerë të proceduar penalisht. Në një intervistë për News24, një aktivist i diasporës thotë se po bëhen koordinimet e fundit për protestën kombëtare të diasporës në Tiranë më 28 nëntor. Pa shifër: në transmetimin e mbrëmjes vetëm nëntë pamje janë të përdorshme, të gjitha me ekran të ndarë, ku tubimi zë një panel dhe pjesën më të madhe të matjes e sjellin pamjet e tjera të regjistruara pranë tij.", en: "Sunday, the students' thirty-fourth day: citizens and students gather again in the evening outside the PM's office, demanding Rama's resignation and rejecting dialogue; some young people kick footballs towards the building. According to News24, police take several protesters away although the gathering is peaceful; according to Report TV, the short gathering has few participants and no other incident besides the footballs. Over Saturday's protest in Tirana, police announce three people arrested (one aged 15), 18 other people facing criminal proceedings and 44 administrative measures, among them two fines of about €5,500 each; over the eggs thrown at Rama's convoy that morning, they announce two people arrested in Durrës and nine other people facing criminal proceedings. In an interview with News24, a diaspora activist says final arrangements are under way for the diaspora's national protest in Tirana on 28 November. No figure: in the evening broadcast only nine shots are usable, all split screens in which the gathering fills one panel and most of the measurement comes from the other recorded footage beside it." } },
  { day: 170, date: "2026-11-16", saturday: false, peak: 2.69, mean: 2.27, median: 2.12, source: yt("kSwTTbA5zjc"),
    note: { sq: "E hëna: pavarësisht motit të keq, protestuesit mblidhen sërish në mbrëmje para Kryeministrisë, duke kërkuar dorëheqjen e Ramës. Sipas mediave vendase, policia i shtyn nga Bulevardi Dëshmorët e Kombit në trotuar, ku ka përplasje, shoqëron disa prej tyre dhe i ndjek kur tubimi marshon drejt Sheshit Skënderbej. Protestues të intervistuar thonë se policia ishte njoftuar për tubimet dhe e quajnë ndërhyrjen të paligjshme. Policia njofton 23 gjoba nga 5 mijë lekë për bllokimin e rrugës gjatë tubimit të 15 nëntorit. Në intervista për News24, një protestuese e gjobitur pas bllokimit të Rrugës së Durrësit thotë se nuk ka mundësi ta paguajë gjobën, ndërsa babai i një 15-vjeçari të gjobitur flet për vështirësitë e familjes. Sipas një njoftimi të Prokurorisë së Posaçme kundër Korrupsionit dhe Krimit të Organizuar, të botuar nga News24, çështja ndaj Belinda Ballukut dhe të pandehurve të tjerë për dhjetë procedura prokurimi dërgohet për gjykim. Shifra numëron të gjithë njerëzit në pamje: tetë nga dhjetë pamjet më të larta janë nga përplasja në fillim të transmetimit, ku një pjesë e madhe e njerëzve në pamje janë policë.", en: "Monday: despite the bad weather, protesters gather again in the evening outside the PM's office, demanding Rama's resignation. According to local media, police push them off Bulevardi Dëshmorët e Kombit onto the pavement, where there are scuffles, take several of them away and follow them as the gathering marches towards Skanderbeg Square. Protesters interviewed say the police had been notified of the gatherings and call the intervention unlawful. Police announce 23 fines of about €55 each for blocking the road during the gathering of 15 November. In interviews with News24, a protester fined after blocking Rruga e Durrësit says she cannot afford to pay, while the father of a fined 15-year-old describes the family's hardship. According to a statement by the Special Prosecution Office against Corruption and Organised Crime, published by News24, the case against Belinda Balluku and other defendants over ten procurement procedures is sent to trial. The figure counts everyone in view: eight of the ten highest shots are from the confrontation at the start of the broadcast, where police officers make up a large share of the people in view." } },
  { day: 171, date: "2026-11-17", saturday: false, peak: null, mean: null, median: null, source: yt("bB9ZkcAVvUA"),
    note: { sq: "E marta: sipas mediave vendase, policia i shtyn protestuesit nga bulevardi para Kryeministrisë në trotuar dhe shoqëron disa prej tyre; një vajzë i bie të fikët gjatë ndërhyrjes. Një avokate dhe mediat vendase flasin për 17 të shoqëruar, mes tyre një fotoreporter. Një letër e hapur e 51 organizatave shqiptaro-amerikane, sipas publikuesve të saj, i kërkon Ramës dorëheqjen dhe hetim të pavarur për abuzimet e pretenduara të policisë. Gjykata e Durrësit liron dy protestuesit e arrestuar për vezët e hedhura të shtunën drejt eskortës së Ramës dhe e shpall arrestimin e tyre të paligjshëm. Pa shifër: vetëm një pamje e ditës është e përdorshme, shumë pak për një matje të krahasueshme.", en: "Tuesday: according to local media, police push protesters off the boulevard outside the PM's office onto the pavement and take several away; a young woman faints during the intervention. A lawyer and local media report 17 people taken away, among them a photojournalist. An open letter from 51 Albanian-American organisations, according to its publishers, calls on Rama to resign and asks for an independent investigation of alleged police abuses. The Durrës court releases the two protesters arrested over the eggs thrown at Rama's convoy on Saturday and rules their arrest unlawful. No figure: only one shot from the day is usable, too few for a comparable measurement." } },
  { day: 172, date: "2026-11-18", saturday: false, peak: 3.16, mean: 2.51, median: 2.57, source: yt("L_Hn-ZgryLQ"),
    note: { sq: "E mërkura: protestuesit marshojnë nga Ministria e Arsimit drejt Kuvendit gjatë debatit për buxhetin e vitit 2027; në mbrëmje, para Kryeministrisë, policia i zhvendos nga bulevardi në trotuar. Një televizion vendas thotë se efektivët ushtruan forcë ndaj gazetares së tij; Asociacioni i Gazetarëve të Shqipërisë kërkon verifikim të pavarur. Policia e Shtetit njofton se 24 persona procedohen penalisht për tubimin e së martës dhe se dy efektivë u lënduan. Shifra vjen nga pamjet me ekran të ndarë, ku protesta shfaqet pranë një folësi në Kuvend.", en: "Wednesday: protesters march from the Ministry of Education to Parliament during the debate on the 2027 budget; in the evening, outside the PM's office, police move them off the boulevard onto the pavement. A local TV channel says officers used force against its reporter; the Association of Journalists of Albania calls for an independent check. The State Police announce that 24 people face criminal proceedings over Tuesday's gathering and that two officers were injured. The figure comes from split screens showing the protest beside a speaker in Parliament." } },
  { day: 173, date: "2026-11-19", saturday: false, peak: null, mean: null, median: null, source: yt("poR1omtx6aE"),
    note: { sq: "E enjtja: protestuesit kthehen para Kryeministrisë duke kërkuar dorëheqjen e Ramës; aktivistja Greta Thunberg u bashkohet atyre dhe kritikon trajtimin e tyre nga policia. Sipas mediave vendase, policia i shtyn në trotuar, shoqëron disa prej tyre dhe përdor spraj irritues. Në mbrëmje, një grup mblidhet në solidaritet para Komisariatit Nr. 1, ku shoqërohen të tjerë. Dy komisione parlamentare miratojnë dy masa të qeverisë për tubimet: një deputete e opozitës vë në dyshim kushtetutshmërinë e tyre, ndërsa zëvendësministri i Brendshëm thotë se synojnë dhunën, jo protestën paqësore. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday: protesters return to the PM's office, demanding Rama's resignation; activist Greta Thunberg joins them and criticises how the police treat them. According to local media, police push them onto the pavement, take several away and use irritant spray. In the evening, a group gathers in solidarity outside Police Station No. 1, where more are taken away. Two parliamentary committees approve two government measures on assemblies: an opposition MP questions their constitutionality, while the deputy interior minister says they target violence, not peaceful protest. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 174, date: "2026-11-20", saturday: false, peak: null, mean: null, median: null, source: yt("Vwf_5_zg1us"),
    note: { sq: "E premtja: protestuesit mblidhen sërish para Kryeministrisë duke kërkuar dorëheqjen e Ramës. Sipas mediave vendase, policia i shtyn nga bulevardi në trotuar, ku ka përplasje, shoqëron disa prej tyre dhe i ndjek kur tubimi marshon nëpër Tiranë drejt Myslym Shyrit. Një banderolë fton për protestën e 28 nëntorit, ndërsa studentët dhe pedagogët njoftojnë tubime për të shtunën. Policia e Shtetit njofton se tre persona procedohen penalisht për tubimin e së enjtes. Të premten vonë në mbrëmje, Rama takon në Pallatin e Brigadave një grup që ai e quan studentë. Pa shifër: vetëm tri pamje, të gjitha nga e njëjta skenë, janë të përdorshme, shumë pak për një matje të krahasueshme.", en: "Friday: protesters gather again outside the PM's office, demanding Rama's resignation. According to local media, police push them off the boulevard onto the pavement, where there are scuffles, take several of them away and follow them as the gathering marches through Tirana towards Myslym Shyri Street. A banner calls for the protest on 28 November, while students and lecturers announce gatherings for Saturday. The State Police announce that three people face criminal proceedings over Thursday's gathering. Late on Friday evening, Rama meets a group he describes as students at the Palace of Brigades. No figure: only three shots, all from the same scene, are usable, too few for a comparable measurement." } },
  { day: 175, date: "2026-11-21", saturday: true, peak: 4.46, mean: 2.66, median: 2.49, source: yt("WlC5A3tQX80"),
    note: { sq: "E shtuna: në Universitetin Politeknik, studentë shpallin Lëvizjen Studentore Kombëtare, një organizim të pavarur që e quan veten vijim të protestës qytetare. Lëvizja kërkon llogaridhënie nga institucionet dhe një hetim të pavarur për dhunën; thotë se nuk do të hyjë në bisedime me Ramën. Pas një tubimi para Ministrisë së Arsimit, protestuesit marshojnë nëpër qendrën e Tiranës drejt Kryeministrisë e më pas drejt Sheshit Skënderbej. Në mbrëmje, sipas mediave vendase, policia hyn në lokale pranë Kullave Binjake dhe shoqëron me forcë disa protestues.", en: "Saturday: at the Polytechnic University, students announce the National Student Movement, an independent organisation that calls itself a continuation of the civic protest. The movement asks for accountability from institutions and an independent investigation into the violence, and says it will not enter talks with Rama. After a rally outside the Education Ministry, protesters march through central Tirana to the PM's office and then on to Skanderbeg Square. In the evening, according to local media, police enter venues near the Twin Towers and take several protesters away by force." } },
  { day: 176, date: "2026-11-22", saturday: false, peak: null, mean: null, median: null, source: "https://oranews.tv/protesta-ne-diten-e-176-te-qytetaret-marshojne-ne-tirane-mes-reshjeve-te-shiut-i1369775",
    note: { sq: "E diela: protestuesit mblidhen në Bulevardin Dëshmorët e Kombit pranë Kryeministrisë dhe pas afro një ore marshojnë në shi nëpër qendrën e Tiranës, duke kërkuar dorëheqjen e Ramës. Sipas disa mediave vendase, policia largon me forcë njerëzit që qëndronin në trotuar para godinës, ndërsa një medium tjetër nuk raporton incidente. Policia e Shtetit njofton se për protestën e së shtunës dhjetë persona procedohen penalisht dhe u mbajtën 13 procesverbale për kundërvajtje administrative. Pa shifër: për të dielën nuk u gjet asnjë transmetim i drejtpërdrejtë nga rruga.", en: "Sunday: protesters gather on Bulevardi Dëshmorët e Kombit near the PM's office and, after almost an hour, march through central Tirana in the rain, demanding Rama's resignation. According to some local media, police forcibly remove people standing on the pavement outside the building, while another outlet reports no incidents. The State Police announce that ten people face criminal proceedings over Saturday's protest and that 13 reports of administrative violations were drawn up. No figure: no live stream from the street was found for Sunday." } },
  { day: 177, date: "2026-11-23", saturday: false, peak: null, mean: null, median: null, source: yt("iw7RzDE2s20"),
    note: { sq: "E hëna: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës; disa prej tyre thonë se pa dorëheqjen e tij nuk ka dialog. Sipas mediave vendase, policia i shtyn njerëzit nga bulevardi drejt trotuarit pranë Kuvendit dhe tenton të largojë të tjerë nga trotuari para Kryeministrisë. Më pas protestuesit marshojnë përgjatë Unazës së Tiranës. Ata u bëjnë thirrje qytetarëve nga gjithë Shqipëria dhe diaspora të bashkohen në protestën e Ditës së Pavarësisë, të shtunën më 28 nëntor. Pa shifër: vetëm katër pamje, të gjitha nga e njëjta skenë, janë të përdorshme, shumë pak për një matje të krahasueshme.", en: "Monday: protesters gather outside the PM's office, demanding Rama's resignation; some of them say there can be no dialogue without it. According to local media, police push people off the boulevard towards the pavement near Parliament and try to remove others from the pavement outside the PM's office. Protesters then march along Tirana's ring road. They call on people from across Albania and the diaspora to join the Independence Day protest on Saturday, 28 November. No figure: only four shots, all from the same scene, are usable, too few for a comparable measurement." } },
  { day: 178, date: "2026-11-24", saturday: false, peak: null, mean: null, median: null, source: yt("70WmiZMYOvs"),
    note: { sq: "E marta: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës dhe bëjnë thirrje për mobilizim kombëtar të shtunën më 28 nëntor. Sipas mediave vendase, ka tension dhe policia i shtyn protestuesit nga rruga drejt trotuarit pranë Kuvendit. Më pas ata marshojnë nëpër rrugët e Tiranës dhe kthehen në Bulevardin Dëshmorët e Kombit. Pa shifër: vetëm shtatë pamje, të gjitha nga e njëjta skenë, janë të përdorshme, shumë pak për një matje të krahasueshme.", en: "Tuesday: protesters gather outside the PM's office, demanding Rama's resignation, and call for a national mobilization on Saturday, 28 November. According to local media, there is tension and police push protesters off the road towards the pavement near Parliament. They then march through the streets of Tirana and return to Bulevardi Dëshmorët e Kombit. No figure: only seven shots, all from the same scene, are usable, too few for a comparable measurement." } },
  { day: 179, date: "2026-11-25", saturday: false, peak: null, mean: null, median: null, source: yt("K1Jf3U7b6Do"),
    note: { sq: "E mërkura: pavarësisht shiut, qytetarë, studentë, pedagogë dhe aktivistë mblidhen me çadra para Kryeministrisë, duke kërkuar dorëheqjen e Ramës. Ata bëjnë thirrje për mobilizim mbarëkombëtar në protestën e Ditës së Pavarësisë, të shtunën më 28 nëntor; thonë se protesta do të vijojë edhe pas saj. Sipas mediave vendase, policia e Tiranës i kërkon Gjykatës Administrative ekzekutimin e gjobave të vendosura më parë ndaj protestuesve. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Wednesday: despite the rain, citizens, students, lecturers and activists gather with umbrellas outside the PM's office, demanding Rama's resignation. They call for a nationwide mobilization for the Independence Day protest on Saturday, 28 November, and say the protest will continue after it. According to local media, Tirana police ask the Administrative Court to enforce fines previously imposed on protesters. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 180, date: "2026-11-26", saturday: false, peak: null, mean: null, median: null, source: yt("Xr8HcGjgNdY"),
    note: { sq: "E enjtja: në shi, protestuesit mblidhen para Kryeministrisë; thonë se dorëheqja e Ramës nuk negociohet dhe përsërisin thirrjen për protestën e Ditës së Pavarësisë, të shtunën më 28 nëntor. Sipas mediave vendase, policia i shtyn njerëzit nga rruga drejt trotuarit përballë, pranë zyrave të Kuvendit. Pas tubimit, protestuesit marshojnë nëpër Tiranë. Gjykata Kushtetuese pezullon, deri në vendimin përfundimtar, vetëm dispozitën që parashikon gjoba për bllokimin e rrugëve gjatë tubimeve. Një grup studentësh dhe protestuesish të tjerë shpall nismën politike \"Të Bashkuar për Shqipërinë\" dhe thotë se ka nisur mbledhjen e firmave. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday: in the rain, protesters gather outside the PM's office; they say Rama's resignation is not negotiable and renew the call for the Independence Day protest on Saturday, 28 November. According to local media, police push people off the road onto the opposite pavement, near the Parliament offices. After the gathering, protesters march through Tirana. The Constitutional Court suspends, until its final ruling, only the provision that imposes fines for blocking roads during gatherings. A group of students and other protesters announces a political initiative, \"Të Bashkuar për Shqipërinë\" (United for Albania), and says it has begun collecting signatures. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 181, date: "2026-11-27", saturday: false, peak: null, mean: null, median: null, source: yt("i5TBx19wnvM"),
    note: { sq: "E premtja: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës; sipas mediave vendase, policia i shtyn njerëzit nga bulevardi në trotuarin përballë. Më pas ata marshojnë nëpër Tiranë. Për të shtunën, Ditën e Pavarësisë, organizatorë të “Revolucionit të Flamingove” thërrasin qytetarët në Sheshin Skënderbej në orën 10:00, me vijim më 29 nëntor, ndërsa grupe që thonë se përfaqësojnë studentët njoftojnë orën 12:00. Këshilli i Ministrave miraton një akt normativ që lejon shtetin të dëmshpërblejë dëmet në pronë nga dhuna gjatë tubimeve dhe t'ua kërkojë shumat përgjegjësve. Të njëjtën ditë, lëvizja “Shqipëria Bëhet” depoziton në Komisionin Qendror të Zgjedhjeve 107 mijë firma për dy referendume që kërkojnë shfuqizimin e ligjeve për investimet strategjike dhe për Paketën e Maleve. Pa shifër: u gjet vetëm një klip prej 18 sekondash, i pamjaftueshëm për një matje të krahasueshme.", en: "Friday: protesters gather outside the PM's office, demanding Rama's resignation; according to local media, police push people off the boulevard onto the opposite pavement. They then march through Tirana. For Saturday, Independence Day, organisers of the “Flamingo Revolution” call people to Skanderbeg Square at 10:00, with the protest continuing on 29 November, while groups that say they represent students announce 12:00. The Council of Ministers adopts a normative act that lets the state compensate property damage caused by violence during gatherings and recover the payments from those liable. The same day, the “Shqipëria Bëhet” movement files 107,000 signatures with the Central Election Commission for two referendums seeking to repeal the laws on strategic investments and on the Mountains Package. No figure: only an 18-second clip was found, not enough for a comparable measurement." } },
  { day: 182, date: "2026-11-28", saturday: true, peak: 13.53, mean: 3.3, median: 3.24, source: yt("2pdNRNCq12c"),
    moreSources: [{ label: "Fax News", url: yt("SfNWLHMH7DU") }, { label: "Top Channel", url: yt("1lHzchwD_2Y") }, { label: "Syri TV", url: yt("FgUp66RSIFI") }, { label: "Euronews", url: yt("0y23U05kaZI") }],
    note: { sq: "E shtuna, 114-vjetori i Pavarësisë: ndërsa qeveria ngre flamurin në Vlorë, protestues nga Shqipëria dhe diaspora mblidhen në Sheshin Skënderbej për atë që e quajnë \"Nëntori i tretë\"; u bashkohet edhe një autokolonë e diasporës. Sipas vlerësimit të Pulsit, është një nga ditët më të mëdha që nga vera. Protestuesit marshojnë drejt Kryeministrisë duke kërkuar dorëheqjen e Ramës. Atje nisin përplasjet: policia i shtyn mbrapsht deri te Ministria e Financave me top uji e gaz lotsjellës. Ata kthehen në Sheshin Skënderbej dhe hyjnë në Ministrinë e Mjedisit. Mbi shesh, policia hedh për herë të parë gaz lotsjellës nga dronë. Sipas një mediumi vendas, në pjesët e një droni që bie në duart e protestuesve lexohet emri i një kompanie izraelite që ka pajisur forcat izraelite me sisteme të tilla; nuk dihet si ka mbërritur pajisja te policia. Po ky medium, duke cituar Politico Europe, shkruan se Shqipëria është vendi i tretë, pas Izraelit dhe Indisë, ku policia përdor dronë për të hedhur gaz lotsjellës mbi protestuesit. Organizatat e gazetarëve kërkojnë hetim të pavarur për të paktën gjashtë punonjës të medias të goditur nga plumba gome, një kapsollë gazi ose top uji. Ministria e Shëndetësisë raporton 61 raste në spitale dhe policia 13 të arrestuar.", en: "Saturday, the 114th anniversary of independence: while the government raises the flag in Vlorë, protesters from Albania and the diaspora gather in Skanderbeg Square for what they call \"the third November\", after independence in 1912 and liberation in 1944; a diaspora convoy joins them. By Pulsi's estimate, it is one of the biggest days since the summer. The protesters march toward the PM's office, demanding Rama's resignation. There the clashes begin: police push them back to the Ministry of Finance with water cannon and tear gas. The protesters return to Skanderbeg Square and enter the Ministry of Environment. Over the square, police drop tear gas from drones for the first time. According to a local outlet, parts of a drone that falls into protesters' hands bear the name of an Israeli company that has equipped Israeli forces with such systems; how the device reached the police is not known. The same outlet, citing Politico Europe, writes that Albania is the third country, after Israel and India, whose police have used drones to drop tear gas on protesters. Journalists' organisations call for an independent investigation into at least six media workers hit by rubber bullets, a tear-gas canister or water cannon. The Health Ministry reports 61 hospital cases; police report 13 arrests." },
    noteLink: { href: "https://lapsi.al/dronet-me-gaz-lotsjelles-si-i-kopjoi-policia-shqiptare-metodat-e-policise-izraelite-ne-gaza-i1099248", word: { sq: "një mediumi vendas", en: "a local outlet" } } },
  { day: 183, date: "2026-11-29", saturday: false, peak: 7.95, mean: 3.79, median: 2.97, source: yt("SAlEh5UnroI"),
    note: { sq: "E diela, Dita e Çlirimit: protestuesit mblidhen sërish në Sheshin Skënderbej dhe marshojnë drejt Kryeministrisë me thirrjet \"Dorëheqje\" dhe \"Poshtë diktatura\". Sipas vlerësimit të Pulsit, kjo fundjavë sjell dy ditët më të mëdha që nga protesta e 31 tetorit. Përplasjet rinisin në Bulevardin Dëshmorët e Kombit dhe në shesh; policia përdor top uji dhe gaz lotsjellës. Një efektiv policie kthehet dhe qëllon pas shpine me plumb gome deputetin e opozitës Kliti Hoti, ndërsa të dy lëvizin në drejtime të kundërta. Një televizion vendas thotë se policia hedh ujë me presion drejt kamerës së tij gjatë transmetimit të drejtpërdrejtë. Deri në orën 15:00, Ministria e Shëndetësisë raporton 12 raste në spitale. Të hënën, policia njofton nëntë të arrestuar.", en: "Sunday, Liberation Day: protesters gather again in Skanderbeg Square and march toward the PM's office, chanting \"Resign\" and \"Down with the dictatorship\". By Pulsi's estimate, this weekend brings the two biggest days since the 31 October protest. Clashes resume on Bulevardi Dëshmorët e Kombit and in the square; police use water cannon and tear gas. A police officer turns and shoots opposition MP Kliti Hoti in the back with a rubber bullet as the two move in opposite directions. A local TV channel says police spray pressurised water at its camera during a live broadcast. By 15:00, the Health Ministry reports 12 hospital cases. On Monday, police report nine arrests." } },
  { day: 184, date: "2026-11-30", saturday: false, peak: null, mean: null, median: null, source: yt("ZSSKT5uGvdU"),
    note: { sq: "E hëna: pas përplasjeve të fundjavës, protestuesit mblidhen sërish në Sheshin Skënderbej dhe marshojnë drejt Drejtorisë së Përgjithshme të Policisë së Shtetit, duke kërkuar lirimin e të arrestuarve dhe dorëheqjen e Ramës. Para drejtorisë ata bllokojnë rrugën dhe thërrasin \"Lironi protestuesit!\"; sipas mediave vendase, policia përdor spraj me piper e gaz lotsjellës dhe shoqëron disa persona. Më pas protestuesit marshojnë pranë Kuvendit dhe Ministrisë së Arsimit. Të martën, policia njofton 10 të arrestuar dhe katër të proceduar në gjendje të lirë. Pa shifër: u gjetën vetëm rreth katër minuta pamjesh të përzgjedhura, të pamjaftueshme për një matje të krahasueshme.", en: "Monday: after the weekend's clashes, protesters gather again in Skanderbeg Square and march toward the State Police headquarters, demanding the release of those arrested and Rama's resignation. Outside the headquarters they block the road and chant \"Release the protesters!\"; according to local media, police use pepper spray and tear gas and take several people away. The protesters then march past Parliament and the Ministry of Education. On Tuesday, police report 10 arrests and proceedings against four others not held in custody. No figure: only about four minutes of selected footage was found, not enough for a comparable measurement." } },
  { day: 185, date: "2026-12-01", saturday: false, peak: null, mean: null, median: null, source: yt("MEFeog_tv0A"),
    note: { sq: "E marta: protestuesit mblidhen para Gjykatës së Tiranës, ku shqyrtohen masat e sigurisë për të arrestuarit e protestës së 28 nëntorit. Ata kërkojnë lirimin e tyre dhe hetimin e dhunës së policisë. Sipas mediave vendase, gjykata lë në arrest shtëpie një aktiviste (prokuroria kërkonte arrest me burg) dhe vendos detyrim paraqitjeje për 12 të arrestuar të tjerë. Komiteti Shqiptar i Helsinkit kërkon hetimin e zinxhirit komandues të policisë për përplasjet e 28 dhe 29 nëntorit. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Tuesday: protesters gather outside the Tirana court, where pretrial measures for those arrested at the 28 November protest are under review. They call for the detainees' release and for an investigation into police violence. According to local media, the court places one activist under house arrest (prosecutors had sought detention) and requires 12 other detainees to report to the authorities. The Albanian Helsinki Committee calls for an investigation into the police chain of command over the 28 and 29 November clashes. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 186, date: "2026-12-02", saturday: false, peak: null, mean: null, median: null, source: yt("BQSakx2ZQ2c"),
    note: { sq: "E mërkura: protestuesit mblidhen në bulevard para Kryeministrisë, kërkojnë dorëheqjen e Ramës dhe lirimin e një 18-vjeçari, në paraburgim për protestën e 28 nëntorit. Sipas mediave vendase, policia i largon nga rruga drejt trotuareve, duke iu referuar aktit normativ të qeverisë. Më pas ata marshojnë te Komisariati Nr. 3, ku sipas raportimeve mbahet 18-vjeçari. Të njëjtën ditë, 35 deputetë të opozitës depozitojnë kërkesën për një komision hetimor parlamentar për përdorimin e forcës nga policia në protesta, veçanërisht më 24 tetor, 17 nëntor, 28 dhe 29 nëntor.", en: "Wednesday: protesters gather on the boulevard outside the PM's office, calling for Rama's resignation and the release of an 18-year-old held in pretrial detention over the 28 November protest. According to local media, police move them off the road onto the pavements, citing the government's normative act. They then march to Police Station No. 3, where the 18-year-old is reportedly held. The same day, 35 opposition MPs file a request for a parliamentary inquiry into police use of force at protests, notably on 24 October, 17 November and 28 and 29 November." } },
  { day: 187, date: "2026-12-03", saturday: false, peak: null, mean: null, median: null, source: yt("gXExiMd4bcs"),
    note: { sq: "E enjtja: protestuesit mblidhen para Kryeministrisë dhe marshojnë nëpër Tiranë duke kërkuar dorëheqjen e Ramës. Te Drejtoria e Policisë së Tiranës hedhin bojë të kuqe në hyrje. Pastaj mblidhen te Blloku i Sigurisë (ambientet e paraburgimit të policisë) dhe kërkojnë lirimin e protestuesve të arrestuar dhe të një gazetari të News24. Sipas policisë, të mërkurën gazetari goditi një analist gjatë pushimit për reklama në një emision televiziv; Unioni i Gazetarëve Shqiptarë kritikon si përplasjen ashtu edhe arrestimin. Për 10 të arrestuarit e 30 nëntorit, gjykata vendos një arrest shtëpie, shtatë detyrime paraqitjeje dhe liron dy me kufizime. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday: protesters gather outside the PM's office and march through Tirana, calling for Rama's resignation. At the Tirana Police Directorate they throw red paint at the entrance. They then rally outside Blloku i Sigurisë, the police detention facility, demanding the release of detained protesters and of a News24 journalist. According to police, the journalist hit an analyst during an ad break of a TV programme on Wednesday; the Albanian Journalists' Union criticises both the altercation and the arrest. For the 10 people arrested on 30 November, the court orders one house arrest and seven reporting requirements and releases two with restrictions. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 188, date: "2026-12-04", saturday: false, peak: null, mean: null, median: null, source: yt("OKo47VAcYFc"),
    note: { sq: "E premtja: protestuesit vendosin para Kryeministrisë një bredh fundviti të zbukuruar me maska, kapsula gazi lotsjellës dhe plumba gome, që u referohen përplasjeve të mëparshme. Sipas mediave vendase, policia i largon nga rruga drejt trotuareve; më pas ata marshojnë nëpër Tiranë me flamuj kombëtarë. Më herët, gjykata e shpall të paligjshëm arrestimin e gazetarit të News24 dhe e liron. Ekspertë të pavarur të Kombeve të Bashkuara kërkojnë hetimin e dhunës së pretenduar të policisë në protestat e tetorit. Lëvizja Studentore Kombëtare thërret tubim më 8 dhjetor në orën 12:00 në Qytetin Studenti. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Friday: protesters set up a Christmas tree outside the PM's office, decorated with masks, tear-gas canisters and rubber bullets that refer to earlier clashes. According to local media, police move them off the road onto the pavements; they then march through Tirana with national flags. Earlier, the court rules the News24 journalist's arrest unlawful and orders the journalist's release. Independent United Nations experts call for an investigation into alleged police violence at the October protests. The National Student Movement calls a rally for 8 December at 12:00 in the Student City. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 189, date: "2026-12-05", saturday: true, peak: null, mean: null, median: null, source: yt("jbof9mJLbIc"),
    note: { sq: "E shtuna: protestuesit mblidhen para Kryeministrisë; sipas mediave vendase, policia i largon nga rruga drejt trotuareve, duke iu referuar aktit normativ të qeverisë. Me thirrjen \"Arrestoni Ramën!\" ata marshojnë te Blloku i Sigurisë dhe kërkojnë lirimin e 18-vjeçarit në paraburgim për protestën e 28 nëntorit, i cili sipas mediave vendase mbush 19 vjeç atë ditë. Protesta mbyllet në Sheshin Skënderbej. Pa shifër: pamjet e gjetura janë vetëm nga afër dhe nuk mjaftojnë për një matje të krahasueshme.", en: "Saturday: protesters gather outside the PM's office; according to local media, police move them off the road onto the pavements, citing the government's normative act. Chanting \"Arrest Rama!\", they march to Blloku i Sigurisë, the police detention facility, demanding the release of the 18-year-old held in pretrial detention over the 28 November protest, who according to local media turns 19 that day. The protest ends in Skanderbeg Square. No figure: the footage found shows only close views, not enough for a comparable measurement." } },
  { day: 190, date: "2026-12-06", saturday: false, peak: null, mean: null, median: null, source: yt("iWr-p0DWNdA"),
    note: { sq: "E diela: protestuesit mblidhen para Kryeministrisë dhe marshojnë nëpër Tiranë duke kërkuar dorëheqjen e Ramës. Ata kalojnë nga Sheshi Skënderbej gjatë ndezjes së dritave të pemës së Krishtlindjeve, me banderolën \"Nuk harrojmë\", pa incidente. Pastaj shkojnë te Spitali i Traumës në mbështetje të një protestuesi të plagosur në kokë më 28 nëntor; sipas mediave vendase, policia u bllokon hyrjen. Më herët, përfaqësuesit e protestës prezantojnë një projekt ndryshimesh kushtetuese dhe zgjedhore, mes tyre kufizimin e mandatit të kryeministrit në dy. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Sunday: protesters gather outside the PM's office and march through Tirana, calling for Rama's resignation. They pass through Skanderbeg Square during the lighting of the Christmas tree, carrying a \"We do not forget\" banner, without incidents. They then go to the Trauma Hospital in support of a protester who suffered a head injury on 28 November; according to local media, police block the entrance. Earlier, the protest's representatives present draft constitutional and electoral changes, among them a two-term limit for prime ministers. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 191, date: "2026-12-07", saturday: false, peak: null, mean: null, median: null, source: yt("38GxzBisf8k"),
    note: { sq: "E hëna: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës dhe një qeveri tranzitore. Sipas mediave vendase, ata kalojnë në marshim nëpër Tiranë edhe për shkak të kufizimeve që akti normativ i qeverisë vendos për tubimet para godinës; protestuesit e quajnë aktin antikushtetues. Nuk raportohen incidente. Protestuesit u bëjnë thirrje qytetarëve të marrin pjesë të nesërmen, më 8 dhjetor, në protestën e Ditës Kombëtare të Rinisë. Sipas familjes, protestuesi i plagosur në kokë më 28 nëntor ka ardhur në vete pas operacionit, por mbetet në terapi intensive. Në Strasburg nis mbledhja e Komitetit të Përhershëm të Konventës së Bernës; në raportin e dorëzuar për të, qeveria pranon se punimet përgatitore në Zvërnec kanë dëmtuar vegjetacionin dhe elemente të habitateve natyrore, por thotë se shkalla e dëmit kërkon vlerësim të mëtejshëm. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Monday: protesters gather outside the PM's office, calling for Rama's resignation and a transitional government. According to local media, they move on to a march through Tirana partly because of the limits the government's normative act sets on gatherings outside the building; protesters call the act unconstitutional. No incidents are reported. Protesters call on people to join the National Youth Day protest the next day, 8 December. According to the family, the protester injured in the head on 28 November has regained consciousness after surgery but remains in intensive care. In Strasbourg, the Bern Convention's Standing Committee opens its meeting; in its report for it, the government admits that the preparatory works in Zvërnec have damaged vegetation and elements of natural habitats, but says the extent of the damage needs further assessment. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 192, date: "2026-12-08", saturday: false, peak: 12.04, mean: 4.72, median: 4.11, source: yt("m0WFzoobQYc"),
    moreSources: [{ label: "News24, 18:30", url: yt("y7CvFs6i3Ec") }, { label: "News24, 19:56", url: yt("EWdw5OOHRMM") }, { label: "Syri TV", url: yt("OLENSjMGuE8") }],
    note: { sq: "E marta, Dita Kombëtare e Rinisë: studentë dhe qytetarë marshojnë nga Qyteti Studenti përmes Sheshit Skënderbej deri te Kryeministria, duke kërkuar dorëheqjen e Ramës. Sipas vlerësimit të Pulsit, është dita më e madhe që nga 28 nëntori. Pasdite nisin përplasjet, që përhapen në qendër të Tiranës: sipas mediave vendase, disa protestues me maska hedhin gurë dhe bomba molotov, ndërsa policia përdor top uji, gaz lotsjellës dhe spraj me piper. Deri në orën 18:00, Ministria e Shëndetësisë raporton gjashtë raste në Qendrën Spitalore Universitare \"Nënë Tereza\", mes tyre një polic me djegie në reanimacion. Të nesërmen, mediat vendase raportojnë rreth 30 të shoqëruar, tre prej tyre të arrestuar.", en: "Tuesday, National Youth Day: students and other citizens march from the Student City through Skanderbeg Square to the PM's office, calling for Rama's resignation. By Pulsi's estimate, it is the biggest day since 28 November. In the afternoon clashes break out and spread through central Tirana: according to local media, some masked protesters throw stones and petrol bombs, while police use water cannon, tear gas and pepper spray. By 18:00, the Health Ministry reports six cases at the Mother Teresa University Hospital Centre, among them a police officer in intensive care with burns. The next day, local media report about 30 people taken in by police, three of them arrested." } },
  { day: 193, date: "2026-12-09", saturday: false, peak: null, mean: null, median: null, source: "https://www.balkanweb.com/dita-e-193-qytetaret-serish-ne-proteste-para-kryeministrise-kerkojne-doreheqjen-e-qeverise/",
    note: { sq: "E mërkura: protestuesit rikthehen para Kryeministrisë duke kërkuar dorëheqjen e Ramës; sipas mediave vendase, tubimi është më i qetë se të martën. Më pas ata marshojnë te Komisariati Nr. 1 dhe kërkojnë lirimin e të shoqëruarve pas protestës së 8 dhjetorit. Për atë protestë, policia njofton tre të arrestuar dhe 24 të proceduar penalisht. Avokati i Popullit raporton dhoma të mbipopulluara pa ngrohje për të mbajturit dhe thotë se topi i ujit i policisë dëmtoi një pikë të ndihmës së parë. Pa shifër: u gjet vetëm një klip prej 11 sekondash, i pamjaftueshëm për një matje të krahasueshme.", en: "Wednesday: protesters return to the PM's office, calling for Rama's resignation; according to local media, the gathering is calmer than on Tuesday. They then march to Police Station No. 1, demanding the release of the people taken in after the 8 December protest. For that protest, police report three arrests and 24 people facing criminal proceedings. The Ombudsman reports overcrowded, unheated rooms for those held and says police water cannon damaged a first-aid post. No figure: only an 11-second clip was found, not enough for a comparable measurement." } },
  { day: 194, date: "2026-12-10", saturday: false, peak: null, mean: null, median: null, source: yt("fW72-kCysac"),
    note: { sq: "E enjtja: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës, pastaj marshojnë nëpër Tiranë, në një mbrëmje më të qetë se protesta kombëtare e 8 dhjetorit. Më herët, pranë Parkut Rinia, një aktiviste hedh miell mbi deputetin socialist Damian Gjiknuri. Amnesty International publikon një raport për protestat e tetorit dhe nëntorit: sipas tij, provat tregojnë një model përdorimi të panevojshëm, të tepruar dhe në disa raste të rrezikshëm e ndëshkues të forcës nga policia; organizata kërkon hetime të pavarura. Në Kuvend, opozita pyet Ministrin e Brendshëm, Ervin Demo, për sjelljen e policisë; Demo mbron rolin e policisë, thotë se protesta paqësore është e drejtë kushtetuese dhe premton ta shqyrtojë raportin. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday: protesters gather outside the PM's office, calling for Rama's resignation, then march through Tirana, on an evening calmer than the national protest of 8 December. Earlier, near Rinia Park, an activist throws flour at Socialist MP Damian Gjiknuri. Amnesty International publishes a report on the October and November protests: according to it, the evidence points to a pattern of unnecessary, excessive and in some cases dangerous and punitive use of force by the police; the organisation calls for independent investigations. In Parliament, the opposition questions Interior Minister Ervin Demo over police conduct; Demo defends the police, says peaceful protest is a constitutional right and promises to review the report. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 195, date: "2026-12-11", saturday: false, peak: null, mean: null, median: null, source: yt("DHmSL-iPFuQ"),
    note: { sq: "E premtja: protestuesit mblidhen në shi para Kryeministrisë duke kërkuar dorëheqjen e Ramës; sipas mediave vendase, tubimi nis i qetë. Më vonë policia përpiqet t'i largojë nga para godinës; protestuesit kundërshtojnë dhe nisen drejt Sheshit Skënderbej. Komiteti Shqiptar i Helsinkit raporton se, sipas regjistrave të policisë, disa të shoqëruar pas protestës së 8 dhjetorit u mbajtën përtej afatit ligjor; ai ngre shqetësime për garancitë për të miturit dhe kërkon hetim për pretendimet për përdorim force. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Friday: protesters gather in the rain outside the PM's office, calling for Rama's resignation; according to local media, the gathering starts calmly. Later police try to move them away from the front of the building; protesters object and set off for Skanderbeg Square. The Albanian Helsinki Committee reports that, according to police records, some people taken in after the 8 December protest were held beyond the legal time limit; it raises concerns about safeguards for minors and calls for an investigation into allegations of force. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 196, date: "2026-12-12", saturday: true, peak: null, mean: null, median: null, source: yt("SOZIprqMUTc"),
    note: { sq: "E shtuna: protestuesit rikthehen para Kryeministrisë duke kërkuar dorëheqjen e Ramës dhe të gjithë qeverisë. Sipas mediave vendase, policia i largon nga rruga; më pas ata marshojnë përmes Unazës së Vogël deri në Sheshin Skënderbej, ku ftojnë njerëzit te kabinat festive t'u bashkohen. Njoftohet edhe një protestë kombëtare për të shtunën, 19 dhjetor. Gjykata e Tiranës shpall të paligjshëm arrestimin e dy vizitorëve moldavë dhe të një të mituri pas protestës së 8 dhjetorit. Pa shifër: transmetimi i gjetur ka vetëm 41 sekonda nga tubimi, të pamjaftueshme për një matje të krahasueshme.", en: "Saturday: protesters return to the PM's office, calling for the resignation of Rama and the whole government. According to local media, police move them off the road; they then march along the Small Ring Road to Skanderbeg Square, where they invite people at the holiday stalls to join them. A national protest is also announced for Saturday, 19 December. The Tirana court rules unlawful the arrests of two Moldovan visitors and a minor after the 8 December protest. No figure: the stream found holds only 41 seconds of the gathering, not enough for a comparable measurement." } },
  { day: 197, date: "2026-12-13", saturday: false, peak: null, mean: null, median: null, source: yt("h6ZXo5p9Dz8"),
    note: { sq: "E diela: protestuesit rikthehen para Kryeministrisë, disa të veshur si Babagjyshë, me këngë satirike për dorëheqjen e qeverisë deri në Vitin e Ri; pastaj marshojnë nëpër Tiranë. Kuvendi pritet të votojë të hënën për komisionin hetimor për protestat: Partia Socialiste kërkon që ai të shqyrtojë edhe pretendimet për ndërhyrje të huaj dhe dezinformim, ndërsa Partia Demokratike, në opozitë, kundërshton zgjerimin përtej dhunës së policisë. Pa shifër: transmetimi live i ditës u hoq nga YouTube dhe nuk u gjet asnjë transmetim tjetër i plotë.", en: "Sunday: protesters return to the PM's office, some dressed as Santa Claus, with satirical songs about the government resigning by the New Year; they then march through Tirana. Parliament is due to vote on Monday on the inquiry committee into the protests: the Socialist Party wants it to examine allegations of foreign interference and disinformation as well, while the opposition Democratic Party rejects widening it beyond police violence. No figure: the day's livestream was taken down from YouTube and no other full stream was found." } },
  { day: 198, date: "2026-12-14", saturday: false, peak: null, mean: null, median: null, source: yt("itCWeBzzAwE"),
    note: { sq: "E hëna: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës. Policia i largon nga bulevardi drejt trotuareve; më pas ata marshojnë te Kuvendi, ku i ndal një gardh metalik. Policia i pengon edhe të afrohen te Komisariati Nr. 3, ku kërkojnë lirimin e të shoqëruarve. Gjykata e Tiranës lë në arrest shtëpie pesë policë për dhunë të dyshuar në protestat e mëparshme. Në mungesë të opozitës, Kuvendi miraton me 74 vota komisionin hetimor për dhunën në protesta, të zgjeruar edhe me ndërhyrjet e huaja. Para votimit, organizata për lirinë e shtypit i kërkojnë Bashkimit Evropian të kundërshtojë propozimin për hetimin e mediave dhe shoqërisë civile. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Monday: protesters gather outside the PM's office, calling for Rama's resignation. Police move them off the boulevard onto the pavements; they then march to Parliament, where a metal barrier stops them. Police also keep them from reaching Police Station No. 3, where they demand the release of people taken in. A Tirana court places five police officers under house arrest over alleged violence at earlier protests. With the opposition absent, Parliament approves with 74 votes the inquiry committee into violence at the protests, widened to cover foreign interference. Before the vote, press-freedom organisations ask the European Union to oppose the proposal to investigate media and civil society. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 199, date: "2026-12-15", saturday: false, peak: null, mean: null, median: null, source: yt("Ti2nuZ2WA0M"),
    note: { sq: "E marta: protestuesit mblidhen para Kryeministrisë duke kërkuar dorëheqjen e Ramës dhe marshojnë deri në Sheshin Skënderbej, pa incidente sipas mediave vendase. Në Kamëz, gjatë një asambleje të Partisë Socialiste, eskorta e Ramës pritet me thirrje \"Rama burg\". Në Bruksel, Rama mohon se komisioni hetimor për protestat synon mediat: sipas tij, hetimi ka të bëjë me ndërhyrjet e huaja. Komisionerja evropiane Marta Kos thotë se liria e medias është shumë e rëndësishme dhe se Bashkimi Evropian do ta ndjekë çështjen. Partia Demokratike njofton se nuk do të marrë pjesë në komision. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Tuesday: protesters gather outside the PM's office, calling for Rama's resignation, and march to Skanderbeg Square, without incident according to local media. In Kamëz, during a Socialist Party assembly, Rama's motorcade is met with chants of \"Rama to jail\". In Brussels, Rama denies that the inquiry committee into the protests targets the media: he says it concerns foreign interference. European enlargement commissioner Marta Kos says media freedom is very important and that the European Union will follow the matter. The Democratic Party announces it will not take part in the committee. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 200, date: "2026-12-16", saturday: false, peak: null, mean: null, median: null, source: yt("MNHLjRcDrnA"),
    note: { sq: "E mërkura: në ditën e 200-të, protestuesit, disa të veshur si Babagjyshë, mblidhen në Sheshin Skënderbej dhe lexojnë pesë kërkesa: dorëheqjen e Ramës dhe të qeverisë, një qeveri teknike e jopartiake për 12 muaj, reformë zgjedhore, kufizimin e kryeministrit në dy mandate dhe shfuqizimin e ligjeve që, sipas tyre, dëmtojnë natyrën dhe pasurinë publike. Ata marshojnë te Kryeministria dhe te Drejtoria e Policisë së Tiranës, ku protestojnë kundër dhunës së policisë. Sipas mediave vendase, policia përpiqet të bllokojë marshimin, por protesta mbyllet në qetësi. Të shtunën, më 19 dhjetor, pritet një protestë kombëtare. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Wednesday: on day 200, protesters, some dressed as Santa Claus, gather in Skanderbeg Square and read out five demands: the resignation of Rama and the government, a technical, non-partisan government for 12 months, electoral reform, a two-term limit for prime ministers, and the repeal of laws they say harm nature and public assets. They march to the PM's office and the Tirana Police Directorate, where they protest against police violence. According to local media, police try to block the march, but the protest ends calmly. A national protest is expected on Saturday, 19 December. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 201, date: "2026-12-17", saturday: false, peak: null, mean: null, median: null, source: yt("BEQSYzNYUkQ"),
    note: { sq: "E enjtja: protestuesit mblidhen para Kryeministrisë dhe marshojnë deri në Sheshin Skënderbej, duke kërkuar dorëheqjen e qeverisë dhe një qeveri teknike; sipas mediave vendase, pa incidente. Në Uashington, kongresmenët amerikanë Joe Wilson dhe Jim Costa paraqesin një projektligj: Departamenti i Shtetit do t'u mohonte vizat zyrtarëve shqiptarë (aktualë ose të dikurshëm) dhe bashkëpunëtorëve të tyre që i gjen të përfshirë në shtypjen e protestave të ligjshme, në krimin e organizuar ose në trafikun e drogës. Departamenti do të raportonte edhe çdo tre muaj për lidhjet e krimit të organizuar me qeverinë. Po atë ditë, Komisioneri i Këshillit të Evropës për të Drejtat e Njeriut, Michael O'Flaherty, pas vizitës së 14 dhe 15 dhjetorit, kërkon që forca e policisë ndaj protestave të jetë e domosdoshme dhe proporcionale, mbrojtje për gazetarët dhe garanci për të miturit në paraburgim. Rama, nga Durrësi, thotë se mandati i vjen nga votuesit dhe se aktorë të huaj, mes tyre Irani, kanë ndërhyrë. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Thursday: protesters gather outside the PM's office and march to Skanderbeg Square, demanding the government's resignation and a technical government; local media report no incidents. In Washington, US Representatives Joe Wilson and Jim Costa introduce a bill under which the State Department would deny US visas to current or former Albanian officials and their associates it finds involved in repressing lawful protests, organised crime or drug trafficking. The department would also report every three months on links between organised crime and the government. The same day the Council of Europe Commissioner for Human Rights, Michael O'Flaherty, after his visit on 14 and 15 December, says police force at protests must be necessary and proportionate, and calls for protection of journalists and safeguards for children in custody. In Durrës, Rama says his mandate comes from voters and that foreign actors, Iran among them, have intervened. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 202, date: "2026-12-18", saturday: false, peak: null, mean: null, median: null, source: yt("LmKNCvs_gHU"),
    note: { sq: "E premtja: protestuesit mblidhen sërish para Kryeministrisë dhe marshojnë nëpër Tiranë, duke kërkuar dorëheqjen e Ramës dhe një qeveri teknike. Mediat vendase njoftojnë protestën kombëtare të së shtunës, 19 dhjetor, të thirrur nga lëvizja qytetare dhe opozita: në orën 12:00 në Sheshin Skënderbej, me marshim drejt Kryeministrisë. Dy përfaqësues të Komitetit Ekonomik dhe Social Evropian, organ këshillimor i Bashkimit Evropian, i kërkojnë Kuvendit të ngushtojë objektin e komisionit hetimor për protestat dhe të mbrojë lirinë e medias. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "Friday: protesters gather again outside the PM's office and march through Tirana, demanding Rama's resignation and a technical government. Local media report the national protest for Saturday 19 December, called by the civic movement and the opposition: 12:00 in Skanderbeg Square, then a march to the PM's office. Two members of the European Economic and Social Committee, an advisory body of the European Union, urge parliament to narrow the protest inquiry and protect media freedom. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 203, date: "2026-12-19", saturday: true, peak: 6.51, mean: 3.28, median: 2.88, source: yt("SEKYVyN1gpY"),
    moreSources: [{ label: "Syri TV", url: yt("uHL5A1DokkA") }, { label: "Report TV, 17:00", url: yt("v5nAXGRB8sk") }],
    note: { sq: "E shtuna, protesta kombëtare: protestuesit mblidhen në Sheshin Skënderbej dhe marshojnë te Kryeministria e më pas nëpër Tiranë, duke kërkuar dorëheqjen e Ramës dhe një qeveri teknike. Pasdite, sipas mediave vendase, disa protestues hedhin molotov dhe fishekzjarre drejt selisë së Partisë Socialiste; policia përdor top uji dhe gaz lotsjellës, më vonë edhe spraj me piper në shesh. Raportohen disa të shoqëruar, pa një shifër zyrtare. Më herët, në Shkodër, Rama dënon dhunën në protesta dhe akuzon Iranin për ndërhyrje, por thotë se nuk u referohet të gjithë protestuesve. Sipas vlerësimit të Pulsit, dita është më e vogël se protestat kombëtare të 28 nëntorit dhe 8 dhjetorit.", en: "Saturday, national protest: protesters gather in Skanderbeg Square and march to the PM's office and then through Tirana, calling for Rama's resignation and a technical government. In the afternoon, according to local media, some protesters throw petrol bombs and fireworks towards the Socialist Party headquarters; police use water cannon and tear gas, and later pepper spray in the square. Some people are reported taken in by police, with no official count. Earlier, in Shkodër, Rama condemns violence at the protests and accuses Iran of interference, but says he does not mean all protesters. By Pulsi's estimate, the day is smaller than the national protests of 28 November and 8 December." } },
  { day: 204, date: "2026-12-20", saturday: false, peak: null, mean: null, median: null, source: yt("mLcr4wmfuC4"),
    note: { sq: "Të dielën policia njofton se ka arrestuar dy persona në lidhje me protestën kombëtare të së shtunës. Në mbrëmje protestuesit mblidhen para Kryeministrisë dhe kërkojnë dorëheqjen e Ramës. Sipas mediave vendase, më pas ata marshojnë drejt Bllokut të Sigurisë, një godinë e policisë në rrugën \"Mine Peza\", për të kërkuar lirimin e dy të arrestuarve. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "On Sunday, police report two arrests in connection with Saturday's national protest. That evening, protesters gather outside the Prime Minister's office to call for Rama's resignation. According to local media, they then march to a police building on Mine Peza Street to demand the release of both detainees. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 205, date: "2026-12-21", saturday: false, peak: null, mean: null, median: null, source: yt("Ho3-c6A0IOc"),
    note: { sq: "Në Tiranë bie shi prej orësh, por protestuesit mblidhen para Kryeministrisë dhe kërkojnë dorëheqjen e Ramës. Nën çadra, ata marshojnë për të dytën mbrëmje radhazi drejt godinës së policisë në rrugën \"Mine Peza\" në mbështetje të dy të arrestuarve në protestën kombëtare të së shtunës. Një nga protestuesit thotë se policët e rrahën në Komisariatin numër 1 pas një proteste në nëntor. Sipas tij, prokuroria ka vendosur të mos nisë procedim penal me arsyetimin se ai u lëndua jashtë komisariatit. I riu kërkon të bëhen publike pamjet e kamerave të komisariatit. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "It has been raining in Tirana for hours when protesters gather outside the Prime Minister's office to call for Rama's resignation. Sheltering under umbrellas, they march to the police building on Mine Peza Street for the second evening in a row to support the two people arrested at Saturday's national protest. A young protester says police officers beat him at Police Station Number 1 after a protest in November. He says prosecutors have decided against opening criminal proceedings because they believe he was injured outside the station. He calls for the release of the station's security camera footage. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 206, date: "2026-12-22", saturday: false, peak: null, mean: null, median: null, source: yt("SgJ7dURYiP0"),
    note: { sq: "Pas mesnate, Kuvendi shtyn për më 18 janar vendimin për përbërjen ose shpërndarjen e komisionit hetimor për protestat. Ambasadorja e Bashkimit Evropian, Sofia Moreira de Sousa, mirëpret ngritjen e komisionit dhe dënon dhunën. Ajo kërkon që policia të veprojë brenda ligjit e në mënyrë proporcionale dhe që institucione të besueshme të hetojnë pretendimet për përdorim të tepruar të forcës. Në një letër të 21 dhjetorit, tre kongresmenë amerikanë i kërkojnë sekretarit të Shtetit Marco Rubio të shqyrtojë mundësinë e një qeverie të përkohshme neutrale për zgjedhje të lira në Shqipëri. Protestuesit marshojnë nga Kryeministria deri në Sheshin Skënderbej duke kërkuar dorëheqjen e Ramës. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "After midnight, Parliament postpones until 18 January a decision on whether to appoint members to the committee investigating the protests or disband it. European Union ambassador Sofia Moreira de Sousa welcomes the decision to set up the committee and condemns violence. She calls for a lawful, proportionate police response and for credible institutions to investigate allegations of excessive force. In a letter dated 21 December, three members of the United States Congress ask Secretary of State Marco Rubio to consider a neutral interim government to ensure free elections in Albania. Protesters march from the Prime Minister's office to Skanderbeg Square, calling for Rama's resignation. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 207, date: "2026-12-23", saturday: false, peak: null, mean: null, median: null, source: yt("3qXdS43P65k"),
    note: { sq: "Një grup protestuesish kallëzon në Prokurorinë e Posaçme Ramën, ministrin e Brendshëm dhe drejtorin e Policisë së Shtetit. Grupi dorëzon raportin e Amnesty International në mbështetje të akuzave për dhunë policore në protestat e tetorit dhe nëntorit. Në mbrëmje protestuesit marshojnë përgjatë bulevardit \"Bajram Curri\" dhe rrugës së Elbasanit duke kërkuar dorëheqjen e Ramës. Rama thotë se dhuna në protesta solli anulimin e rreth 70 për qind të rezervimeve turistike për periudhën nga shtatori deri në dhjetor, por Instituti i Statistikave raporton se në nëntor hynë në Shqipëri 6,8 për qind më pak të huaj se një vit më parë. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "A group of protesters files a criminal complaint with the Special Prosecution against Rama, the interior minister and the head of the State Police. The group submits an Amnesty International report to support its allegations of police violence at the October and November protests. That evening, protesters march along Bajram Curri Boulevard and Elbasani Street, calling for Rama's resignation. Rama says violence at the protests led to the cancellation of about 70 percent of tourist bookings for September through December, but the Institute of Statistics reports that 6.8 percent fewer foreign nationals entered Albania in November than a year earlier. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 208, date: "2026-12-24", saturday: false, peak: null, mean: null, median: null, source: yt("z6cF5xT6xVM"),
    note: { sq: "Në vigjilje të Krishtlindjes protestuesit bllokojnë bulevardin \"Dëshmorët e Kombit\" para Kryeministrisë në Tiranë. Protestuesit e kishin njoftuar policinë për tubimet nga 15 deri më 31 dhjetor. Sipas mediave vendase, prej disa ditësh policia i kishte lënë të protestonin në bulevard, por këtë mbrëmje i shtyn në trotuar për të rihapur rrugën. Po në atë orë Rama u thotë ambasadorëve se qeveria nuk e justifikoi përdorimin e forcës joproporcionale nga policia në protestat e mëparshme. Më herët në Vlorë policia shoqëron tetë veta në një protestë kundër vizitës së Ramës dhe më pas i liron; njëri prej tyre thotë se policët e goditën. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "On Christmas Eve, protesters block Dëshmorët e Kombit Boulevard outside the Prime Minister's office in Tirana. They had notified police of the protests planned for 15 to 31 December. According to local media, police had let them stay in the road for several days, but this evening officers push them onto the pavement to let traffic through. That same hour, Rama tells ambassadors that his government did not condone the use of disproportionate force by police at earlier protests. Earlier in Vlorë, police take in eight people at a protest against Rama's visit and later release them; one says officers hit him. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 209, date: "2026-12-25", saturday: false, peak: null, mean: null, median: null, source: yt("8eCsqGGrKHM"),
    note: { sq: "Ditën e Krishtlindjes protestuesit mblidhen para Kryeministrisë për të kërkuar dorëheqjen e Ramës dhe një qeveri tranzitore. Më pas marshojnë drejt Drejtorisë së Policisë së Tiranës. Kur efektivët ndërhyjnë për t'i ndalur, protestuesit përgjigjen me thirrje kundër policisë. Më herët policia njofton se në vigjilje të Krishtlindjes një grua qëlloi me vezë e miell një aktiviste për \"motive të dobëta\". Aktivistja thotë se e sulmuan ngaqë merr pjesë në protesta. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "On Christmas Day, protesters gather outside the Prime Minister's office to call for Rama's resignation and a transitional government. They then march towards Tirana police headquarters. When officers try to stop them, protesters respond with chants against the police. Earlier in the day, police say a woman threw eggs and flour at an activist on Christmas Eve for reasons they describe as trivial. The activist says she was targeted for taking part in the protests. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 210, date: "2026-12-26", saturday: true, peak: 2.94, mean: 2.41, median: 2.19, source: yt("cDgkCr8mm1s"),
    moreSources: [{ label: "Syri TV, 14:01", url: yt("BiQHoA8BT2k") }, { label: "Syri TV, 16:24", url: yt("NngzP3sjvqo") }],
    note: { sq: "Protesta kombëtare nis në mesditë në Sheshin Skënderbej, ku hidhet bojë e kuqe drejt policëve. Sipas mediave vendase, policia shoqëron në komisariat dy persona të maskuar nga sheshi dhe më vonë një të tretë nga zona e Piramidës. Pas disa orësh marshimi nëpër Tiranë, protestuesit këndojnë himnin kombëtar para Kuvendit dhe kthehen te Kryeministria. Ata njoftojnë një tjetër protestë kombëtare për më 31 dhjetor. Komiteti Shqiptar i Helsinkit kërkon hetim të pavarur pasi një burrë i arrestuar në protestën e 19 dhjetorit thotë se policët e rrahën në komisariat.", en: "The national protest begins at noon in Skanderbeg Square, where red paint is thrown at police officers. Local media report that police take two masked people from the square to a police station and later take in a third person near the Pyramid. After hours of marching through Tirana, protesters sing the national anthem outside Parliament and return to the Prime Minister's office. They announce another national protest for 31 December. The Albanian Helsinki Committee calls for an independent investigation after a man arrested at the 19 December protest says officers beat him at the police station." } },
  { day: 211, date: "2026-12-27", saturday: false, peak: null, mean: null, median: null, source: yt("KCILvkrjGnA"),
    note: { sq: "Pas gati një ore para Kryeministrisë, protestuesit marshojnë deri në Sheshin Skënderbej, ku mbahet një koncert fundviti. Kur disa protestues hyjnë mes publikut me thirrjet \"Dorëheqje!\", koncerti ndërpritet për pak dhe rifillon pasi ata largohen. Më herët në Dibër, Rama përsërit se dhuna në protesta i ka kushtuar vendit 300 milionë euro në tre muaj dhe 70% të rezervimeve turistike që nga fundi i shtatorit. Sipas Qendrës Shqiptare për Gazetari Cilësore, të dhënat publike nuk vërtetojnë asnjërën shifër. Për tetorin e nëntorin, Instituti i Statistikave raporton rreth 10% më pak hyrje të shtetasve të huaj se një vit më parë. Pa shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me ditët e tjera.", en: "After nearly an hour outside the Prime Minister's office, protesters march to Skanderbeg Square, where a year-end concert is under way. The concert pauses briefly when some marchers move into the audience chanting \"Resign!\" and resumes once they leave. Earlier in Dibër, Rama repeats that violence at the protests has cost Albania 300 million euros in three months and 70% of its tourist bookings since late September. The Albanian Center for Quality Journalism says public data do not substantiate either figure. For October and November combined, the statistics office reports about 10% fewer entries into Albania by foreign nationals than a year earlier. No figure: the day's footage isn't enough for a measurement comparable with other days." } },
  { day: 212, date: "2026-12-28", saturday: false, peak: 2.96, mean: 2.33, median: 2.29, source: yt("NKJmWS0NWq8"),
    moreSources: [{ label: "BG On The Scene, 18:23", url: yt("d4CkCdFIjg0") }],
    note: { sq: "Para Kryeministrisë, disa gra pikturojnë me spraj flakë rreth një tryeze të bardhë. Pranë tyre rri një fëmijë me pallto të kuqe. Është tryeza që Rama nxori në tetor për t'i ftuar studentët në bisedime. Ata e refuzuan ftesën dhe më 1 nëntor protestuesit shkruan mbi të \"Dorëheqje\". Sonte në njërën anë lexohet \"RnB, BnB\", shkurtimi i thirrjes që dëgjohet që nga fillimi i protestës: \"Rama n'burg, Berisha n'burg\". Njëra nga gratë ka me vete edhe një pankartë: \"Na nxorët në rrugë, rrugët u bënë tonat\".", en: "Outside the Prime Minister's office, several women are spray-painting flames around a white table. A small child in a red coat stands beside them. It is the table Rama set out in October to invite the students to talks. They turned the invitation down, and on 1 November protesters wrote \"Resign\" on it. Tonight one side reads \"RnB, BnB\", short for a chant heard since the start of the protest: \"Rama n'burg, Berisha n'burg\", jail Rama, jail Berisha. One of the women has brought a sign: \"You drove us into the streets, and the streets became ours\"." } },
  { day: 213, date: "2026-12-29", saturday: false, peak: 2.87, mean: 2.35, median: 2.23, source: yt("DC69Hs-5sQk"),
    moreSources: [{ label: "BG On The Scene", url: yt("rqHRJF1Dg0Q") }],
    note: { sq: "Dy pamje festash në Tiranë, në të njëjtën ditë. Pasdite, në lagjen \"Ali Demi\", disa aktivistë të veshur si Babagjyshër u ndajnë dhurata fëmijëve. Policia merr në komisariat disa prej tyre, bashkë me një gazetar që po filmonte. Gazetari thotë se e mbajtën katër orë dhe i morën telefonin. Shoqata e Gazetarëve të Shqipërisë e dënon ndalimin dhe kërkon hetim. Në mbrëmje, para Kryeministrisë, protestuesit ndezin dhjetëra qirinj mbi tryezën ku një natë më parë u pikturuan flakët. Tryeza që Rama nxori për bisedime shtrohet sonte për një \"gosti korrupsioni\", siç e quajnë mediat vendase.", en: "Two holiday scenes in Tirana, on the same day. In the afternoon, in the Ali Demi neighbourhood, activists dressed as Santa Claus hand out presents to children. Police take some of them to the station, along with a journalist who was filming. The journalist says they were held for four hours and had their phone taken. The Association of Journalists of Albania condemns the detention and calls for an investigation. In the evening, outside the Prime Minister's office, protesters light dozens of candles on the table that was painted with flames the night before. The table Rama set out for talks is now laid for a \"feast of corruption\", as local media put it." } },
  { day: 214, date: "2026-12-30", saturday: false, peak: 3.14, mean: 2.52, median: 2.53, source: yt("Bn_n0PGufss"),
    moreSources: [{ label: "BG On The Scene", url: yt("jUourCoJPGk") }],
    note: { sq: "\"Unë nuk pres që Rama ta japë dorëheqjen aq thjesht, por gjithashtu nuk pres që ne të dorëhiqemi nga kjo protestë\", tha një aktivist të martën. Sot, në konferencën e fundvitit, Rama përjashton çdo mundësi dorëheqjeje. Në mbrëmje protestuesit dalin sërish në bulevard, me gjithë të ftohtin, si çdo mbrëmje që nga fundi i majit. Një burrë me veshje popullore dhe me flamurin në dorë u prin drejt Sheshit Skënderbej. Aty është thirrur edhe protesta kombëtare e së nesërmes, në mesnatën e Vitit të Ri.", en: "\"I don't expect Rama to resign that easily, but I don't expect us to resign from this protest either,\" an activist said on Tuesday. Today, at his year-end press conference, Rama rules out any resignation. In the evening the protesters are back on the boulevard despite the cold, as they have been every evening since the end of May. A man in traditional dress, flag in hand, leads them to Skanderbeg Square. That is also where tomorrow's national protest has been called, at midnight on New Year's Eve." } },
  { day: 215, date: "2026-12-31", saturday: false, peak: 2.72, mean: 2.3, median: 2.28, source: yt("yLFuUy6Kb-c"),
    moreSources: [{ label: "BG On The Scene, 00:43", url: yt("Iqic4NBaRtM") }, { label: "BG On The Scene, 01:05", url: yt("FpQzNqQVHIY") }],
    note: { sq: "Një Vit i Ri i veçantë për shqiptarët, teksa mbyllen shtatë muaj proteste dhe rezistence ndaj regjimit Rama, një rezistencë e paprecedentë për popullin shqiptar në Shqipëri. Pak pas mesnate, një kordon policie i ndan protestuesit nga koncerti në Sheshin Skënderbej. Disa kanë lënë familjen në tryezën e festës, të tjerë kanë marrë edhe fëmijët me vete. Me flamuj kuqezi marshojnë drejt Kryeministrisë, ndërsa makinat i përshëndesin me bori. Atje, sipas mediave vendase, policia përdor top uji dhe gaz lotsjellës pasi hidhen fishekzjarre e gurë. Nëpër grupet e protestës, urimet e Vitit të Ri kthehen në falënderime: për njerëzit e mençur e dinjitozë që kanë njohur në këta muaj dhe për shpresën që u është kthyer për Shqipërinë. Kjo protestë ka bashkuar elitat e reja që po ngrihen në vend. Në krye të vitit të ri, thirrja mbetet e njëjta: \"Rama n'burg, Berisha n'burg\".", en: "A special New Year for Albanians, closing seven months of protest and resistance to the Rama regime, a resistance without precedent for the Albanian people in Albania. Just after midnight, a police cordon separates the protesters from the concert in Skanderbeg Square. Some have left their families at the holiday table, others have brought their children along. Carrying red and black flags, they march to the Prime Minister's office as passing cars honk in greeting. There, local media report, police use a water cannon and tear gas after fireworks and stones are thrown. Across the protest's groups, New Year wishes turn into thanks: for the bright and dignified people they have met in these months, and for the hope they have regained for Albania. This protest has brought together the country's new, rising elites. As the new year begins, the chant remains the same: \"Rama n'burg, Berisha n'burg\", jail Rama, jail Berisha." } },
];
export type ParticipationEvent = {
  day: number;
  /** primary events get a full flag; secondary events get a compact marker. */
  tier: "peak" | "primary" | "secondary";
  /** lucide-style icon key, resolved in the chart. */
  icon: "peak" | "plane" | "people" | "rain" | "spark" | "flag";
  label: { sq: string; en: string };
  /** small line under the label (e.g. the value or a date). */
  sub: { sq: string; en: string };
  /** keep this event when space is tight (mobile). */
  mobile: boolean;
  /**
   * label it on the full-range chart even when it doesn't clear the prominence bar,
   * e.g. a high inside an already-high stretch. It still needs a clear slot; when
   * another label would take that slot (a phone plot holds two at most), the pinned
   * moment wins it. Between two pinned moments the newer one wins: on a phone's
   * 60-night view only one of 24 October and 28 November fits, and 28 November shows.
   */
  pin?: boolean;
};

export const participationEvents: ParticipationEvent[] = [
  { day: 7, tier: "primary", icon: "spark", mobile: true,
    label: { sq: "Kulmi i javës së parë", en: "First-week climax" },
    sub: { sq: "6 qershor · e shtunë", en: "6 June · Saturday" } },
  { day: 9, tier: "secondary", icon: "spark", mobile: false,
    label: { sq: "Vala e dytë", en: "Second wave" },
    sub: { sq: "“O sot, o kurrë”", en: "“Now or never”" } },
  { day: 15, tier: "primary", icon: "plane", mobile: true,
    label: { sq: "Marshimi drejt Rinasit", en: "March toward Rinas" },
    sub: { sq: "ndalet para aeroportit", en: "stopped short of the airport" } },
  { day: 21, tier: "peak", icon: "peak", mobile: true,
    label: { sq: "Kulmi", en: "The peak" },
    sub: { sq: "Diaspora · 20 qershor", en: "Diaspora · 20 June" } },
  { day: 30, tier: "primary", icon: "flag", mobile: true,
    label: { sq: "1 muaj protestë", en: "One month" },
    sub: { sq: "29 qershor", en: "29 June" } },
  { day: 31, tier: "primary", icon: "spark", mobile: true,
    label: { sq: "Përplasja te Kuvendi", en: "Clash at Parliament" },
    sub: { sq: "Avokati i Popullit heton", en: "Ombudsman opens inquiry" } },
  { day: 33, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Kuvendi + Komisariati Nr. 3", en: "Parliament + Police Station 3" },
    sub: { sq: "arrestime, marshim natën", en: "arrests, night march" } },
  { day: 35, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Protesta mbarëkombëtare", en: "The nationwide protest" },
    sub: { sq: "4 korrik · diaspora", en: "4 July · diaspora" } },
  { day: 54, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Përleshje te Kuvendi", en: "Clash at Parliament" },
    sub: { sq: "gaz lotsjellës, arrestime", en: "tear gas, arrests" } },
  { day: 58, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Kuvendi + Komisariati Nr. 1", en: "Parliament + Police Station 1" },
    sub: { sq: "vezë e spërkatëse piperi", en: "eggs and pepper spray" } },
  { day: 60, tier: "primary", icon: "flag", mobile: true,
    label: { sq: "2 muaj protestë", en: "Two months" },
    sub: { sq: "29 korrik", en: "29 July" } },
  { day: 63, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Aksioni kombëtar i diasporës", en: "The diaspora's national action" },
    sub: { sq: "1 gusht", en: "1 August" } },
  { day: 78, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Marshimi i tretë i diasporës", en: "The third diaspora march" },
    sub: { sq: "14-16 gusht", en: "14-16 August" } },
  { day: 90, tier: "primary", icon: "flag", mobile: true,
    label: { sq: "3 muaj protestë", en: "Three months" },
    sub: { sq: "28 gusht", en: "28 August" } },
  { day: 94, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Kryeministria e bllokuar", en: "PM's office blocked" },
    sub: { sq: "dy orë · 1 shtator", en: "two hours · 1 September" } },
  { day: 100, tier: "primary", icon: "flag", mobile: true,
    label: { sq: "100 ditë protestë", en: "One hundred days" },
    sub: { sq: "7 shtator", en: "7 September" } },
  { day: 101, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Protesta te Kuvendi", en: "Protest at Parliament" },
    sub: { sq: "vezë, shoqërime", en: "eggs, people taken in" } },
  { day: 105, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Marshimi i katërt i diasporës", en: "The fourth diaspora march" },
    sub: { sq: "12 shtator", en: "12 September" } },
  { day: 120, tier: "primary", icon: "flag", mobile: true,
    label: { sq: "4 muaj protestë", en: "Four months" },
    sub: { sq: "27 shtator", en: "27 September" } },
  { day: 136, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Nisin protestat e studentëve", en: "Student protests begin" },
    sub: { sq: "gaz lotsjellës, 16 të arrestuar", en: "tear gas, 16 arrested" } },
  { day: 138, tier: "primary", icon: "people", mobile: false,
    label: { sq: "Gjimnazistët bashkohen", en: "High-school pupils join" },
    sub: { sq: "protesta edhe jashtë Tiranës", en: "protests beyond Tirana" } },
  { day: 143, tier: "primary", icon: "people", mobile: true,
    label: { sq: "Marshimi me pedagogët", en: "March with lecturers" },
    sub: { sq: "20 tetor · dialogu refuzohet", en: "20 October · talks rejected" } },
  { day: 147, tier: "primary", icon: "people", mobile: true, pin: true,
    label: { sq: "Kulmi i protestës studentore", en: "Student protest peak" },
    sub: { sq: "24 tetor · protesta kombëtare", en: "24 October · national protest" } },
  { day: 154, tier: "secondary", icon: "people", mobile: true,
    label: { sq: "Protesta e 31 tetorit", en: "The 31 October protest" },
    sub: { sq: "studentë, opozitë, përplasje", en: "students, opposition, clashes" } },
  { day: 182, tier: "primary", icon: "people", mobile: true, pin: true,
    label: { sq: "Dita e Pavarësisë", en: "Independence Day" },
    sub: { sq: "diaspora · gaz nga dronët", en: "diaspora · tear gas from drones" } },
  { day: 192, tier: "secondary", icon: "people", mobile: true,
    label: { sq: "Dita e Rinisë", en: "Youth Day" },
    sub: { sq: "8 dhjetor · protesta kombëtare", en: "8 December · national protest" } },
];

/** Normalization reference shown in the methodology note. */
export const NORMALIZATION = { index100Day: 21, index100Date: "2026-06-20" };
