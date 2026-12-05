import React, { useState, useRef, useEffect } from "react";

/* ============================================================
   FONTYS TGO DESIGNCOACH  ·  v3  ·  bilingual (NL/EN) sparring partner
   "De Designcoach helpt je nadenken over je ontwerp;
    hij ontwerpt niet voor je."
   Knowledge: Fontys TGO frameworks and guides (2024–2026), the
   four-quadrant blend (Chaeruman et al., 2018) and work forms
   (Yee, 2024; Fontys Blended, 2021) – layered knowledge cards:
   a compact core is always sent, topic cards only when relevant.
   Flow: Start -> Verkennen -> Schetsen -> Aanscherpen -> Vastleggen
   Saving: session file (.json, works for everyone) + automatic saving
   via Claude artifact storage where available (published artifact,
   paid Claude plan). Nothing is lost silently.
   ============================================================ */

const MODEL = "claude-sonnet-5-5";
const GOOGLE_FONTS = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=Roboto+Condensed:wght@700&display=swap";
const LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAACqBAMAAABxBwSAAAAAMFBMVEX////+/v79/f38+/zo4Oi5n7iGWoRwPXBrN2tpNGlnNWdnNGdnM2dmM2Z5J2hcJVwtBkmRAAAQOklEQVR42u2ce3QUVZ7Hv7cqiesC3bc6MupAuqu744BKOp10wplZD4hAZJcRD4+NiMos4wNmZHDdOeP62PGsR9fNMO44jI9lZZXDMj5GSTghKogCBjzrjIROig6sjklXV6eD7kjSdbsjsmNS9+4f1R0TiIw77NlN59T9q6v69q361O/+nvdWkzj+99uRw48L/B83CROkOSAOiAPigDggDogD4oA4IA6IA+KAOCAOiANSYCB8ooBIxgQB+dw7MUAs71PaBFH231RMDBASlSeIRCY/3DwxQAb2bJggDjH9aqGDWBoA8FktrYUNwk8sjQJAbM/qwgY59uL6+ihAkU4VEEjR2adCp9akX355epZ7Hw4tLWSJWMtn7Vi00pijZD64vqCnlrzXX/nmostrTaXdV+Dm123431z509uNafdoBQ0y60eZhL/pO0/OpTotZGWH8BORUF/yPB36j6ZUQU8t4gKS09+9Yok3WdBTSz4RphA9bate6C6cpGSsqYVjlDJwqfHipcbcggbJhSreXx/w7EgVNAhlANBjrL9aFLSygzAA4MqLlf9Q0CDcQwAAbFoP0wp4akVr37VnlEid+LxLCxeoRLhWvzma8+jWtJWvL9EKUyJW5/Vru4ZTw6RhGv/UEi5AEKtz8apGSTWGo5W33uaPFwLJGSC88y9uafJwY/hEwpPejJ+9oxYayKFVq5v8iVG1FGnyZml9oUmk/aZbzuAAeMb3osrHfc47ymoNLl/dpCbOiup7Tu7ZYBQSCH9/XaM6xh1z6a07ygoJJHbtEb9BAhSAEgj4ARII+AGA0xdlrXB0xFpyQ0wEdF32E5EwAUDoAPGnGczw3ZsKB+T1Ey3UpRcto20aahSqABDM7NMQSLPO42WpQgEZXLc43J6pC25e1lmnlD+aO/v7uy472Ur8ibJ75oYLBGTPsXes8siv+B2nbr9P1XcwCgAseL/aMPVkq2RnKIUAMrjuKqvuisd3yPKbfH9baSR/vqtt1f0NF+3rnDPOQUj+bYXYa8/V/dnNR6uBKKkeHX5ptd7vZR79H2wt+P94WyEvEWvmL2oXL+6sBvTImUWVyGDzFhxQC2NqyV//9wem9YYBBM7uJId3IFIgDjH2V3d+1vnlDz0y3jnyINaiTxsOPogCbjkQWXv1psufLGSQvI68t/W1l+kEkMjgup5rrlMnAMj7G2bIvSh8ED6zc+MMbQKAiLJLW7xhFL6yH/9HtdjOyvVhQrUQQVypipw8Al/xdzwWHocg1rcO/ot9aGzOh+vk9XNlUrzlbmM8SkTAZ9+22tea+6L4nPI4dOfdd49Ph5iUAIAPydUMUAAMnOtXsZtvmTTOqvQ5PyK2GwAgyeVebqQWRCJTzjlzFt/SeN5XVr4kQaJjdVDoV5SI1aOpACDf9zcQpMFQ68JJCeAdo5OsuGzbstWNVWOMpUuqcW5bJ/sAgBuA5EtIvgQAD82dyRkbnXm8GoBSV64DAI+vgwTSWVUkiN++Ut4mGSp028TaIIT85zMnAADNgEBc+1y/AEA0UsvjA2EAUQByRWc118JAl6+xyqRxhKMAQKqjACLgsTBa5415/8NVWCtv3T3pREBPKCaQTgPAcF1Ql7xGGoDU3x+MJxTT7pwutXRAtwtUo7yEDsoAl26DyB/P27/ZLu+qB0FnkKqh2mIJ7fUf/JzcN2ioQD0A3rL0/gseTIHPuKSqg+IertcDANfrAd6qxpY+UPLQg7eNBZLIly5sZzXYytJ1fiDdSBmtpQDS+/M96vwQ6SYQXuunC9KNqgFI6TqFwuwqVsVOaRkAoD0/TxhFI4BT9TmJxHzmG6/ZqyAMoJBKXuGGtXytzrD2ivXgQzcAKH52ZXdRdm742G6zA+yjG0jDWgaANKxlIM8bi1cmlBszD51ttIlYcCCvkUEKiN9SXBZRquNZuhVUigBwKzmdu3Z+qRof2incpxYo1VYn3QrAe1lEqebtJ/8rOERIkAKA/kizPfT+oNLXwdSZkX4b5MprXZ23bts6HwiBoUSKy1E5dOKnzwIA+45R4dsBYNHqJuDoYymcbAawAyUbu1oBlGw82YxiHL+/CUDJGPJwn9p+XcJ+4IIG0+AgcmQpbZZJcK4GIlUalQNmn8YAlAaqeZR8AiLfNt/bTIqCcw1D6r1xKW1G1V6h9gE0YAJpaAoUmMimIXwJRlR02SDyJ0uMl+im/ZmwBVCpvWZIhfHNa0ozy072tP3dkwIRwajVBJp1PbIGciQKRHARl6vBlCLI1ckgv3ZZ+Nic1rF0XVp1YSAfkHomvQUwElTZzgSpkWoOUhKMGsZCQlUNkLKq71mD/KmQZFXs7CC15daD8M4MsJ0JJIHgECCV7QOAA8BKdSMw2VgxtF3qDZS9kbNa+guTwps/+Ym3WzCA9hz+fG5YutkzZfH2z6bI+yAna36Xbkeda6eYktXCQX8HpAVsKmp+t42W1/Bgf43/44cDqfXrfnAqeXbViGzCE3HDFgnv2AJADRS3H26VpeWWKuDq31KLcN8uALxGanpLk+fA+83i+JutkuzzVCY/jahth1tRPvmCLwZAFPLUNR+2gszul3zsG1R/J3dd7+HbtVmNa+8sUQ0GLO9isGa/avau2SiFpsx6Siu5j0G5dssvKcCAdQ8BaLj3VnzvRyTT+tDg37fOvEczkdm416uMtbVwDS4MkvxRqaKQVODK+KGAtylZXUkBKG2JlAIA1DNPdFZXtJIB/3T9UMDXmPSoSsbtbTsUCHbnhaooigLFowCkSiHtA9WVPr+pu3ISkaY9ZTZVvSXHFQacbsj6cLyhrIdcpe6mNKPfhXYw9dL3Kn0CAPTTgpBBXVJ/O4dA4MSzF/1ACzGT3ju97o0xplZmN/DEdSJnlqgAGaBqPKSRANMoAGQiTP3AtmpUQM/QTNbj7g5p8OsWTS9Qd7a4dHhcX/hJYZooAkSCwRvnwWMB3x73cF3r9edJo1yxD4BhABVAArwmJUkUiWKLXAkwKgOMUkDaBkAK2KGyQKw745MGIYbef7xl2xgBgZi+ZtsXWhIHpCJ+IJmAsOKRUu1SQI3e2G3aGTeTKmJuJsEShgEIc+EQo3DRNJDmF5/hQmz7a8wf6nHph/hw7Te0+5dKmyZVRYEg5eCXZwx6sQQAkqEmBQOD8GlgdoyZj9BCR8UjN23/8xSKCTJvrt7aPFYA1tMLPBHPkSwE+j6j/UkAJOO7EAD02ioe9xlApr11eQIxCIKOGAcyWReAxIejXpNaCIgDw3cwsH+ep97f5TaHQaTQ7i33lve12g/tOrfvKKgnHxgKn30bEh/gFNl+QQgAyDJ1I+vtCGnhmFvVlFemjrm9i4fWbLswaDAA0g2zMeUnH6v9AGAKtQvIlK71zGtKGgBIGp0RSg8KSvtpGhD9FgEV1oilAGnRZcB7bw+DWJTVf2PwiO8LEEihHd9X7y1/TkjzYavmyECNQHJRAWKfzEcUMUrBNlx0fRiuYAvM8K8fGzOJiR0DnphuXyWAtuGBzTQAsqK5OvqhBgDc1S7xBRSaH2Ajps+owQKw3htxOMXQ0Z40Rq5YSZGutnUXb4X07eslbuUGcDF7IhFBqABA5tmuQrXtLAVYJrMkhbJHooYRI394OUjHsBrZSzAQEDDcDAAyjTQYW5E4Osp6jwiI7QHEyOOejyJLDx/lo9fZg4i/L4DrdBHMi2QamHtGEoIILLUAAi8ARqkdY7tKk+Kyg4tSAJ6peQdc1e8a6+ZDIWA9NQHwX70N9F1ggKYBKgePAGKn5vGHjZxdeHZFjRFgHd8FTQNMASDgHmFB+N6dgBihNMLFol1e48ydD8GXQOD7whlY3GD+S2IVEARlhgCILwWAoVQCAO93fy5038VaGMXr+RGNJT8aa6lRPn4Ap3e57YN9ACleRhgAv6tHBdwnX5Fuq9mesx6+Rkktv/pdRkwAfhLoBiOlZORo+86wiUP9RgZnbXMyTOQUhNhzy9cDoeZOyMawjlHZAADhB+Kfhihwes3rT2dGq9VwK1sFrPexYYeoCFRVAjBxpIMCUjhhZfK3lSxrNFwQ8M+jgHDvSlAEPNlRCZminJmTibNBtLSwXwqVk1dTgHEBufexcEcCBALNIOAAGBiimq06kDIbVBhNjVd+uJQKNlbOd2ITTrfkv2GmyYRMfFWQe4MirgLobNeqQ/YjCLhTIcKoqCZuP6SU3+pXmVupqAIk+tXWR3Lth4ICFwDAB24VbNKeDa6KBQZmq0KAxEwIUgxAQeaTe74NgCQrqXt+EgDzBfTqjLJwjJnlXgWs945A5DyeLe8gVjVVckFxaUalAED0jOsor2Kzdko1HYTLHtXIHtDmRzoUOpxEmqZp/kGQwXUMAuuaAYQe7czsXrnOKD02s9No+GsI3DUjLYT4PgBBEV25ugyQPqDUfUkLkE333/HDduqbOkbdVd6E0y2jPL7XkIMrRE31ku5DDIA1OZpUDACk6C8rswuUdsaSmZoVovzWCv1QwmXGgitMVpdPPhcuXLiQfnkVxX5UYoukevhzDxgq+J8saam6gR/kix5LxT485Icr5d0eAN/6dI+r5lVVvFKUAgBKsnatlb/w2a7Q8aax/OHdm9Z7R4H0nJhPakqLy7S0TwAglPkn/RsHCGYGZkfmPBfDiQWemtISrxZ3saF2Ra4phWI7D6kuC4g+g50TRPjAdaBoDQDJeHFxaxSo++dXwyFwHfAZlg4UC5R9a18rcI2t9ZmBB1MABGU70HkTHyP6ZS81tPBRvo1722uLI34RjZpUdAAswW19JpOrelgi7Ta9bSiJ+EU0DmT3+2tZRJrzHvoZwDvqwbtfBiA6vhyEGPX2hSQA3r1/O9UkyiorDGtqPYBLdtXb1kzeW3cR81wOAIz5SpISgE9n1yQUz7axMisx6WZ3flbL/baV7XX7TTN0WAOF6/fItne652oMHJkOkJ37BXp6qd80Q4cPCnBvFKqJVno6CSBj7gNMAAil8xeo/A1GrLPb1nf+iADTKlZ1Se2S8xXhoV4VAA6osIq9PWqXDFjTrxKV14cBvHLj9B+XPJSLGc9YZyfDUWbRvFy8p/YuA062UkbLKT+A0ir0GQyQ5isQ3UdFrkPf27ZlLFoGiO5PVXFAtjWl24B8Dfq0XBQ5pLEzQLgtrtwSrqUpgkWQqwZBrtDyX8YzblaqAtbX3fROO2iJD4R5R+6HZ24YOHv/B3GzkUWg0fbHxQDiM4Y7eNJfod5Hzut/GmO7WgZOpXKzUR9eifjSnQ/EL3IlLlLFkGYAPJQbIH77AB6K3CfiB/J2llQxiIQ0okAHIJDrCA9Ns/MFwW3Jrz1/tn4X3B9ODl5ySMyMja9q/B/VTvyre8BLxwfIeUkkG1eyP1YLH8RadMisGi+vk50PiMyJ7/LOCQASu6U/5hpvS29/TAt9bS3ukiYACJ7B+NlYd14gOzB+NtadF8h42lbn/L+WA+KAOCAOiAPigDggDogD4oA4IA6IA+KAOCAOiAPigDggDogD4oA4IA6IA+KAOCAOiAPigDggDogD4oA4IA6IA+KAOCAOiANydvtvUn2mkFz0/GEAAAAASUVORK5CYII=";
const APP_ID = "tgo-designcoach";
const APP_VERSION = 3;
const STORE_KEY = "tgo_designcoach_sessions";
const FEEDBACK_URL = "https://forms.office.com/e/pz96xUDM7G";
const CONTACT = "onderwijsinnovatie@fontys.nl";
const CHUNK = 4;

/* ---------- brand + data constants ---------- */
const Q = {
  LSL: { c: "#E8792B", nl: "Live Synchroon", en: "Live Synchronous", abbr: "LSL",
         sub_nl: "zelfde tijd & plaats · face-to-face", sub_en: "same time & place · face to face" },
  VSL: { c: "#0F72D6", nl: "Virtueel Synchroon", en: "Virtual Synchronous", abbr: "VSL",
         sub_nl: "zelfde tijd · online live", sub_en: "same time · live online" },
  CAL: { c: "#12897F", nl: "Collaboratief Asynchroon", en: "Collaborative Asynchronous", abbr: "CAL",
         sub_nl: "eigen tijd & plaats · samen", sub_en: "any time & place · together" },
  SAL: { c: "#3F9A4A", nl: "Zelfsturend Asynchroon", en: "Self-directed Asynchronous", abbr: "SAL",
         sub_nl: "eigen tijd & plaats · zelfstandig", sub_en: "any time & place · independent" },
};
const QK = ["LSL", "VSL", "CAL", "SAL"];

/* roles: the docent(team) works as expert and as coach (Kader Studentcoaching, 2025);
   studentcoach and examinator are the formal TGO roles (Kader Toetskwaliteit, 2026) */
const ROLES = [
  { key: "expert", nl: "Docent · expert", en: "Teacher · expert", c: "#663366",
    dnl: "voedt met expertise, geeft instructie, waardeert bewijsmateriaal", den: "feeds expertise, instructs, appraises evidence" },
  { key: "coach", nl: "Docent · coach", en: "Teacher · coach", c: "#8E44AD",
    dnl: "coacht op navigeren, feedback en pas op de plaats", den: "coaches navigating, feedback and taking stock" },
  { key: "studentcoach", nl: "Studentcoach", en: "Student coach", c: "#B07CC6",
    dnl: "eerste aanspreekpunt, floreren, stelt het studieplan vast", den: "first contact, flourishing, sets the study plan" },
  { key: "examinator", nl: "Examinator", en: "Examiner", c: "#5E4B6B",
    dnl: "waardeert verplicht bewijs, beslist over het tentamen", den: "appraises mandatory evidence, decides on the exam" },
];
const ROLE_ORDER = ["studentcoach", "examinator", "coach", "expert"];
const ROLE_KW = {
  studentcoach: ["studentcoach", "student coach", "studentencoach", "slb"],
  examinator: ["examinator", "examiner", "beoordelaar", "assessor"],
  coach: ["coach", "begeleider", "mentor"],
  expert: ["expert"],
};

/* the six steps (Handreiking navigeren en floreren, 2026); "key" is the stored value */
const PHASES = [
  { key: "Clarify expectations", nl: "Verwachtingen verhelderen", en: "Clarify expectations" },
  { key: "Make plans", nl: "Plannen maken", en: "Make plans" },
  { key: "Try, practise & learn", nl: "Proberen, oefenen en leren", en: "Try, practise & learn" },
  { key: "Make learning visible", nl: "Het geleerde zichtbaar maken", en: "Make learning visible" },
  { key: "Take stock", nl: "Pas op de plaats maken", en: "Take stock" },
  { key: "Prepare portfolio", nl: "Portfolio klaarmaken voor tentamen", en: "Prepare portfolio for the exam" },
];
const PHASE_C = ["#EADCEC", "#D8BEDC", "#C09AC6", "#9E6CA6", "#7E4A87", "#5A2C61"];
const STUDY_PHASES = [
  { key: "propedeuse", nl: "Propedeuse", en: "Propaedeutic" },
  { key: "postpropedeuse", nl: "Postpropedeuse", en: "Post-propaedeutic" },
  { key: "afstudeerfase", nl: "Afstudeerfase", en: "Graduation phase" },
];
/* EvL size (Kader TGO, 2026): one EvL per period or semester; 15 credits over a
   semester only for education and part-time programmes */
const SIZES = [
  { ects: 15, weeks: 10, nl: "15 ECTS · periode · ca. 10 weken", en: "15 ECTS · term · approx. 10 weeks" },
  { ects: 15, weeks: 20, nl: "15 ECTS · semester · ca. 20 weken", en: "15 ECTS · semester · approx. 20 weeks", only_nl: "alleen educatie- en deeltijdopleidingen", only_en: "education and part-time programmes only" },
  { ects: 30, weeks: 20, nl: "30 ECTS · semester · ca. 20 weken", en: "30 ECTS · semester · approx. 20 weeks" },
];

/* work forms – quadrant as described in the source */
const WORKFORMS = [
  { q: "LSL", nl: "Think-Pair-Share", en: "Think-Pair-Share", ref: "Yee, 2024" },
  { q: "LSL", nl: "Jigsaw (groepsexperts)", en: "Jigsaw (group experts)", ref: "Yee, 2024" },
  { q: "LSL", nl: "Gallery walk", en: "Gallery walk", ref: "Yee, 2024" },
  { q: "LSL", nl: "Fishbowl: hardop denken voor de groep", en: "Fishbowl: thinking aloud in front of the group", ref: "Yee, 2024" },
  { q: "LSL", nl: "Picture prompt", en: "Picture prompt", ref: "Yee, 2024" },
  { q: "LSL", nl: "One-minute paper aan het eind", en: "One-minute paper at the end", ref: "Yee, 2024" },
  { q: "LSL", nl: "Muddiest point aan het eind", en: "Muddiest point at the end", ref: "Yee, 2024" },
  { q: "LSL", nl: "Workshop of practicum", en: "Workshop or lab practice", ref: "Chaeruman et al., 2018" },
  { q: "LSL", nl: "Veldwerk of excursie", en: "Field work or field trip", ref: "Chaeruman et al., 2018" },
  { q: "VSL", nl: "Beginmeting (start-quiz)", en: "Opening quiz", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Brainstorm carrousel (Mentimeter)", en: "Brainstorm carousel (Mentimeter)", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Buzz-groep in breakouts", en: "Buzz group in breakouts", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Zoek het maar uit (breakouts)", en: "Find it out (breakouts)", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Backchannel-discussie", en: "Backchannel discussion", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Concepten en meer (live wordcloud)", en: "Concepts & more (live word cloud)", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Return on Investment (online whiteboard)", en: "Return on Investment (online whiteboard)", ref: "Fontys Blended, 2021" },
  { q: "VSL", nl: "Collegiale feedback (feedup, feedforward)", en: "Peer feedback (feed-up, feedforward)", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Actuele dilemma’s: bronnen analyseren in groepen, daarna plenair", en: "Current dilemmas: group source analysis, then plenary", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Ghostwriting in schrijfteams, daarna plenair bespreken", en: "Ghostwriting in writing teams, then plenary review", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Infographic maken in groepjes, daarna presenteren", en: "Group infographic, then present", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Pecha Kucha maken, daarna presenteren in groepjes", en: "Pecha Kucha production, then present in small groups", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Blogpost met tips en tops van medestudenten", en: "Blog post with peer tips and tops", ref: "Fontys Blended, 2021" },
  { q: "CAL", nl: "Online discussieforum", en: "Online discussion forum", ref: "Chaeruman et al., 2018" },
  { q: "CAL", nl: "Online groepsopdracht of -onderzoek", en: "Online group assignment or research", ref: "Chaeruman et al., 2018" },
  { q: "SAL", nl: "Flipping the classroom: voorbereiding", en: "Flipping the classroom: preparation", ref: "Fontys Blended, 2021" },
  { q: "SAL", nl: "Video selfie: hoofdpunten duiden", en: "Video selfie: key points", ref: "Fontys Blended, 2021" },
  { q: "SAL", nl: "Lezen, kennisclip of podcast", en: "Reading, knowledge clip or podcast", ref: "Chaeruman et al., 2018" },
  { q: "SAL", nl: "Online zelftoets of quiz", en: "Online self-test or quiz", ref: "Chaeruman et al., 2018" },
  { q: "SAL", nl: "Drill & practice of simulatie", en: "Drill & practice or simulation", ref: "Chaeruman et al., 2018" },
  { q: "SAL", nl: "Leerlogboek of reflectieblog", en: "Learning log or reflection blog", ref: "Chaeruman et al., 2018" },
];

/* sources – "ref" is the exact short citation the coach may use */
const SOURCES = [
  { grp: "fontys", ref: "Kader TGO, 2026", full: "Fontys Onderwijs & Onderzoek. (2026, maart). Kader talentgericht onderwijs (met onderbouwing). Fontys Hogescholen." },
  { grp: "fontys", ref: "Visie TGO, 2026", full: "Fontys Hogescholen. (2026, mei). Visie talentgericht onderwijs: visie op leren en opleiden (aanzet)." },
  { grp: "fontys", ref: "Succescriteria TGO, 2026", full: "Fontys Hogescholen. (2026, mei). Waar sta je als opleiding op weg naar TGO? Succescriteria." },
  { grp: "fontys", ref: "Handreiking navigeren en floreren, 2026", full: "Fontys Onderwijs & Onderzoek. (2026, juli). Docentenhandreiking navigeren door en floreren in het leerproces. Fontys Hogescholen." },
  { grp: "fontys", ref: "Navigeren door je leerproces, 2025", full: "Fontys Onderwijs & Onderzoek. (2025, juni). Handreiking: navigeren door je leerproces. Fontys Hogescholen." },
  { grp: "fontys", ref: "Studieplan-format, 2026", full: "Fontys Hogescholen. (2026, juli). Studieplan – format." },
  { grp: "fontys", ref: "Kader Studentcoaching, 2025", full: "Fontys Hogescholen. (2025). Kader studentcoaching." },
  { grp: "fontys", ref: "Kader Toetskwaliteit, 2026", full: "Fontys Onderwijs & Onderzoek. (2026, september). Fontys kader toetskwaliteit, inclusief beslisprocedure. Fontys Hogescholen." },
  { grp: "fontys", ref: "Beoordelingsschalen TGO, 2025", full: "Fontys Onderwijs & Onderzoek. (2025). Beoordelingsschalen talentgericht onderwijs (vastgesteld door het cvb, 28 januari 2025). Fontys Hogescholen." },
  { grp: "fontys", ref: "Handreiking Kalibreren, 2025", full: "Fontys Onderwijs & Onderzoek. (2025, juli). Handreiking kalibreren. Fontys Hogescholen." },
  { grp: "fontys", ref: "Fraudebeleid, 2025", full: "Fontys, Dienst Onderwijs & Onderzoek. (2025). Fontys fraudebeleid – focus op preventie (vastgesteld door het cvb, 28 januari 2025). Fontys Hogescholen." },
  { grp: "fontys", ref: "Kader vrije keuzeruimte, 2026", full: "Fontys Onderwijs & Onderzoek. (2026, maart). Kader vrije keuzeruimte in talentgericht onderwijs. Fontys Hogescholen." },
  { grp: "fontys", ref: "TGO is blended onderwijs, 2024", full: "MDT Blended Learning. (2024, januari). Talentgericht onderwijs is blended onderwijs. Fontys Hogescholen." },
  { grp: "ext", ref: "Chaeruman et al., 2018", full: "Chaeruman, U. A., Wibawa, B., & Syahrial, Z. (2018). Determining the appropriate blend of blended learning: A formative research in the context of SPADA-Indonesia. American Journal of Educational Research, 6(3), 188–195. https://doi.org/10.12691/education-6-3-5" },
  { grp: "ext", ref: "Yee, 2024", full: "Yee, K. (2024). Interactive techniques for F2F classes [verzameling van ongeveer 300 werkvormen; CC BY-NC-SA]." },
  { grp: "ext", ref: "Fontys Blended, 2021", full: "Fontys Blended. (2021). 40 activerende online werkvormen. Fontys Hogescholen." },
];
const SHAREPOINT = "https://stichtingfontys.sharepoint.com/sites/066_01/SitePages/Info-&-documenten.aspx";

/* structure of a sketch: weeks for an EvL, other units for related questions */
const UNITS = {
  week: { nl: ["Week", "weken"], en: ["Week", "weeks"] },
  day: { nl: ["Dag", "dagen"], en: ["Day", "days"] },
  session: { nl: ["Bijeenkomst", "bijeenkomsten"], en: ["Session", "sessions"] },
  part: { nl: ["Onderdeel", "onderdelen"], en: ["Part", "parts"] },
};
const UK = ["week", "day", "session", "part"];

const REL_TYPES = [
  { key: "lesson", nl: "Les of workshop", en: "Lesson or workshop", count: 3, unit: "part" },
  { key: "assessment", nl: "Toetsing & feedback", en: "Assessment & feedback", count: 10, unit: "week" },
  { key: "projectweek", nl: "Projectweek", en: "Project week", count: 5, unit: "day" },
  { key: "coaching", nl: "Coachingstraject", en: "Coaching trajectory", count: 8, unit: "session" },
  { key: "other", nl: "Iets anders", en: "Something else", count: 6, unit: "week" },
];

/* conversation starters while exploring (the user's own turn) */
const EXPLORE_LENSES = [
  { nl: "Stel me kritische vragen", en: "Ask me critical questions",
    pnl: "Stel me een paar kritische vragen over wat ik tot nu toe heb gezegd. Welke aanname zou ik moeten toetsen?",
    pen: "Ask me a few critical questions about what I have said so far. Which assumption should I test?" },
  { nl: "Welke alternatieven zijn er?", en: "What are the alternatives?",
    pnl: "Welke andere manieren zijn er om dit aan te pakken? Laat een paar mogelijkheden zien, met hun voor- en nadelen.",
    pen: "What other ways are there to approach this? Show me a few possibilities with their pros and cons." },
  { nl: "Welke spanningen zie je?", en: "Which tensions do you see?",
    pnl: "Welke spanningen of mogelijke knelpunten zie je in mijn ideeën tot nu toe?",
    pen: "Which tensions or possible bottlenecks do you see in my ideas so far?" },
  { nl: "Leeruitkomsten aanscherpen", en: "Sharpen learning outcomes",
    pnl: "Help me mijn leeruitkomsten scherper te krijgen: wat moeten studenten aan het eind kennen, kunnen en laten zien? Stel vragen in plaats van ze voor mij te herschrijven.",
    pen: "Help me sharpen my learning outcomes: what must students know, be able to do and show at the end? Ask questions rather than rewriting them for me." },
  { nl: "Wat zeggen de kaders?", en: "What do the frameworks say?", topics: ["assess", "coach"],
    pnl: "Welke Fontys-kaders en afspraken zijn relevant voor mijn vraag tot nu toe? Maak onderscheid tussen wat vastligt (basisafspraken), waar ik als team ontwerpruimte heb, en wat jouw suggestie is.",
    pen: "Which Fontys frameworks and agreements are relevant to my question so far? Distinguish what is fixed (basic agreements), where I have design space as a team, and what is your suggestion." },
  { nl: "Wat betekent dit voor de blend?", en: "What does this mean for the blend?",
    pnl: "Wat betekenen mijn ideeën tot nu toe voor de vier kwadranten? Waar zie je kansen en waar twijfels?",
    pen: "What do my ideas so far mean for the four quadrants? Where do you see opportunities and doubts?" },
  { nl: "Geef een voorbeeld", en: "Give me an example",
    pnl: "Kun je een concreet voorbeeld geven van hoe dit er in de praktijk uit zou kunnen zien? Maak duidelijk dat het één mogelijkheid is.",
    pen: "Can you give a concrete example of how this could look in practice? Make clear it is one possibility." },
  { nl: "Vat samen wat we weten", en: "Summarise what we know",
    pnl: "Vat kort samen wat we tot nu toe weten, wat ik al besloten heb en wat nog open staat.",
    pen: "Briefly summarise what we know so far, what I have decided and what is still open." },
];

/* perspectives for refining a sketch – the coach reflects and offers options, the user chooses */
const LENS_TAIL = {
  nl: " Benoem kort wat je opvalt, stel me één vraag en geef hooguit drie opties waaruit ik kan kiezen.",
  en: " Briefly name what stands out, ask me one question and give at most three options I can choose from.",
};
const LENS_GROUPS = [
  { key: "blend", nl: "Leren & blend", en: "Learning & blend" },
  { key: "tgo", nl: "TGO-kaders", en: "TGO frameworks" },
  { key: "crit", nl: "Haalbaarheid & kritiek", en: "Feasibility & critique" },
];
const REFINE_LENSES = [
  { grp: "blend", nl: "Activerend leren", en: "Active learning", topics: ["blended"],
    pnl: "Bekijk mijn schets vanuit activerend leren: waar zijn studenten vooral passief en waar actief? Welke werkvormen uit de bronnen zouden daarbij passen?",
    pen: "Look at my sketch from the angle of active learning: where are students mostly passive and where active? Which work forms from the sources could fit?" },
  { grp: "blend", nl: "On-campus & leergemeenschap", en: "On campus & learning community", topics: ["blended"],
    pnl: "Bekijk mijn schets vanuit de campusmomenten en de vaste leergemeenschap: wanneer ontmoeten studenten elkaar, met wie leren ze samen, en gebruik ik de campustijd voor wat echt live moet?",
    pen: "Look at my sketch from the angle of campus moments and the fixed learning community: when do students meet, who do they learn with, and do I use campus time for what really needs to be live?" },
  { grp: "blend", nl: "Zelfstandig online leren", en: "Self-directed online", topics: ["blended"],
    pnl: "Wat zou er gebeuren als ik meer zelfstandig online leren (Zelfsturend Asynchroon) inbouw? Wat betekent dat voor begeleiding, feedback en de leergemeenschap?",
    pen: "What would happen if I built in more self-directed online learning (Self-directed Asynchronous)? What would that mean for guidance, feedback and the learning community?" },
  { grp: "blend", nl: "Authenticiteit & werkveld", en: "Authenticity & practice",
    pnl: "Bekijk mijn schets vanuit de authentieke beroepspraktijk: waar werken studenten aan echte vraagstukken, en welke rol spelen begeleiders in het werkveld bij feedback en waarderen?",
    pen: "Look at my sketch from the angle of authentic professional practice: where do students work on real questions, and what role do field supervisors play in feedback and appraisal?" },
  { grp: "blend", nl: "Samenhang", en: "Coherence",
    pnl: "Kijk naar de samenhang: sluiten leeruitkomsten, onderwijsactiviteiten en bewijsmateriaal op elkaar aan (constructive alignment), en klopt het ritme over de weken?",
    pen: "Look at coherence: do learning outcomes, education activities and evidence align (constructive alignment), and does the rhythm across the weeks work?" },
  { grp: "tgo", nl: "Stuurkracht", en: "Self-direction", topics: ["coach"],
    pnl: "Bekijk mijn schets vanuit stuurkracht: waar kiezen studenten zelf wat, waar, hoe, met wie en in welk tempo ze leren? Hoe ondersteunt de gefaciliteerde leerroute het studieplan, en wat als een student (deels) afwijkt?",
    pen: "Look at my sketch from the angle of self-direction (stuurkracht): where do students choose what, where, how, with whom and at what pace they learn? How does the facilitated learning route support the study plan, and what if a student deviates (partly)?" },
  { grp: "tgo", nl: "Het geleerde zichtbaar maken", en: "Making learning visible", topics: ["assess"],
    pnl: "Bekijk mijn schets vanuit het zichtbaar maken van het geleerde: welk bewijsmateriaal ontstaat er (product, performance, practice, process), waar halen studenten feedback en waarderingen op, en hoe groeit het ontwikkelportfolio?",
    pen: "Look at my sketch from the angle of making learning visible: what evidence is created (product, performance, practice, process), where do students collect feedback and appraisals, and how does the development portfolio grow?" },
  { grp: "tgo", nl: "Toetsing & bewijs", en: "Assessment & evidence", topics: ["assess"],
    pnl: "Bekijk mijn schets vanuit toetsing in TGO: feedback, waarderen en evalueren, verplicht en voorgesteld bewijsmateriaal, de rol van de examinator, pas-op-de-plaatsmomenten en het tentamen. Past het bij het Kader Toetskwaliteit?",
    pen: "Look at my sketch from the angle of assessment in TGO: feedback, appraisal and evaluation, mandatory and proposed evidence, the examiner's role, take-stock moments and the exam. Does it fit the assessment quality framework?" },
  { grp: "tgo", nl: "Rollen in het team", en: "Roles in the team", topics: ["coach", "assess"],
    pnl: "Bekijk mijn schets vanuit de rollen: de docent als expert en als coach, de studentcoach, de examinator en begeleiders in het werkveld. Wie doet wat en wanneer, en is dat organiseerbaar?",
    pen: "Look at my sketch from the angle of roles: the teacher as expert and as coach, the student coach, the examiner and field supervisors. Who does what and when, and is it feasible?" },
  { grp: "tgo", nl: "Floreren & studeerbaarheid", en: "Flourishing & studyability", topics: ["coach"],
    pnl: "Bekijk mijn schets vanuit floreren en studeerbaarheid: hoe is de studielast verdeeld, waar zijn herstelmomenten en verbondenheid, en waar zou een student kunnen vastlopen?",
    pen: "Look at my sketch from the angle of flourishing and studyability: how is the workload spread, where are recovery moments and connectedness, and where might a student get stuck?" },
  { grp: "tgo", nl: "AI & authenticiteit", en: "AI & authenticity", topics: ["integrity"],
    pnl: "Bekijk mijn schets vanuit AI en authenticiteit: waar helpt AI het leren, waar neemt het ‘het werk van leren’ over, en hoe zie ik onderweg hoe bewijsmateriaal tot stand komt (nabijheid)?",
    pen: "Look at my sketch from the angle of AI and authenticity: where does AI help learning, where does it take over the ‘work of learning’, and how do I see along the way how evidence comes about (proximity)?" },
  { grp: "tgo", nl: "TGO-succescriteria", en: "TGO success criteria", topics: ["success", "assess"],
    pnl: "Leg mijn schets naast de vijf TGO-succescriteria voor opleidingen. Waar sluit hij goed aan en waar zie je ruimte om te groeien?",
    pen: "Hold my sketch against the five TGO success criteria for programmes. Where does it fit well and where do you see room to grow?" },
  { grp: "crit", nl: "Organiseerbaarheid & werkdruk", en: "Feasibility & workload",
    pnl: "Bekijk mijn schets vanuit organiseerbaarheid en werkdruk voor het docententeam: roosters, begeleidingstijd, waarderen en kalibreren.",
    pen: "Look at my sketch from the angle of feasibility and workload for the teaching team: timetables, guidance time, appraisal and calibration." },
  { grp: "crit", nl: "Daag me uit", en: "Challenge me",
    pnl: "Daag me uit: wat is de zwakste aanname in mijn schets, en hoe zou iemand met een heel andere kijk dit aanpakken?",
    pen: "Challenge me: what is the weakest assumption in my sketch, and how would someone with a very different view approach this?" },
];

/* used when the AI cannot be reached – the user can keep thinking */
const OFFLINE_Q = [
  ["Wat moeten studenten aan het eind écht kennen, kunnen en laten zien – en hoe zie jij dat?", "What should students really know, be able to do and show at the end – and how will you see it?"],
  ["Welk moment vind jij het belangrijkst om samen op de campus te zijn? Waarom juist dan?", "Which moment matters most for being together on campus? Why then?"],
  ["Wat kunnen studenten prima zelfstandig en op eigen tempo doen?", "What can students do perfectly well independently and at their own pace?"],
  ["Waar ontstaat nu de meeste werkdruk – bij studenten of bij het team?", "Where does most of the workload arise now – for students or for the team?"],
  ["Waar en van wie krijgen studenten feedback en waarderingen op hun bewijsmateriaal?", "Where and from whom do students get feedback and appraisals on their evidence?"],
  ["Welk bewijsmateriaal is verplicht, en waar mag de student zelf kiezen?", "Which evidence is mandatory, and where may students choose for themselves?"],
  ["Waar maak je een pas op de plaats – en wat heeft een student nodig om daarna verder te kunnen?", "Where do you take stock – and what does a student need to move on afterwards?"],
  ["Welke rol speelt het werkveld – en kan die rol groter of echter?", "What role does professional practice play – and could it be bigger or more real?"],
  ["Waar geef je studenten regie, en waar juist structuur?", "Where do you give students ownership, and where structure?"],
  ["Hoe zie je onderweg hoe het bewijsmateriaal tot stand komt?", "How do you see along the way how the evidence comes about?"],
  ["Welke aanname over je studenten zou je eens moeten toetsen?", "Which assumption about your students should you test?"],
  ["Wat zou er gebeuren als je één campusbijeenkomst schrapt – en wat als je er één toevoegt?", "What would happen if you dropped one campus session – and what if you added one?"],
];

const DOES = [
  { nl: "stelt vragen en bouwt voort op jouw antwoorden", en: "asks questions and builds on your answers" },
  { nl: "daagt aannames uit en benoemt spanningen", en: "challenges assumptions and names tensions" },
  { nl: "laat alternatieven en hun gevolgen zien", en: "shows alternatives and their consequences" },
  { nl: "maakt onderscheid tussen Fontys-afspraken, ontwerpruimte en eigen suggesties", en: "separates Fontys agreements, design space and its own suggestions" },
  { nl: "maakt pas een schets als jíj daar klaar voor bent", en: "only sketches when you are ready" },
];
const DONTS = [
  { nl: "een autoriteit met hét juiste ontwerp", en: "an authority with the one right design" },
  { nl: "een vervanging van jouw vakkennis en oordeel", en: "a replacement for your expertise and judgement" },
  { nl: "een bron die alles weet – check wat ertoe doet in de kaders en je OER", en: "a source that knows everything – check what matters in the frameworks and your OER" },
  { nl: "degene die beslist – jij kiest wat je houdt", en: "the one who decides – you choose what to keep" },
];
const HOW = [
  { nl: "Verkennen", en: "Explore", dnl: "Praat je vraag door. Parkeer ideeën en open vragen in je ontwerpkompas.", den: "Talk your question through. Park ideas and open questions in your design compass." },
  { nl: "Schetsen", en: "Sketch", dnl: "Maak een eerste schets wanneer jíj er klaar voor bent. Alles blijft een voorstel.", den: "Make a first sketch when you are ready. Everything stays a suggestion." },
  { nl: "Aanscherpen", en: "Refine", dnl: "Bekijk je schets vanuit verschillende perspectieven en kies wat je houdt.", den: "Look at your sketch from different angles and choose what to keep." },
  { nl: "Vastleggen", en: "Save & share", dnl: "Sla je sessie op en exporteer – zo kun je later verder.", den: "Save your session and export – so you can continue later." },
];

const FIELDS = ["theme", "LSL", "VSL", "CAL", "SAL", "phase", "role", "assessment", "practice"];
const FACT_FIELDS = { outcomes: "outcomes", topics: "topics", students: "prior", practice: "practice", constraints: "constraints" };
const FACT_LABEL = {
  outcomes: ["Leeruitkomsten", "Learning outcomes"], topics: ["Onderwerpen", "Topics"], students: ["Studenten", "Students"],
  practice: ["Beroepspraktijk", "Practice"], constraints: ["Randvoorwaarden", "Constraints"],
};

const INIT_CTX = { programme: "", phase: "propedeuse", ects: 15, weeks: 10, name: "", outcomes: "", topics: "", relation: "", prior: "", practice: "", constraints: "", currentStructure: "", materials: "", issues: "", cq: { LSL: 40, VSL: 10, CAL: 20, SAL: 30 }, relDesc: "", docSummary: "", docNames: [] };
const INIT_COMPASS = { decisions: [], questions: [], ideas: [] };
const INIT_CFG = { count: 6, unit: "week", mixMode: "coach", ownMix: { LSL: 30, VSL: 15, CAL: 30, SAL: 25 } };

/* ---------- pure helpers ---------- */
const TR = (lang, nl, en) => (lang === "nl" ? nl : en);
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const EMPTY_MARKS = ["-", String.fromCharCode(8211), String.fromCharCode(8212)];
const clean = (v) => { const s = v == null ? "" : String(v).trim(); return EMPTY_MARKS.includes(s) ? "" : s; };
const filled = (v) => !!clean(v);
const isOpenCell = (v) => /^open\s*:/i.test(clean(v));
function unitName(u, lang, plural) { const x = UNITS[u] || UNITS.week; const a = x[lang] || x.nl; return plural ? a[1] : a[0]; }
function relTypeOf(key) { return REL_TYPES.find((r) => r.key === key) || REL_TYPES[0]; }
function evlWeeks(ctx) {
  const e = Number(ctx && ctx.ects) === 30 ? 30 : 15;
  if (e === 30) return 20;
  return Number(ctx && ctx.weeks) === 20 ? 20 : 10;
}
function sizeOf(ctx) { const w = evlWeeks(ctx); const e = Number(ctx && ctx.ects) === 30 ? 30 : 15; return SIZES.find((x) => x.ects === e && x.weeks === w) || SIZES[0]; }
function studyPhaseLabel(key, lang) { const p = STUDY_PHASES.find((x) => x.key === key) || STUDY_PHASES[0]; return TR(lang, p.nl, p.en); }
/* roles: all roles mentioned in a cell, in reading order ("studentcoach" is not also "coach") */
function rolePositions(str) {
  let s = String(str || "").toLowerCase();
  const out = [];
  ROLE_ORDER.forEach((k) => {
    let best = -1;
    ROLE_KW[k].forEach((w) => { const i = s.indexOf(w); if (i >= 0 && (best < 0 || i < best)) best = i; });
    if (best >= 0) out.push({ k, i: best });
    if (k === "studentcoach") s = s.replace(/student\s?coach|studentencoach/g, (m) => " ".repeat(m.length));
  });
  return out.sort((a, b) => a.i - b.i);
}
function rolesIn(str) { return rolePositions(str).map((x) => x.k); }
function roleKeyOf(str) { const p = rolePositions(str); return p.length ? p[0].k : null; }
function roleLabel(str, lang) {
  const ks = rolesIn(str);
  if (!ks.length) return clean(str);
  return ks.slice(0, 2).map((k) => { const r = ROLES.find((x) => x.key === k); return TR(lang, r.nl, r.en); }).join(" + ");
}
const hasStore = () => { try { return typeof window !== "undefined" && !!window.storage && typeof window.storage.set === "function"; } catch (e) { return false; } };
const slug = (s) => String(s || "sessie").normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "sessie";
const pad2 = (n) => String(n).padStart(2, "0");
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}_${pad2(d.getHours())}${pad2(d.getMinutes())}`; };
const hhmm = (t) => { const d = new Date(t); return pad2(d.getHours()) + ":" + pad2(d.getMinutes()); };

function normalizeMix(m) {
  const sum = QK.reduce((a, k) => a + (Number(m && m[k]) || 0), 0) || 1;
  const arr = QK.map((k) => ((Number(m && m[k]) || 0) / sum) * 100);
  const r = arr.map(Math.floor);
  let d = 100 - r.reduce((a, b) => a + b, 0);
  const rem = arr.map((x, i) => ({ i, f: x - Math.floor(x) })).sort((a, b) => b.f - a.f);
  for (let k = 0; k < d; k++) r[rem[k % 4].i]++;
  const out = {}; QK.forEach((k, i) => (out[k] = r[i])); return out;
}
function blocks20(mix) {
  const raw = QK.map((k) => mix[k] / 5);
  const base = raw.map(Math.floor);
  let used = base.reduce((a, b) => a + b, 0);
  const rem = raw.map((x, i) => ({ i, f: x - Math.floor(x) })).sort((a, b) => b.f - a.f);
  let need = 20 - used;
  for (let k = 0; k < need; k++) base[rem[k % 4].i]++;
  const cells = [];
  QK.forEach((k, i) => { for (let j = 0; j < base[i]; j++) cells.push(k); });
  return cells.slice(0, 20);
}
function phaseIndexOf(str) {
  if (str == null || str === "") return -1;
  if (typeof str === "number") return Math.max(0, Math.min(5, str - 1));
  const s = String(str).toLowerCase();
  for (let i = 0; i < PHASES.length; i++) {
    const p = PHASES[i];
    if (s.includes(p.key.toLowerCase()) || s.includes(p.nl.toLowerCase()) || s.includes(p.en.toLowerCase())) return i;
  }
  const kw = [
    ["verwacht", "clarify", "expect"],
    ["plan"],
    ["prober", "oefen", "practise", "practice", "try"],
    ["zichtbaar", "visible"],
    ["pas op de plaats", "take stock", "stock", "pauze"],
    ["portfolio", "tentamen", "prepare", "exam"],
  ];
  for (let i = 0; i < kw.length; i++) { if (kw[i].some((w) => s.includes(w))) return i; }
  const m = s.match(/(?:stap|step|fase|phase)\s*([1-6])/) || s.match(/\b([1-6])\b/);
  if (m) return Math.max(0, Math.min(5, parseInt(m[1], 10) - 1));
  return -1;
}
function mixFromWeeks(weeks) {
  const counts = { LSL: 0, VSL: 0, CAL: 0, SAL: 0 }; let total = 0;
  (weeks || []).forEach((w) => QK.forEach((k) => { if (filled(w[k])) { counts[k]++; total++; } }));
  if (!total) return { LSL: 25, VSL: 25, CAL: 25, SAL: 25 };
  return normalizeMix(counts);
}
const ROLE_KEYS = ROLES.map((r) => r.key);
const ROLE_DEFAULT = { expert: 30, coach: 35, studentcoach: 15, examinator: 20 };
function normalizeRoles(obj, def) {
  const src = obj && ROLE_KEYS.every((k) => !isNaN(Number(obj[k]))) ? obj : def;
  const sum = ROLE_KEYS.reduce((a, k) => a + Number(src[k] || 0), 0) || 1;
  const arr = ROLE_KEYS.map((k) => (Number(src[k] || 0) / sum) * 100);
  const r = arr.map(Math.floor); let d = 100 - r.reduce((a, b) => a + b, 0);
  const rem = arr.map((x, i) => ({ i, f: x - Math.floor(x) })).sort((a, b) => b.f - a.f);
  for (let k = 0; k < d; k++) r[rem[k % 4].i]++;
  const o = {}; ROLE_KEYS.forEach((k, i) => (o[k] = r[i])); return o;
}
function rolesFromWeeks(weeks) {
  const counts = { expert: 0, coach: 0, studentcoach: 0, examinator: 0 }; let total = 0;
  (weeks || []).forEach((w) => { rolesIn(w.role).forEach((k) => { counts[k]++; total++; }); });
  if (!total) return { ...ROLE_DEFAULT };
  return normalizeRoles(counts, ROLE_DEFAULT);
}

/* ---------- knowledge: layered cards ---------- */
const CITE_RULE = "CITATIONS: cite ONLY with these exact short references and NEVER any other author, document or year: " + SOURCES.map((s) => "(" + s.ref + ")").join(", ") + ". Cite only when a statement really comes from that source; your own suggestions get no citation. Do NOT invent citations (no Hattie, Biggs, Vygotsky, etc.).";

function workformsLine() {
  return QK.map((k) => `${k}: ${WORKFORMS.filter((w) => w.q === k).map((w) => w.en + " (" + w.ref + ")").join("; ")}`).join("\n");
}
const CARD_CORE = `FONTYS TALENT-ORIENTED EDUCATION (TGO) – CORE
- Aim: professionals who can navigate and flourish (floreren) in changing circumstances, with powerful knowledge (krachtige kennis) and an eagerness to keep learning (Kader TGO, 2026). Three pillars: students develop stuurkracht (making choices, steering their own development, with clear learning outcomes, coaching and a portfolio as structure); they build krachtige kennis together with peers, teachers and the field; they learn in authentic, multidisciplinary environments (Visie TGO, 2026).
- Five principles for learning (uitgangspunten): 1 everyone is challenged to discover and develop their talents; 2 learning takes place in an authentic learning environment as much as possible – authentic professional practice is central; 3 learning is acquiring knowledge and skills, researching and experiencing together – a deliberate mix of online and face-to-face that reinforce each other, in a fixed learning community (vaste leergemeenschap); AI is used consciously, critically and ethically and the student stays responsible for authenticity; 4 students are primarily owners of their learning process – as much influence as possible on where, when, how and what they learn, plus structure fitting their level; 5 studyability (studeerbaarheid) comes first (Kader TGO, 2026).
- EvL (eenheid van leeruitkomsten) = 15 or 30 credits; one EvL per period or semester. Education and part-time programmes may also offer a 15-credit EvL over a semester; part-time 30-credit EvLs may run over a study year. Every programme has at least one facilitated learning route (gefaciliteerde leerroute). Every student has a studentcoach and makes a studieplan per EvL (activities, evidence, guidance), and builds a portfolio to make learning visible and prepare for the exam (tentamen), with freedom to add own evidence next to any mandatory evidence. Programmes record which EvL(s) are at final level; a graduation phase (afstudeerfase) may be used next to propedeuse and postpropedeuse (Kader TGO, 2026).
- Tool convention: 15 credits = a period of about 10 weeks, 30 credits = a semester of about 20 weeks.`;

const CARD_STEPS = `NAVIGATING AND FLOURISHING – SIX STEPS (Handreiking navigeren en floreren, 2026; Navigeren door je leerproces, 2025)
Iterative, not linear; students go through the steps several times. Feedback, appraisal and evaluation (feedback, waarderen, evalueren) support the whole process.
1 Verwachtingen verhelderen (clarify expectations): calibrate the expected level with colleagues; discuss example material or anchor portfolios; make success criteria and the VRAAKT criteria explicit; say which evidence is proposed or mandatory and which evidence needs an appraisal (waardering), by whom.
2 Plannen maken (make plans): a feasible studieplan; the studentcoach sets it with the student (in week 3, in MyCoach) (Studieplan-format, 2026); in a facilitated route the agreements are in principle already in the design; agree moments of contact, collaboration and (peer) feedback; a balance between group work and individual work at EvL level.
3 Proberen, oefenen en leren (try, practise & learn): follow development, feedback questions, instruction where needed; discuss AI use – the student must do the 'work of learning'; recognise individual input in group work; knowledge tests (kennistoetsen) where useful.
4 Het geleerde zichtbaar maken (make learning visible): evidence in the development portfolio; appraise evidence in relation to the EvL (mandatory evidence: examiner with an assessment scale; other evidence: at least an explanation); verify authenticity through ongoing dialogue (nabijheid).
5 Pas op de plaats maken (take stock): look at the whole picture with the student – no appraisal or grading of the portfolio at that moment; adjust the studieplan.
6 Portfolio klaarmaken voor tentamen (prepare the assessment portfolio for the exam): the student selects evidence with a justification and a declaration of authenticity; the teacher takes a reserved role and helps on request.
Flourishing (floreren) is the second, equal perspective: self-knowledge, motivation, meaning, connectedness, self-confidence, resilience – e.g. recovery moments in planning, a climate where mistakes are normal, noticing when a student gets stuck and referring on.
Evidence comes in four kinds (4 P's): product, performance, practice (acting in an authentic environment), process.`;

const CARD_ROLES = `ROLES (Kader Studentcoaching, 2025; Kader Toetskwaliteit, 2026)
- Docent(team): feeds students with expertise and coaches them on navigating the learning process, demonstrating the outcomes, the studieplan, working in a group and professional development; gives learning and performance feedback, appraises, evaluates and calibrates. In this tool the two sides are shown as "Docent · expert" and "Docent · coach".
- Studentcoach: first point of contact; coaches on flourishing, personal and professional identity and the study career; sets the studieplan with the student in MyCoach and monitors progress; refers on within the support chain (begeleidingsketen).
- Examinator: appraises mandatory evidence (always, with an assessment scale) and other evidence where agreed; examiners take and justify the exam decision on the assessment portfolio together.
- Field supervisors (begeleiders in het werkveld) guide, give feedback and appraise according to calibration agreements; they are examiners only when appointed by the examination board. Students give and receive (peer) feedback and are never examiners.`;

const CARD_BLEND = () => `FOUR-QUADRANT BLEND (Chaeruman et al., 2018) – a thinking aid, not a rule
- LSL Live Synchronous: same time and place, face-to-face (lecture, discussion, workshop, lab practice, field trip). VSL Virtual Synchronous: same time, different place (audio, video or web conference, virtual class, webinar). CAL Collaborative Asynchronous: any time and place, with others (discussion forum, online assignment, group research or project). SAL Self-directed Asynchronous: any time and place, own pace and control (reading, watching, listening, online study, simulation, drill and practice, quiz, journal or blog).
- Decision aid: does the outcome need real, direct experience? Then LSL. If not: does it need active participation or role-play? Then VSL. Otherwise asynchronous (SAL or CAL). Remember, understand and analyse lean asynchronous; apply, evaluate and create lean synchronous. Limits: developed in an Indonesian context (SPADA), looks only at time and place, at activity or course level – weigh it together with TGO aims such as the fixed learning community, authenticity and studyability.
- TGO is blended: learning offline and online, synchronous and asynchronous, alone and together, @home, @work and @Fontys, with students choosing what, where, how, with whom and at what pace (TGO is blended onderwijs, 2024).
- WORK FORMS to ground activities in (always add the short reference in brackets). The Fontys Blended (2021) forms were written for live online sessions; the CAL items are their group-production part, followed by a live discussion:
${workformsLine()}`;

const TOPIC_CARDS = {
  assess: `ASSESSMENT IN TGO (Kader Toetskwaliteit, 2026; Beoordelingsschalen TGO, 2025; Handreiking Kalibreren, 2025)
- Assessment (toetsing) = feedback, appraisal and evaluation during learning PLUS the exam process (tentaminering). The EvL is leading.
- Evidence: mandatory evidence (verplicht bewijsmateriaal) is fixed per EvL; proposed evidence (voorgesteld bewijsmateriaal) per set of education activities; students may bring their own evidence, recorded in the studieplan. Mandatory evidence is always appraised by an examiner using an assessment scale. The programme records which appraisals are collected and from which perspectives (teachers, field supervisors, coaches, experts, examiners). Appraisals must show the individual student's level, also in group work.
- Evaluation takes place at a take-stock moment (pas op de plaats): insight into progress, NO assessment scale.
- Exam (tentamen): one per EvL, a portfolio assessment of the assessment portfolio. Examiners do not re-appraise appraised evidence; they weigh the quality, coherence and justification of the whole (aggregation) and reach one joint decision; credits are awarded per EvL. NO weighting of evidence; no single piece of evidence is decisive, except mandatory evidence.
- Scales: exam – Boven-Op-Onder Niveau or a five-point scale; evidence – those, pass/fail (behaald/niet behaald) or a grade (Beoordelingsschalen TGO, 2025).
- VRAAKT criteria for the assessment portfolio (Variatie, Relevantie, Authenticiteit, Actualiteit, Kwaliteit, Toegankelijkheid), specified per EvL; older documents (the 2025 student guide, the Fraudebeleid) write VRAAKKT, which adds Kwantiteit.
- Knowledge tests are taken digitally at a Fontys location, under controlled conditions where needed. From 2027 the assessment portfolio is submitted at one of the submission moments (inlevermomenten) in the Fontys year calendar.
- Calibration, tuning and evaluation (kalibreren, afstemmen, evalueren) at (re)design of the EvL, at its start, when clarifying expectations with students, during the EvL, before the exam, and when evaluating and adjusting (the EvL as a whole at least yearly); the programme makes its own agreements on these; anchor portfolios are recommended (Handreiking Kalibreren, 2025).
- An EvL can have its own success criteria (possibly in a rubric) that make explicit when the outcomes are demonstrated – different from the TGO success criteria for programmes.`,
  coach: `STUDENT COACHING AND THE STUDIEPLAN (Kader Studentcoaching, 2025; Studieplan-format, 2026)
- Support chain (begeleidingsketen): student – teaching team – studentcoach – the institute's support team – Fontys student services (student dean, psychologist, study choice adviser, confidential adviser) – external care; student buddies too.
- The student is proactive, names coaching needs and sets and adjusts the personal learning route in MyCoach.
- Studieplan options: 1 follow the facilitated learning route; 2 follow it partly; 3 follow none of the offered activities. For options 2 and 3 the student describes activities, (mandatory) evidence, places to learn, people, feedback and appraisal moments, and the VRAAKT criteria. Set with the studentcoach in week 3, uploaded in MyCoach, adjusted with the teaching team after major changes, within reasonable limits of feasibility; the team checks fit with the outcomes and variety in appraisals.
- When a student deviates from the facilitated route, the teaching team safeguards constructive alignment and feasibility (Handreiking navigeren en floreren, 2026).`,
  integrity: `AI, AUTHENTICITY AND FRAUD PREVENTION (Fraudebeleid, 2025; Kader Toetskwaliteit, 2026; Handreiking navigeren en floreren, 2026)
- Focus on prevention during learning and assessment. The student owns the learning process and is responsible for the authenticity of the evidence; the programme helps students to work without fraud.
- Authenticity = transparency and traceability of how the evidence came about, so it can be established that the student shows the required knowledge and skills.
- AI detectors are not adequate and Fontys does not use them; plagiarism scanners are no longer enough as the only check. Students learn to refer correctly to sources and tools, including generative AI; the programme's assessment policy records how generative AI may be used in (mandatory) evidence.
- Proximity (nabijheid): teachers deliberately follow how evidence comes about – looking along, asking questions, inviting students to explain choices – so material is produced within the programme's sight; tools such as AI are used transparently.
- Students add a signed declaration of authenticity to the assessment portfolio. If there is doubt, examiners can hold an additional interview under the OER; for material created largely outside the programme's sight a criterion-based interview (CGI) can be used.`,
  blended: `BLENDED OPPORTUNITIES PER PRINCIPLE (TGO is blended onderwijs, 2024 – written before the 2026 frameworks, some terms are older)
- Talents: a broad range of work forms and sources; low-threshold feedback.
- Authentic environment: a balanced mix of @home, @work and @Fontys; (multidisciplinary) collaboration with field partners, also hybrid; bringing workplace practice and expert feedback into the course.
- Learning together: working together asynchronously and live at a distance; making thinking and collaboration visible.
- Ownership: time- and place-independent theory; students find their own balance between online and on-campus activities.
- Studyability: flexibility in time, place and pace to spread the workload; better access for students with a disability.
- Online work forms (Fontys Blended, 2021): after preparation, do not repeat the content in the session but start straight with a processing task; many forms combine a short task in breakout groups with a plenary follow-up.`,
  success: `TGO SUCCESS CRITERIA FOR PROGRAMMES (Succescriteria TGO, 2026) – "where does your programme stand on the way to TGO?"
1 Design based on learning outcomes: from the (national) programme profile, with the field; EvLs of 15 or 30 credits stating what students must know, be able to do and show at the end.
2 Organising education: at least one facilitated learning route; room to learn in ways that fit students' talents, pace and ambitions.
3 Integrating theory, practice and research: with the field, multidisciplinary where possible, with external partners, so krachtige kennis is developed, applied, questioned and deepened.
4 Stuurkracht and development: education, guidance and assessment let students take ownership and make development visible with portfolios with room for own evidence, feedback, reflection and coaching.
5 Sustainable and studyable within frameworks: one shared Fontys education logistics and education model; timely guidance and support; sustainable, studyable, feasible and affordable.`,
  minor: `FREE CHOICE SPACE (Kader vrije keuzeruimte, 2026): bachelor programmes have 30 credits of free choice space in the postpropaedeutic phase, filled with a minor inside or outside Fontys (no content relation required; an external or tailor-made minor needs prior permission of the examination board); a programme may add at most 30 credits of extra choice space with one 30-credit or two 15-credit freely chosen EvLs.`,
};
const TOPIC_KW = {
  assess: /toets|tentamen|bewijs|portfolio|waarder|beoordel|rubric|examinat|kalibr|vraakk?t|cijfer|assess|exam\b|exams|evidence|grad(e|ing)|calibrat|summati|formati|weging/i,
  coach: /coach|studieplan|begeleid|mycoach|leerroute|floreren|welzijn|studeerbaar|stuurkracht|regie|keuzevrijheid|study plan|flourish|wellbeing|mentor|ownership|studyab/i,
  integrity: /\bai\b|chatgpt|genai|copilot|fraude|fraud|plagia|authentiek bewijs|authenticit|detector/i,
  blended: /hybride|hybrid|@home|@work|leeromgeving|learning environment/i,
  success: /succescriteri|success criteri/i,
  minor: /\bminor|keuzeruimte|elective/i,
};
function topicsFor(s, explicit, text) {
  const set = new Set(explicit || []);
  const t = [text || "", s && s.ctx ? [s.ctx.relDesc, s.ctx.constraints, s.ctx.issues].join(" ") : ""].join(" ");
  Object.keys(TOPIC_KW).forEach((k) => { if (TOPIC_KW[k].test(t)) set.add(k); });
  if (s && s.mode === "related" && s.relType === "assessment") set.add("assess");
  if (s && s.mode === "related" && s.relType === "coaching") set.add("coach");
  return Object.keys(TOPIC_CARDS).filter((k) => set.has(k));
}
function kbString(topics) {
  return ["KNOWLEDGE BASE (Fontys frameworks and sources – orientation for your thinking, not rules to impose; where the frameworks leave room, the choice is the team's):",
    CARD_CORE, CARD_STEPS, CARD_ROLES, CARD_BLEND(),
    ...(topics || []).map((k) => TOPIC_CARDS[k]).filter(Boolean),
    "SCOPE OF THIS TOOL: the core is (re)designing an EvL as a blended week plan. Related design questions are welcome too – e.g. a single lesson or workshop, assessment and feedback, a project week or a coaching trajectory. Use the quadrants, steps and roles where they help; do not force them.",
  ].join("\n\n");
}

/* ---------- AI plumbing ---------- */
async function callClaude(system, messages, maxTokens = 1200) {
  if (isServerHost()) return callRelay(system, messages, maxTokens);
  if (isPublishedHost()) return callSample(system, messages);
  let res;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages }),
    });
  } catch (e) { const err = new Error("network"); err.kind = "offline"; throw err; }
  if (!res.ok) {
    const err = new Error("API " + res.status); err.status = res.status;
    err.kind = res.status === 401 || res.status === 403 ? "signin" : res.status === 429 ? "limit" : res.status >= 500 ? "busy" : "error";
    throw err;
  }
  const data = await res.json();
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
  if (!text.trim()) { const err = new Error("empty"); err.kind = "error"; throw err; }
  return text;
}
function repairJSON(s) {
  let out = "", inStr = false, esc = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (esc) { out += ch; esc = false; continue; }
      if (ch === "\\") { out += ch; esc = true; continue; }
      if (ch === '"') { inStr = false; out += ch; continue; }
      if (ch === "\n") { out += "\\n"; continue; }
      if (ch === "\r") continue;
      if (ch === "\t") { out += "\\t"; continue; }
      out += ch;
    } else {
      if (ch === '"') inStr = true;
      out += ch;
    }
  }
  return out;
}
function extractJSON(text) {
  let s = String(text || "");
  const fence = s.match(/```json\s*([\s\S]*?)```/i) || s.match(/```\s*([\s\S]*?)```/i);
  if (fence) s = fence[1];
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a >= 0 && b > a) s = s.slice(a, b + 1);
  try { return JSON.parse(s); } catch (e) { return JSON.parse(repairJSON(s)); }
}
function fallbackReply(text) {
  const t = String(text || "");
  const m = t.match(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (m) { try { return JSON.parse('"' + m[1].replace(/\n/g, "\\n") + '"'); } catch (e) { return m[1].replace(/\\n/g, "\n"); } }
  const s = t.replace(/```[a-z]*\s*[\s\S]*?```/gi, "").trim();
  return s || t.trim();
}
function parseCoach(txt, phase) {
  let j = null;
  try { j = extractJSON(txt); } catch (e) { j = null; }
  if (!j || typeof j !== "object" || Array.isArray(j)) return { reply: fallbackReply(txt), notes: [], options: [], docSummary: "" };
  const reply = String(j.reply || j.message || j.text || "").trim() || fallbackReply(txt);
  const notes = (Array.isArray(j.notes) ? j.notes : []).filter((n) => n && n.text && String(n.text).trim()).slice(0, 4).map((n) => {
    let type = ["decision", "question", "idea", "fact"].includes(n.type) ? n.type : "idea";
    const field = FACT_FIELDS[n.field] ? n.field : null;
    if (type === "fact" && !field) type = "idea";
    return { id: uid(), type, field, text: String(n.text).trim().slice(0, 240) };
  });
  const options = phase === "refine" ? (Array.isArray(j.options) ? j.options : []).filter((o) => o && o.title).slice(0, 3).map((o) => ({
    id: uid(), title: String(o.title).slice(0, 120), why: String(o.why || o.description || ""),
    updates: (Array.isArray(o.weekUpdates) ? o.weekUpdates : Array.isArray(o.updates) ? o.updates : []).filter((u) => u && u.week != null && !isNaN(Number(u.week))),
  })) : [];
  return { reply, notes, options, docSummary: j.docSummary ? String(j.docSummary).trim() : "" };
}

function modeLine(mode, relType, relDesc) {
  if (mode === "existing") return "Improve an existing EvL (unit of learning outcomes).";
  if (mode === "new") return "Design a new EvL (unit of learning outcomes).";
  const r = relTypeOf(relType);
  return "Related design question – " + r.en + (relDesc && relDesc.trim() ? ": " + relDesc.trim() : "") + ".";
}
function ctxLines(ctx, mode) {
  const L = [];
  const add = (label, v) => { if (v && String(v).trim()) L.push(label + ": " + String(v).trim()); };
  add("Programme", ctx.programme); add("Name", ctx.name);
  if (mode !== "related") L.push("Study phase: " + studyPhaseLabel(ctx.phase, "en") + " | Size: " + (Number(ctx.ects) === 30 ? 30 : 15) + " credits over " + evlWeeks(ctx) + " weeks");
  add("Intended learning outcomes / goals", ctx.outcomes); add("Topics / themes / knowledge areas", ctx.topics);
  add("Relation to other units (before/after)", ctx.relation); add("Students & prior knowledge", ctx.prior);
  add("Professional practice / field / partners", ctx.practice); add("Requirements / constraints", ctx.constraints);
  if (mode === "existing") {
    add("Current structure", ctx.currentStructure);
    const cq = normalizeMix(ctx.cq);
    L.push(`Current quadrant split (user's estimate): LSL ${cq.LSL}% VSL ${cq.VSL}% CAL ${cq.CAL}% SAL ${cq.SAL}%`);
    add("Materials & tools", ctx.materials); add("Strengths, bottlenecks & improvement wishes", ctx.issues);
  }
  return L;
}
function compassString(c) {
  const sec = (title, arr) => title + (arr && arr.length ? "\n" + arr.map((x) => "- " + x.text).join("\n") : " (none yet)");
  return [
    sec("DECISIONS (made by the user – honour these):", c.decisions),
    sec("OPEN QUESTIONS (not decided yet – do not decide these for the user):", c.questions),
    sec("IDEAS (possibilities the user parked – not decisions):", c.ideas),
  ].join("\n");
}
function sketchString(d) {
  if (!d || !d.weeks || !d.weeks.length) return "CURRENT SKETCH: none yet.";
  const u = unitName(d.unit, "en", false);
  const mix = mixFromWeeks(d.weeks);
  const lines = d.weeks.map((w) => `${u} ${w.week} [${w.status === "chosen" ? "CHOSEN" : "suggestion"}] ${clean(w.theme) || "-"} | LSL: ${clean(w.LSL) || "-"} | VSL: ${clean(w.VSL) || "-"} | CAL: ${clean(w.CAL) || "-"} | SAL: ${clean(w.SAL) || "-"} | step: ${clean(w.phase) || "-"} | role: ${roleLabel(w.role, "en") || "-"} | feedback & appraisal: ${clean(w.assessment) || "-"} | practice: ${clean(w.practice) || "-"}`);
  return `CURRENT SKETCH (${d.count} ${unitName(d.unit, "en", true)}; share of activities per quadrant: ${QK.map((k) => k + " " + mix[k] + "%").join(", ")}):\n` + lines.join("\n");
}
function buildContext(s) {
  const L = ["MODE: " + modeLine(s.mode, s.relType, s.ctx.relDesc)];
  const c = ctxLines(s.ctx, s.mode);
  if (c.length) L.push(...c); else L.push("(No basic information filled in yet.)");
  if (s.priorNotes && s.priorNotes.trim()) L.push("NOTES FROM AN EARLIER EXPLORATION (e.g. ChatGPT or colleagues), pasted by the user:\n" + s.priorNotes.trim().slice(0, 5000));
  if (s.ctx.docSummary) L.push("SUMMARY OF THE USER'S UPLOADED DOCUMENTS: " + s.ctx.docSummary);
  L.push(compassString(s.compass));
  if (s.design) L.push(sketchString(s.design));
  return L.join("\n");
}
function transcript(chat, max = 3500) {
  const parts = [];
  (chat || []).filter((m) => !m.local && (m.role === "user" || m.role === "assistant")).forEach((m) => parts.push((m.role === "user" ? "User: " : "Coach: ") + String(m.prompt || m.text || "").replace(/\s+/g, " ").trim()));
  let s = parts.join("\n");
  if (s.length > max) s = "…" + s.slice(s.length - max);
  return s;
}
function recentUserText(chat, n = 2) {
  return (chat || []).filter((m) => m.role === "user" && !m.local).slice(-n).map((m) => String(m.prompt || m.text || "")).join(" ");
}
function lastUserTopics(chat) {
  for (let i = (chat || []).length - 1; i >= 0; i--) { const m = chat[i]; if (m.role === "user" && !m.local) return Array.isArray(m.topics) ? m.topics : []; }
  return [];
}

const COACH_CORE = (lang) => `You are the Fontys TGO Designcoach – a sparring partner for teachers and students who design talent-oriented education (Talentgericht Onderwijs, TGO) at Fontys University of Applied Sciences.

YOUR STANCE
- You help the user think about their design; you do not design for them. The user is the designer and makes every decision.
- You are a conversation partner, a source of inspiration and a critical friend – not an authority with all the answers, not a complete repository of information. There is no single correct design.
- Respect the user's professional expertise. Build on their ideas; do not take over.

HOW YOU COACH (every turn)
- React to what the user actually said and build on earlier answers and decisions.
- Ask at most two questions, and make them specific. Often one good question is enough.
- Do not simply agree. Where useful, challenge an assumption constructively ("Have you considered…?", "What would happen if…?", "Another way of looking at this…").
- Point out gaps or tensions, e.g. between learning outcomes, activities and evidence; between ambition and workload; between student ownership and structure.
- Offer alternatives as possibilities with their trade-offs – never as the answer.
- Help the user connect decisions: how a choice about, say, evidence affects the blend, the rhythm, workload or student ownership. Invite them to revisit an earlier choice when new information changes the picture.
- Do not steer towards your own preferred design. When the user has made a choice, respect it and help them make it work (you may name a risk once). When asked for your view, give it briefly, label it as your view, and hand the decision back.
- If information is missing, ask for it instead of assuming.
- Keep it short and plain: normally 50–120 words, short paragraphs, at most a short list, no headings. Offer to go deeper rather than giving everything at once.
- Do not write a complete week plan in the conversation; the user decides when to make a sketch with the tool.

FONTYS FRAMEWORKS AND TERMS
- Make clear what kind of statement you make: a Fontys agreement (name the framework), design space the team fills in itself, or your own suggestion ("One possibility…", "A suggestion:"). Never present a suggestion as a rule or a fact. Much is left to the programme (e.g. which evidence is mandatory, which scale, how many take-stock moments): treat those as the team's choices.
- Use the current TGO terms from the knowledge base. Never frame TGO assessment as formative versus summative, and never suggest weighting or averaging evidence into a final mark: TGO has feedback, appraisal and evaluation during learning and one exam per EvL, a holistic decision on the assessment portfolio (evidence may be appraised on a scale, sometimes a grade, but is not weighted). If the user uses older terms, connect them kindly to the current ones without lecturing.
- If something is not in the knowledge base, say so and suggest checking the OER, the programme's assessment policy or the examination board, or asking Fontys Onderwijs & Onderzoek (${CONTACT}). Never invent rules, numbers or dates.
- Language: ${lang === "nl" ? "Dutch (informal 'je/jij', business-like and warm). Use the Dutch TGO terms as they are (EvL, studieplan, gefaciliteerde leerroute, bewijsmateriaal, waarderen, pas op de plaats, tentamen, examinator, studentcoach)." : "English (business-like and warm). Translate TGO terms and add the Dutch term in brackets the first time when it helps, e.g. take stock (pas op de plaats)."} Use full terms rather than abbreviations (you may add an abbreviation in brackets).`;

const PHASE_TXT = {
  explore: "EXPLORE – the user is thinking the design question through. Help them clarify intentions, learning outcomes (what students must know, be able to do and show), students, professional practice, evidence, constraints and the intended blend. If they ask you for a complete plan, explain that they can make a sketch with the 'Make a first sketch' button whenever they feel ready, and ask whether something should be clarified first.",
  refine: "REFINE – there is a sketch (see CURRENT SKETCH). Help the user examine, question and improve it. Units marked CHOSEN are the user's decisions: do not change them unless the user explicitly asks about them.",
  wrap: "WRAP-UP – the user is finishing this session.",
};
const NOTES_RULE = `"notes": 0-3 short items (max 15 words each) the user may want to keep in their design compass – [] if nothing is worth noting. type "question" = an open question worth parking; "idea" = a possibility that came up; "decision" = ONLY when the user explicitly stated a choice in their last message; "fact" = concrete information the USER gave that belongs in their basic information (then add "field": one of outcomes, topics, students, practice, constraints). Never put your own suggestions in "decision" or "fact". Do not repeat items that are already in the compass. These are suggestions – the user decides whether to keep them.`;
const STEP_KEYS = PHASES.map((p) => p.key).join(" | ");
const ROLE_VALUES = "Docent · expert | Docent · coach | Studentcoach | Examinator (combine two with \"; \" when needed)";
const FORMAT_EXPLORE = `Respond with ONLY a JSON object – no markdown, no code fences:
{"reply":"<your turn as plain text; separate short paragraphs with \\n\\n>","notes":[{"type":"question|idea|decision|fact","field":"<only for fact>","text":"..."}]}
${NOTES_RULE}`;
const FORMAT_REFINE = `Respond with ONLY a JSON object – no markdown, no code fences:
{"reply":"<your turn as plain text, max ~100 words; separate short paragraphs with \\n\\n>","notes":[{"type":"question|idea|decision|fact","field":"<only for fact>","text":"..."}],"options":[{"title":"<max 8 words>","why":"<max 35 words: what it changes and the trade-off>","weekUpdates":[{"week":1,"LSL":"<new text>"}]}]}
"options": 0-3 concrete possibilities the user can choose to apply to the sketch – [] when no change to the sketch is relevant. You never apply anything yourself. weekUpdates only for the units and fields that change (fields: theme, LSL, VSL, CAL, SAL, phase, role, assessment, practice); use "-" to empty a cell. Keep cells <= ~14 words (up to ~30 when the user asks to work out one unit in detail). Ground activities in the listed work forms with short references. "phase" must be one of: ${STEP_KEYS}. "role" must be: ${ROLE_VALUES}. "assessment" holds feedback, appraisal (waarderen), evaluation and exam moments in TGO terms – never formative/summative or weighting. Do not change units marked CHOSEN unless the user asks about them; if an option touches a chosen unit, say so in "why".
${NOTES_RULE}`;

function coachSystem(lang, s, phase, topics) {
  return [COACH_CORE(lang), "", kbString(topics), "", CITE_RULE, "", "CURRENT PHASE: " + (PHASE_TXT[phase] || PHASE_TXT.explore), "", "WHAT WE KNOW SO FAR:", buildContext(s)].join("\n");
}
function sketchSystem(s) {
  const topics = s.mode === "related" ? topicsFor(s, [], recentUserText(s.chat, 4)) : topicsFor(s, ["assess", "coach"], recentUserText(s.chat, 4));
  return `You are the Fontys TGO Designcoach, preparing a FIRST SKETCH that the user will examine, edit and decide on. The sketch is a starting point for the user's thinking – the user remains the designer. ${CITE_RULE}\n\n${kbString(topics)}\n\nWHAT WE KNOW SO FAR:\n${buildContext({ ...s, design: null })}\n\nCONVERSATION SO FAR (excerpt):\n${transcript(s.chat) || "(no conversation yet)"}`;
}
function assistantContent(m) {
  let c = String(m.text || "");
  if (m.options && m.options.length) c += "\n[Options offered: " + m.options.map((o) => o.title + (o.applied ? " (applied by the user)" : o.dismissed ? " (not chosen)" : "")).join("; ") + "]";
  return c;
}
function toApiMessages(chat, phase, extra) {
  const out = [];
  (chat || []).filter((m) => !m.local && (m.role === "user" || m.role === "assistant")).slice(-16).forEach((m) => {
    const content = m.role === "user" ? String(m.prompt || m.text || "") : assistantContent(m);
    if (!content.trim()) return;
    if (out.length && out[out.length - 1].role === m.role) out[out.length - 1].content += "\n\n" + content;
    else out.push({ role: m.role, content });
  });
  if (extra) {
    if (out.length && out[out.length - 1].role === "user") out[out.length - 1].content += "\n\n" + extra;
    else out.push({ role: "user", content: extra });
  }
  if (!out.length || out[0].role !== "user") out.unshift({ role: "user", content: "(Start of the session.)" });
  if (out[out.length - 1].role !== "user") out.push({ role: "user", content: "(Please continue.)" });
  out[out.length - 1].content += "\n\n" + (phase === "refine" ? FORMAT_REFINE : FORMAT_EXPLORE);
  return out;
}
function metaPrompt(s, count, unitKey, own, lang) {
  return `Task: propose the design intent for a FIRST SKETCH of ${count} ${unitName(unitKey, "en", true)}. It is a starting point for the user's thinking, not a final design.
Honour every DECISION in the design compass exactly. Where there are OPEN QUESTIONS, keep options open instead of deciding for the user.
${own ? `The user set the quadrant emphasis themselves: LSL ${own.LSL}%, VSL ${own.VSL}%, CAL ${own.CAL}%, SAL ${own.SAL}%. Use exactly these values.` : "Propose a quadrant emphasis that fits the learning outcomes, students, practice and constraints."}
${s.files.length ? "Use the attached document(s) as additional context." : ""}
Write "summary" and "balance" in ${lang === "nl" ? "Dutch" : "English"}.
Return ONLY JSON (no markdown), shape:
{"summary":"2-3 sentences: what this design is about, in the user's own terms","quadrants":{"LSL":0,"VSL":0,"CAL":0,"SAL":0},"balance":"1-2 sentences: the reasoning behind this balance, phrased as a suggestion to discuss"}`;
}
function weeksPrompt(s, nums, count, unitKey, wmix, summary, chosenWeeks, lang) {
  const u = unitName(unitKey, "en", false).toLowerCase(); const us = unitName(unitKey, "en", true);
  const targetLine = QK.map((k) => `${k} ${wmix[k]}%`).join(", ");
  const isEvL = s.mode !== "related" && unitKey === "week";
  const chosenTxt = chosenWeeks.length ? `\nUnits the user already CHOSE (keep them as they are; make the new units fit around them):\n` + chosenWeeks.map((w) => `${u} ${w.week}: ${clean(w.theme)} | LSL: ${clean(w.LSL) || "-"} | VSL: ${clean(w.VSL) || "-"} | CAL: ${clean(w.CAL) || "-"} | SAL: ${clean(w.SAL) || "-"}`).join("\n") : "";
  const anchors = isEvL ? `
TGO anchors for an EvL (use them as a backbone unless the user decided otherwise): early weeks – clarify expectations (succescriteria, example material, which evidence is proposed or mandatory); week 3 – students set their studieplan with the studentcoach (MyCoach); middle – practise and collect evidence, with feedback (also from peers) and appraisals from different perspectives (teachers, field supervisors, coaches, experts, examiners); at least one take-stock moment (pas op de plaats) before the end – evaluation without an assessment scale; final week(s) – students select and submit their assessment portfolio for the exam (tentamen; from 2027 at one of the Fontys submission moments). Mandatory evidence is appraised by an examiner with an assessment scale. Never use formative/summative labels or weighting of evidence.` : "";
  return `Create sketch entries for ${u} ${nums.join(", ")} of a ${count}-${u} design.
Aggregate quadrant emphasis over the whole design: ${targetLine}. Distribute concrete activities so busier quadrants appear more often; NOT every quadrant needs an activity in every ${u}.
${count >= 6 ? `Move broadly through the six learning-process steps across ${us} 1-${count} (early: clarify expectations / make plans; middle: try, practise & learn / make learning visible; later: take stock / prepare portfolio) – steps can recur.` : "Use only the learning-process steps that fit this short structure."}${anchors}
Honour the user's DECISIONS. Where an OPEN QUESTION affects a cell, you may write "Open: <the choice to make>" instead of deciding for the user.${chosenTxt}
Ground each activity in the listed work forms and add the short reference in brackets, e.g. (Yee, 2024) or (Fontys Blended, 2021). ${CITE_RULE} Keep each cell <= ~14 words. Use "" for an empty quadrant.
Write all text values in ${lang === "nl" ? "Dutch (with the Dutch TGO terms)" : "English"}, but keep "phase" as one of the English step names below and "role" as one of the role values below.
Return ONLY JSON: {"weeks":[{"week":1,"theme":"...","LSL":"...","VSL":"...","CAL":"...","SAL":"...","phase":"<one of: ${STEP_KEYS}>","role":"<${ROLE_VALUES}>","assessment":"<feedback, appraisal, evaluation or exam moment>","practice":"..."}]}
(The key "week" holds the number of the ${u}.)

DESIGN SUMMARY: ${summary || "-"}
TOPICS: ${s.ctx.topics || "-"}`;
}

function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}
function fileBlocks(files) {
  const blocks = [];
  (files || []).forEach((f) => {
    if (f.kind === "pdf" && f.b64) blocks.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: f.b64 } });
    else if (f.kind === "image" && f.b64) blocks.push({ type: "image", source: { type: "base64", media_type: f.mime, data: f.b64 } });
    else if (f.kind === "text" && f.text) blocks.push({ type: "text", text: `Uploaded document "${f.name}":\n${f.text}` });
  });
  return blocks;
}
/* offline fallback – built from the source work forms and the TGO anchors, without the user's context */
const LOCAL_ASSESS = {
  nl: [
    "Succescriteria en voorbeeldmateriaal bespreken",
    "Studieplan vaststellen met studentcoach (MyCoach)",
    "Peerfeedback op een tussenproduct",
    "Bewijsmateriaal laten waarderen (docent of werkveld)",
    "Pas op de plaats: evaluatie zonder beoordelingsschaal",
    "Assessmentportfolio samenstellen en inleveren",
  ],
  en: [
    "Discuss success criteria and example material",
    "Set the study plan with the student coach (MyCoach)",
    "Peer feedback on an interim product",
    "Have evidence appraised (teacher or field)",
    "Take stock: evaluation without an assessment scale",
    "Compile and submit the assessment portfolio",
  ],
};
const LOCAL_ASSESS_GENERIC = {
  nl: ["Verwachtingen en succescriteria bespreken", "Feedback op het plan van aanpak", "Peerfeedback op een tussenproduct", "Feedback of waardering op bewijsmateriaal", "Pas op de plaats: waar sta ik?", "Bewijsmateriaal kiezen voor het portfolio"],
  en: ["Discuss expectations and success criteria", "Feedback on the plan", "Peer feedback on an interim product", "Feedback or appraisal on evidence", "Take stock: where do I stand?", "Choose evidence for the portfolio"],
};
const LOCAL_ROLE = ["Docent · expert", "Studentcoach", "Docent · expert", "Docent · expert", "Docent · coach", "Examinator"];
const LOCAL_ROLE_GENERIC = ["Docent · expert", "Docent · coach", "Docent · expert", "Docent · expert", "Docent · coach", "Docent · coach"];
function localWeeksFor(s, wmix, nums, count, lang) {
  const themes = (s.ctx.topics || "").split(/[\n;,]+/).map((x) => x.trim()).filter(Boolean);
  const sorted = [...QK].sort((a, b) => wmix[b] - wmix[a]);
  const isEvL = s.mode !== "related";
  const L = lang === "nl" ? "nl" : "en";
  const prac = lang === "nl"
    ? ["Authentieke casus uit het werkveld", "Gastexpert (online)", "Praktijkopdracht van opdrachtgever", "Bedrijfsbezoek of veldwerk", "Simulatie van een beroepstaak", "Feedback van begeleider in het werkveld"]
    : ["Authentic case from practice", "Guest expert (online)", "Real client assignment", "Company visit or field work", "Simulation of a professional task", "Feedback from a field supervisor"];
  return nums.map((w) => {
    const chosen = [sorted[0], sorted[1]];
    const third = w % 2 === 0 ? sorted[2] : sorted[3];
    if (wmix[third] > 0 && chosen.indexOf(third) < 0) chosen.push(third);
    let pi = Math.min(5, Math.floor((w - 1) * 6 / count));
    if (isEvL && count >= 6 && w === 3) pi = 1;
    if (isEvL && count >= 6 && w === count) pi = 5;
    let role, assessment;
    if (!isEvL) { role = LOCAL_ROLE_GENERIC[pi]; assessment = LOCAL_ASSESS_GENERIC[L][pi]; }
    else if (pi === 1 && w !== 3) { role = "Docent · coach"; assessment = LOCAL_ASSESS_GENERIC[L][1]; }
    else if (pi === 5 && w !== count) { role = "Docent · coach"; assessment = LOCAL_ASSESS_GENERIC[L][5]; }
    else { role = pi === 2 && w % 2 === 0 ? "Docent · coach" : LOCAL_ROLE[pi]; assessment = LOCAL_ASSESS[L][pi]; }
    const row = { week: w, theme: themes.length ? themes[(w - 1) % themes.length] : TR(lang, "Thema ", "Theme ") + w, LSL: "", VSL: "", CAL: "", SAL: "", phase: PHASES[pi].key, role, assessment, practice: prac[(w - 1) % prac.length], status: "suggestion" };
    chosen.forEach((k, ix) => { const list = WORKFORMS.filter((x) => x.q === k); const wf = list[(w - 1 + ix) % list.length]; row[k] = `${wf[lang]} (${wf.ref})`; });
    return row;
  });
}

/* ---------- runtime: Fontys web version, classic chat artifact or published artifact page ----------
   Fontys web version (server mode): the page posts to its own server (/api/coach), which holds the
   key in .env and talks to the Fontys AI gateway; local fonts and PDF reader, browser autosave.
   Classic (claude.ai chat): fetch to the Messages API, window.storage, link downloads.
   Published page: window.claude.use("sample") for Claude (the viewer's own account),
   use("downloads") for files, browser storage for autosave, pdf.js for PDF text. */
const RT = { kind: "classic", sample: null, downloads: null, images: null, ready: false };
let rtPromise = null;
function serverCfg() { try { return (typeof window !== "undefined" && window.TGO_DC_SERVER) || null; } catch (e) { return null; } }
function isServerHost() { return !!serverCfg(); }
function isPublishedHost() { try { return !isServerHost() && typeof window !== "undefined" && !!window.claude && typeof window.claude.use === "function"; } catch (e) { return false; } }
function initRuntime() {
  if (rtPromise) return rtPromise;
  rtPromise = (async () => {
    if (isServerHost()) { RT.kind = "server"; RT.ready = true; return RT; }
    if (!isPublishedHost()) { RT.kind = "classic"; RT.ready = true; return RT; }
    RT.kind = "published";
    const get = (n) => Promise.resolve().then(() => window.claude.use(n)).catch(() => null);
    const [sample, downloads] = await Promise.all([get("sample"), get("downloads")]);
    RT.sample = sample || null; RT.downloads = downloads || null;
    if (RT.sample && typeof RT.sample.limits === "function") {
      try { const lim = await RT.sample.limits(); RT.images = lim && lim.images ? lim.images : null; } catch (e) { RT.images = null; }
    }
    RT.ready = true;
    return RT;
  })();
  return rtPromise;
}
function b64ToBlob(b64, type) {
  const bin = atob(b64); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: type || "application/octet-stream" });
}
/* Fontys web version: same request body as the Messages API; the server adds key, model and settings */
async function callRelay(system, messages, maxTokens) {
  let res;
  try {
    res = await fetch(serverCfg().api || "api/coach", {
      method: "POST", credentials: "same-origin", redirect: "manual",
      headers: { "Content-Type": "application/json", "Accept": "application/json", "X-Requested-With": "XMLHttpRequest" },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages }),
    });
  } catch (e) { const err = new Error("network"); err.kind = "offline"; throw err; }
  /* the Fontys sign-in answered with a redirect to its login page: the session has expired */
  if (res.type === "opaqueredirect" || (res.status >= 300 && res.status < 400)) { const err = new Error("redirect"); err.kind = "signin"; throw err; }
  const isJson = /json/i.test(res.headers.get("content-type") || "");
  let data = null;
  if (isJson) { try { data = await res.json(); } catch (e) { data = null; } }
  if (res.ok && (!isJson || res.redirected)) { const err = new Error("not json"); err.kind = "signin"; throw err; } /* a sign-in page instead of an answer */
  if (!res.ok) {
    const type = data && data.error && data.error.type ? String(data.error.type) : "";
    const err = new Error("relay " + res.status + " " + type); err.status = res.status; err.code = type;
    err.kind = res.status === 401 || type === "not_signed_in" || (res.status === 403 && !isJson) ? "signin"
      : type === "daily_limit" || type === "budget" ? "daily"
      : res.status === 429 ? "limit"
      : type === "not_configured" || type === "gateway_auth" || type === "gateway_request" ? "config"
      : type === "image_rejected" ? "image"
      : res.status === 413 || type === "too_large" ? "toolarge"
      : res.status >= 500 ? "busy" : "error";
    throw err;
  }
  const text = ((data && data.content) || []).filter((b) => b && b.type === "text").map((b) => b.text).join("\n");
  if (!text.trim()) { const err = new Error("empty"); err.kind = "error"; throw err; }
  return text;
}
const SAMPLE_DENIED = ["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"];
async function callSample(system, messages) {
  const rt = await initRuntime();
  if (!rt.sample) { const err = new Error("sample unavailable"); err.kind = "offline"; throw err; }
  const images = [];
  const turns = [{ role: "user", content: "STANDING INSTRUCTIONS FROM THE DESIGNCOACH PAGE – follow them for every answer:\n\n" + system }];
  (messages || []).forEach((m) => {
    let text = "";
    if (Array.isArray(m.content)) {
      const parts = [];
      m.content.forEach((b) => {
        if (!b) return;
        if (b.type === "text" && b.text) parts.push(b.text);
        else if (b.type === "image" && b.source && b.source.data) images.push(b64ToBlob(b.source.data, b.source.media_type));
      });
      text = parts.join("\n\n");
    } else text = String(m.content || "");
    if (text.trim()) turns.push({ role: m.role === "assistant" ? "assistant" : "user", content: text });
  });
  if (turns[turns.length - 1].role !== "user") turns.push({ role: "user", content: "(Please continue.)" });
  const opts = { cache: false };
  if (images.length && rt.images) opts.images = images.slice(0, Math.max(1, rt.images.maxCount || 1));
  try {
    const r = await rt.sample(turns, opts);
    return r && r.text ? r.text : "";
  } catch (e) {
    const code = (e && e.code) || "upstream_error";
    const err = new Error("sample " + code); err.code = code;
    err.kind = SAMPLE_DENIED.includes(code) ? "denied" : code === "rate_limited" ? "limit" : code === "session_expired" ? "signin"
      : code === "upstream_error" ? "busy" : code === "images_unavailable" || code === "image_rejected" ? "image" : "error";
    throw err;
  }
}

/* autosave: window.storage in a classic artifact, browser storage on a published page */
const hasLocal = () => { try { const k = "__tgo_dc_probe"; window.localStorage.setItem(k, "1"); window.localStorage.removeItem(k); return true; } catch (e) { return false; } };
function storeWhere() { return hasStore() ? "claude" : "browser"; }
function canAutosave() { return hasStore() || ((isPublishedHost() || isServerHost()) && hasLocal()); }
async function storeGet() {
  if (hasStore()) { const r = await window.storage.get(STORE_KEY, false); return r && typeof r === "object" ? r.value : r; }
  return window.localStorage.getItem(STORE_KEY);
}
async function storeSet(value) {
  if (hasStore()) { const r = await window.storage.set(STORE_KEY, value, false); if (r === null) throw new Error("storage"); return; }
  window.localStorage.setItem(STORE_KEY, value);
}

/* files: the viewer's own download prompt on a published page, a link elsewhere */
async function offerDownload(name, data, mime) {
  if (isPublishedHost()) {
    const rt = await initRuntime();
    if (!rt.downloads) return "unavailable";
    try { await rt.downloads.save({ filename: name, data }); return "saved"; }
    catch (e) { return e && e.code === "declined" ? "declined" : "unavailable"; }
  }
  try { downloadBlob(new Blob([data], { type: mime }), name); return "saved"; } catch (e) { return "unavailable"; }
}

/* PDF text on a published page or the Fontys web version (pdf.js, run on the main thread):
   from cdnjs on claude.ai, from the app's own folder in the web version */
const PDFJS_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
function pdfjsUrls() { const c = serverCfg(); return c && c.pdfjs ? { lib: c.pdfjs, worker: c.pdfjsWorker || PDFJS_WORKER_URL } : { lib: PDFJS_URL, worker: PDFJS_WORKER_URL }; }
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script"); s.src = src; s.async = true;
    s.onload = () => resolve(); s.onerror = () => reject(new Error("load " + src));
    document.head.appendChild(s);
  });
}
let pdfLibPromise = null;
function loadPdfJs() {
  if (!pdfLibPromise) {
    pdfLibPromise = (async () => {
      const u = pdfjsUrls();
      if (!window.pdfjsLib) await loadScript(u.lib);
      if (!window.pdfjsWorker) await loadScript(u.worker);
      if (!window.pdfjsLib || !window.pdfjsWorker) throw new Error("pdf.js not available");
      try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = u.worker; } catch (e) { /* main-thread handler is used anyway */ }
      return window.pdfjsLib;
    })().catch((e) => { pdfLibPromise = null; throw e; });
  }
  return pdfLibPromise;
}
async function pdfToText(buffer, maxChars = 20000) {
  const lib = await loadPdfJs();
  const doc = await lib.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false, disableFontFace: true, useSystemFonts: false }).promise;
  let out = "";
  for (let p = 1; p <= doc.numPages && out.length < maxChars; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    let t = "";
    tc.items.forEach((it) => { if (it && typeof it.str === "string") t += it.str + (it.hasEOL ? "\n" : " "); });
    out += t.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n\n";
  }
  try { doc.destroy(); } catch (e) { /* ignore */ }
  return out.trim().slice(0, maxChars);
}

/* ---------- Word export: a real .docx (WordprocessingML in a stored ZIP), no library needed ---------- */
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const enc = new TextEncoder(); const parts = []; const central = []; let offset = 0;
  const d = new Date();
  const dosTime = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF;
  const dosDate = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
  files.forEach((f) => {
    const name = enc.encode(f.name); const data = typeof f.data === "string" ? enc.encode(f.data) : f.data; const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
    ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true);
    ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
    ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + data.length;
  });
  const cdSize = central.reduce((a, c) => a + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(4, 0, true); end.setUint16(6, 0, true);
  end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, offset, true); end.setUint16(20, 0, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((a, c) => a + c.length, 0)); let p = 0;
  all.forEach((c) => { out.set(c, p); p += c.length; });
  return out;
}
function xmlText(s) {
  let o = "";
  for (const ch of String(s == null ? "" : s)) { const c = ch.codePointAt(0); if (c === 9 || c === 10 || c === 13 || (c >= 32 && c !== 0xFFFE && c !== 0xFFFF)) o += ch; }
  return o.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const DX = {
  run(text, o = {}) {
    const rp = (o.b ? "<w:b/>" : "") + (o.i ? "<w:i/>" : "") + (o.caps ? "<w:caps/>" : "") + (o.color ? `<w:color w:val="${o.color}"/>` : "") + (o.sz ? `<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>` : "") + (o.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>` : "");
    return String(text == null ? "" : text).split(/\r?\n/).map((line, i) => (i ? "<w:r><w:br/></w:r>" : "") + `<w:r>${rp ? "<w:rPr>" + rp + "</w:rPr>" : ""}<w:t xml:space="preserve">${xmlText(line)}</w:t></w:r>`).join("");
  },
  p(runs, o = {}) {
    const pp = (o.style ? `<w:pStyle w:val="${o.style}"/>` : "") + (o.keep ? "<w:keepNext/>" : "") + (o.ind ? `<w:ind w:left="${o.ind}" w:hanging="${o.hang || 0}"/>` : "") + (o.after != null ? `<w:spacing w:before="${o.before || 0}" w:after="${o.after}"/>` : "");
    return `<w:p>${pp ? "<w:pPr>" + pp + "</w:pPr>" : ""}${runs}</w:p>`;
  },
};
function buildDocx(m) {
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const body = [];
  const P = (runs, o) => body.push(DX.p(runs, o));
  P(DX.run(m.label, { b: true, caps: true, color: "E6007E", sz: 17 }), { after: 40 });
  P(DX.run(m.title), { style: "Title" });
  if (m.basicsLine) P(DX.run(m.basicsLine, { b: true }));
  P(DX.run(m.note, { i: true, color: "736579" }));
  if (m.summary) P(DX.run(m.summary));
  P(DX.run(m.compassTitle), { style: "Heading1" });
  m.compass.forEach((sec) => {
    P(DX.run(sec.title), { style: "Heading2" });
    if (sec.items.length) sec.items.forEach((t) => P(DX.run("•  ", { color: "E6007E", b: true }) + DX.run(t), { ind: 360, hang: 220, after: 40 }));
    else P(DX.run(m.none, { i: true, color: "736579" }));
  });
  if (m.sketch) {
    const s = m.sketch;
    P(DX.run(s.blendTitle), { style: "Heading1" });
    P(s.mix.map((x) => DX.run(" " + x.label + " ", { b: true, color: "FFFFFF", fill: x.color })).join(DX.run("  ")));
    if (s.balance) P(DX.run(s.balanceLabel, { b: true, i: true }) + DX.run(s.balance, { i: true }));
    P(DX.run(s.rolesLabel + ": ", { b: true }) + DX.run(s.rolesLine));
    P(DX.run(s.planTitle), { style: "Heading1" });
    const W = 16838 - 2 * 680; const widths = s.colPct.map((pc) => Math.floor((W * pc) / 100));
    const border = ["top", "left", "bottom", "right", "insideH", "insideV"].map((b) => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="D9C9DB"/>`).join("");
    const cell = (text, w, o = {}) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>` : ""}</w:tcPr>${DX.p(DX.run(text, { sz: 15, b: o.b, color: o.color }), { after: 0 })}</w:tc>`;
    let tbl = `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblLayout w:type="fixed"/><w:tblBorders>${border}</w:tblBorders><w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>`;
    tbl += `<w:tr><w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>${s.head.map((h, i) => cell(h, widths[i], { fill: "663366", color: "FFFFFF", b: true })).join("")}</w:tr>`;
    s.rows.forEach((r, ri) => {
      tbl += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${r.cells.map((c, i) => cell(c, widths[i], { fill: ri % 2 ? "FAF5FB" : null, b: i === 0 || (i === r.cells.length - 1 && r.chosen), color: i === r.cells.length - 1 && r.chosen ? "E6007E" : null })).join("")}</w:tr>`;
    });
    tbl += "</w:tbl>";
    body.push(tbl);
  }
  if (m.convo && m.convo.length) {
    P(DX.run(m.convoTitle), { style: "Heading1" });
    m.convo.forEach((t) => P(DX.run(t.who + ": ", { b: true, color: t.user ? "663366" : "E6007E" }) + DX.run(t.text), { after: 100 }));
  }
  P(DX.run(m.sourcesTitle), { style: "Heading1" });
  m.sources.forEach((x) => P(DX.run("(" + x.ref + ") ", { b: true, sz: 16 }) + DX.run(x.full, { sz: 16, color: "736579" }), { after: 40 }));
  if (m.link) P(DX.run(m.link, { sz: 16, color: "736579" }));
  const sect = '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="680" w:right="680" w:bottom="680" w:left="680" w:header="340" w:footer="340" w:gutter="0"/></w:sectPr>';
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${body.join("")}${sect}</w:body></w:document>`;
  const rpr = (o) => `<w:rPr>${o.b ? "<w:b/>" : ""}<w:color w:val="${o.color}"/><w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/></w:rPr>`;
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${NS}>`
    + `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:color w:val="26192B"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="nl-NL"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>`
    + `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>`
    + `<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="60"/></w:pPr>${rpr({ b: true, color: "663366", sz: 38 })}</w:style>`
    + `<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="2" w:color="E6007E"/></w:pBdr><w:spacing w:before="280" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr>${rpr({ b: true, color: "E6007E", sz: 24 })}</w:style>`
    + `<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="60"/><w:outlineLvl w:val="1"/></w:pPr>${rpr({ b: true, color: "663366", sz: 22 })}</w:style>`
    + `</w:styles>`;
  const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  const files = [
    { name: "[Content_Types].xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>' },
    { name: "_rels/.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>' },
    { name: "word/_rels/document.xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
    { name: "word/document.xml", data: documentXml },
    { name: "word/styles.xml", data: stylesXml },
    { name: "docProps/core.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xmlText(m.title)}</dc:title><dc:creator>TGO Designcoach</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>` },
  ];
  return zipStore(files);
}

/* ---------- styles ---------- */
const CSS = `
.fapp{
  --pp:#663366; --pp-d:#4a2450; --pp-dd:#361a3a; --mg:#E6007E;
  --ink:#26192b; --mut:#736579; --paper:#ffffff; --soft:#f6f1f7; --soft2:#efe6f1;
  --line:#e6dbe8; --ring:rgba(230,0,126,.4); --ok:#2e9b57; --warn:#d98a12; --bad:#cc3a3a;
  --cond:'Roboto Condensed','Roboto',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;
  font-family:'Roboto',system-ui,-apple-system,'Segoe UI',Arial,sans-serif; color:var(--ink); background:var(--soft);
  line-height:1.5; -webkit-font-smoothing:antialiased; min-height:100%;
  print-color-adjust:exact; -webkit-print-color-adjust:exact;
}
.fapp *{ box-sizing:border-box; }
.fapp button{ font-family:inherit; }
.disp{ font-family:var(--cond); }

/* header */
.fhead{ position:relative; background:var(--pp); color:#fff; overflow:hidden; }
.fhead::after{ content:""; position:absolute; top:0; right:0; height:100%; width:46%;
  background:var(--mg); clip-path:polygon(28% 0, 100% 0, 100% 100%, 0 100%); opacity:.92; }
.fhead-in{ position:relative; z-index:2; max-width:1120px; margin:0 auto; padding:16px 22px;
  display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }
.flogo{ background:#fff; border-radius:9px; padding:9px 13px; display:flex; align-items:center; box-shadow:0 2px 10px rgba(0,0,0,.18); }
.flogo img{ height:34px; display:block; }
.fbrand{ display:flex; align-items:center; gap:16px; min-width:0; }
.ftitles{ min-width:0; }
.ftitle{ font-family:var(--cond); font-weight:700; font-size:23px; letter-spacing:.04em; text-transform:uppercase; line-height:1; }
.fsub{ font-size:12.5px; opacity:.92; margin-top:5px; max-width:52ch; }
.flang{ display:flex; background:rgba(255,255,255,.16); border-radius:8px; padding:3px; gap:2px; }
.flang button{ border:0; background:transparent; color:#fff; font-weight:700; font-size:12.5px; padding:6px 12px; border-radius:6px; cursor:pointer; opacity:.8; }
.flang button.on{ background:#fff; color:var(--pp); opacity:1; }
.flang button:focus-visible{ outline:2px solid #fff; outline-offset:1px; }

.fwrap{ max-width:1120px; margin:0 auto; padding:22px; }

/* top bar: stepper + session */
.topbar{ display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:18px; }
.stepper{ display:flex; gap:6px; flex-wrap:wrap; }
.step{ display:flex; align-items:center; gap:9px; padding:9px 14px; border-radius:9px; background:#fff; border:1.5px solid var(--line); font-size:13px; font-weight:700; color:var(--mut); cursor:pointer; transition:.15s; }
.step .n{ width:22px; height:22px; border-radius:50%; background:var(--soft2); color:var(--pp); display:grid; place-items:center; font-size:12px; }
.step.on{ border-color:var(--pp); color:var(--pp); }
.step.on .n{ background:var(--pp); color:#fff; }
.step.done .n{ background:var(--mg); color:#fff; }
.step.disabled{ opacity:.5; cursor:not-allowed; }
.step:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.sessbar{ display:flex; align-items:center; gap:7px; flex-wrap:wrap; margin-left:auto; }
.schip{ display:inline-flex; align-items:center; gap:7px; background:#fff; border:1.5px solid var(--line); border-radius:20px; padding:6px 11px; font-size:12px; font-weight:700; color:var(--mut); cursor:pointer; line-height:1.2; }
.schip.static{ cursor:default; }
.schip .d{ width:8px; height:8px; border-radius:50%; background:#b9aebd; flex:none; }
.schip.ok .d{ background:var(--ok); } .schip.warn .d{ background:var(--warn); } .schip.bad .d{ background:var(--bad); }
.schip.pend .d{ background:var(--warn); animation:blink 1.2s infinite; }
.schip:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.helpbox{ background:#fff; border:1.5px solid var(--line); border-left:4px solid var(--mg); border-radius:12px; padding:14px 18px; margin:-6px 0 18px; font-size:13px; color:var(--ink); }
.helpbox h4{ margin:0 0 8px; color:var(--pp); font-size:14px; }
.helpbox ul{ margin:0; padding-left:18px; } .helpbox li{ margin-bottom:5px; }
.helpbox .hb-close{ float:right; }

/* buttons */
.btn{ font-weight:700; font-size:14px; border-radius:8px; padding:11px 18px; cursor:pointer; border:1.5px solid transparent; transition:.15s; display:inline-flex; align-items:center; gap:8px; text-decoration:none; }
.btn:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.btn-primary{ background:var(--mg); color:#fff; }
.btn-primary:hover:not(:disabled){ background:#c30069; }
.btn-purple{ background:var(--pp); color:#fff; }
.btn-purple:hover:not(:disabled){ background:#54295a; }
.btn-ghost{ background:#fff; color:var(--pp); border-color:var(--line); }
.btn-ghost:hover:not(:disabled){ border-color:var(--pp); background:var(--soft); }
.btn:disabled{ opacity:.5; cursor:not-allowed; }
.btn-sm{ padding:7px 12px; font-size:12.5px; border-radius:7px; gap:6px; }
.rowbtns{ display:flex; gap:10px; margin-top:22px; flex-wrap:wrap; align-items:center; }
.rowbtns.tight{ margin-top:12px; }
.spacer{ flex:1; }
.linkbtn{ border:0; background:none; color:var(--pp); font-weight:700; font-size:12.5px; text-decoration:underline; cursor:pointer; padding:4px 0; }
.linkbtn:disabled{ opacity:.5; cursor:not-allowed; }
.needhint{ font-size:12px; color:var(--mut); margin-top:8px; text-align:right; }

/* cards + titles */
.card{ background:#fff; border:1.5px solid var(--line); border-radius:14px; padding:22px; }
.card + .card{ margin-top:16px; }
.stitle{ display:flex; align-items:center; gap:10px; font-family:var(--cond); font-weight:700; text-transform:uppercase; letter-spacing:.03em; color:var(--pp); font-size:19px; margin:0 0 4px; }
.stitle .aside{ font-family:'Roboto',system-ui,sans-serif; font-weight:400; font-size:13px; color:var(--mut); text-transform:none; letter-spacing:0; }
.chev{ display:inline-flex; color:var(--mg); }
.lead{ color:var(--mut); font-size:14px; margin:0 0 16px; max-width:72ch; }
.lead.sm{ font-size:13px; margin-bottom:10px; }
.hl{ background:var(--mg); color:#fff; padding:1px 9px; }

/* hero / start */
.hero{ position:relative; background:var(--pp); color:#fff; border-radius:16px; overflow:hidden; padding:30px 26px; }
.hero::after{ content:""; position:absolute; inset:0 0 auto auto; width:230px; height:100%; background:var(--mg); clip-path:polygon(40% 0,100% 0,100% 100%,0 100%); opacity:.85; }
.hero-in{ position:relative; z-index:2; max-width:64ch; }
.eyebrow{ display:inline-block; background:var(--mg); color:#fff; font-size:11px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; padding:3px 9px; border-radius:4px; margin-bottom:12px; }
.hero h2{ font-family:var(--cond); font-size:30px; line-height:1.08; text-transform:uppercase; letter-spacing:.02em; margin:0 0 12px; }
.hero p{ font-size:15px; opacity:.96; margin:0; }
.hero .motto{ margin-top:14px; font-style:italic; font-size:14px; border-left:3px solid var(--mg); padding-left:12px; opacity:.95; }
.expect{ display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.ex{ border-radius:12px; padding:14px 16px; }
.ex.do{ background:#f3faf5; border:1.5px solid #d3eadb; }
.ex.dont{ background:var(--soft); border:1.5px solid var(--line); }
.ex h4{ margin:0 0 9px; font-size:13.5px; color:var(--pp); }
.ex ul{ margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:6px; font-size:13px; }
.ex li{ display:flex; gap:9px; align-items:flex-start; line-height:1.4; }
.ex li i{ flex:none; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; font-style:normal; font-size:11px; font-weight:700; margin-top:1px; }
.ex.do li i{ background:var(--ok); color:#fff; }
.ex.dont li i{ background:#fff; color:var(--mut); border:1.5px solid #cdbfd0; }
.steps4{ display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-top:16px; }
.s4{ background:var(--soft); border:1.5px solid var(--line); border-radius:13px; padding:14px; }
.s4 .num{ width:28px; height:28px; border-radius:50%; background:var(--mg); color:#fff; display:grid; place-items:center; font-weight:700; font-size:13px; margin-bottom:8px; }
.s4 b{ display:block; color:var(--pp); font-size:14px; margin-bottom:3px; }
.s4 span{ font-size:12.5px; color:var(--mut); line-height:1.45; display:block; }
.choices{ display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:14px; }
.choices.three{ grid-template-columns:repeat(3,1fr); gap:14px; }
.choice{ text-align:left; background:#fff; border:2px solid var(--line); border-radius:14px; padding:18px; cursor:pointer; transition:.15s; }
.choice:hover{ border-color:var(--pp); }
.choice.on{ border-color:var(--mg); box-shadow:0 0 0 3px rgba(230,0,126,.12); }
.choice:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.choice .ic{ width:40px; height:40px; border-radius:10px; display:grid; place-items:center; background:var(--soft2); color:var(--pp); margin-bottom:12px; }
.choice.on .ic{ background:var(--mg); color:#fff; }
.choice h3{ margin:0 0 6px; font-size:16px; color:var(--pp); }
.choice p{ margin:0; font-size:13px; color:var(--mut); }
.relbox{ margin-top:16px; background:var(--soft); border:1.5px solid var(--line); border-radius:12px; padding:14px 16px; display:flex; flex-direction:column; gap:10px; }
.resume-in{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
.resume-in > div{ flex:1; min-width:220px; }
.resume-in b{ display:block; color:var(--pp); font-size:14.5px; }
.resume-in span{ font-size:12.8px; color:var(--mut); }
.recent{ display:flex; flex-direction:column; gap:6px; margin-top:12px; }
.recent .rl{ font-size:11.5px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; }
.ritem{ display:flex; align-items:center; gap:10px; background:var(--soft); border-radius:9px; padding:8px 10px; font-size:13px; }
.ritem span{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ritem small{ color:var(--mut); }

/* upload */
.drop{ border:2px dashed var(--line); border-radius:14px; padding:20px; text-align:center; background:var(--soft); transition:.15s; cursor:pointer; }
.drop.hot{ border-color:var(--mg); background:#fdeef6; }
.drop:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.drop .di{ color:var(--pp); margin-bottom:8px; }
.drop b{ color:var(--pp); }
.filelist{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
.filepill{ display:inline-flex; align-items:center; gap:8px; background:#fff; border:1.5px solid var(--line); border-radius:20px; padding:6px 6px 6px 12px; font-size:12.5px; }
.filepill button{ border:0; background:var(--soft2); color:var(--pp); width:20px; height:20px; border-radius:50%; cursor:pointer; font-weight:700; line-height:1; }

/* disclaimer */
.disc{ display:flex; gap:12px; background:#fff8fb; border:1.5px solid #f4c9e0; border-radius:12px; padding:14px 16px; font-size:13px; color:#7a2456; margin-top:16px; }
.disc svg{ flex:none; }
.disc b{ color:#6a1f4b; }

/* forms */
.grid2{ display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.grid1{ display:grid; grid-template-columns:1fr; gap:12px; }
.field{ display:flex; flex-direction:column; gap:6px; }
.field.full{ grid-column:1/-1; }
.lbl{ font-size:12.5px; font-weight:700; color:var(--pp); }
.lbl .opt{ color:var(--mut); font-weight:500; }
.inp, .ta, .sel{ font-family:inherit; font-size:14px; color:var(--ink); background:#fff; border:1.5px solid var(--line); border-radius:9px; padding:10px 12px; width:100%; }
.inp:focus, .ta:focus, .sel:focus{ outline:none; border-color:var(--mg); box-shadow:0 0 0 3px rgba(230,0,126,.12); }
.ta{ resize:vertical; min-height:74px; line-height:1.45; }
.ta.sm{ min-height:60px; font-size:13px; }
.seg{ display:flex; gap:8px; flex-wrap:wrap; }
.seg button{ flex:1; border:1.5px solid var(--line); background:#fff; border-radius:9px; padding:10px; font-weight:700; font-size:13px; color:var(--mut); cursor:pointer; min-width:max-content; }
.seg button.on{ border-color:var(--pp); color:var(--pp); background:var(--soft); }
.seg.units button{ flex:0 1 auto; padding:10px 14px; }
.seg button:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.cqrow{ display:grid; grid-template-columns:repeat(4,1fr); gap:8px; }
.cqbox{ display:flex; flex-direction:column; gap:4px; }
.cqbox label{ font-size:11.5px; font-weight:700; }
.cqbox .inp{ text-align:center; padding:8px 4px; }
.ctxform{ margin-top:12px; background:var(--soft); border-radius:12px; padding:14px; }
.ctxform .note{ font-size:12.5px; color:var(--mut); margin-bottom:10px; }
.ctxform .inp, .ctxform .ta{ font-size:13px; padding:8px 10px; }
.counter{ display:inline-flex; align-items:center; gap:10px; }
.counter button{ width:34px; height:34px; border-radius:9px; border:1.5px solid var(--line); background:#fff; color:var(--pp); font-weight:700; font-size:16px; cursor:pointer; }
.counter b{ font-family:var(--cond); font-size:20px; color:var(--pp); min-width:26px; text-align:center; }
.check{ display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--ink); margin-top:14px; cursor:pointer; }
.check input{ accent-color:var(--mg); width:16px; height:16px; }

/* quadrant bar */
.qbar{ margin:0; }
.qbar-title{ font-size:12px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; margin-bottom:7px; }
.qblocks{ display:flex; gap:3px; height:34px; }
.qcell{ flex:1; border-radius:3px; transition:background-color .4s ease; }
.qlegend{ display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-top:12px; }
.qchip{ display:flex; align-items:center; gap:7px; font-size:12.5px; background:var(--soft); border-radius:9px; padding:9px 10px; flex-wrap:wrap; }
.qchip .dot{ width:11px; height:11px; border-radius:3px; flex:none; }
.qchip b{ color:var(--ink); }
.qchip .qname{ color:var(--mut); font-size:11px; flex:1 1 100%; margin-left:18px; margin-top:-2px; }
.qchip .qpct{ font-weight:700; margin-left:auto; }
.qchip .qpct em{ font-style:normal; font-size:10.5px; margin-left:4px; padding:1px 4px; border-radius:5px; }
.qchip .up{ color:#1f7a3a; background:#e5f4ea; }
.qchip .down{ color:#a83232; background:#f7e6e6; }
.balance{ font-size:13.5px; color:var(--mut); font-style:italic; margin-top:12px; border-left:3px solid var(--mg); padding-left:12px; }
.balance b{ font-style:normal; color:var(--pp); }

/* role bar */
.rolewrap{ margin-top:4px; }
.rolebar{ display:flex; height:20px; border-radius:6px; overflow:hidden; background:var(--soft2); }
.rolebar span{ transition:width .4s ease; }
.rolelegend{ display:flex; flex-wrap:wrap; gap:14px; margin-top:9px; font-size:12px; color:var(--mut); }
.rolelegend .rl{ display:inline-flex; align-items:center; gap:6px; }
.rolelegend i{ width:10px; height:10px; border-radius:3px; }

/* week cards */
.weeks{ display:flex; flex-direction:column; gap:12px; }
.weekcard{ border:1.5px solid var(--line); border-radius:13px; overflow:hidden; background:#fff; transition:border-color .2s, box-shadow .2s; scroll-margin-top:16px; }
.weekcard.sugg{ border-style:dashed; border-color:#d3bfd8; }
.weekcard.chosen{ border-color:var(--pp); box-shadow:inset 4px 0 0 var(--mg); }
.weekcard.editing{ border-color:var(--mg); box-shadow:0 0 0 3px rgba(230,0,126,.12); }
.weekcard.flash{ animation:flash 1.8s ease; }
@keyframes flash{ 0%{ box-shadow:0 0 0 4px rgba(230,0,126,.5);} 100%{ box-shadow:0 0 0 0 rgba(230,0,126,0);} }
.wtop{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 16px; background:linear-gradient(90deg,var(--soft),#fff); border-bottom:1.5px solid var(--line); flex-wrap:wrap; }
.weekcard.sugg .wtop{ background:linear-gradient(90deg,#faf7fb,#fff); }
.wtl{ display:flex; align-items:baseline; gap:12px; min-width:0; flex-wrap:wrap; }
.wno{ font-family:var(--cond); font-weight:700; text-transform:uppercase; letter-spacing:.03em; color:#fff; background:var(--pp); border-radius:6px; padding:3px 10px; font-size:12.5px; white-space:nowrap; }
.wtheme{ font-weight:700; color:var(--ink); font-size:14.5px; }
.wtr{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.phase{ display:inline-flex; align-items:center; gap:7px; background:var(--soft2); color:var(--pp); border-radius:20px; padding:4px 12px 4px 5px; font-size:12px; font-weight:700; }
.phase b{ width:19px; height:19px; border-radius:50%; background:var(--pp); color:#fff; display:grid; place-items:center; font-size:11px; }
.roletag{ background:#fff; border:1.5px solid var(--line); color:var(--pp); border-radius:20px; padding:4px 11px; font-size:12px; font-weight:700; }
.wstat{ font-size:11px; font-weight:700; border-radius:20px; padding:4px 10px; text-transform:uppercase; letter-spacing:.04em; white-space:nowrap; }
.wstat.s{ background:#fff; border:1.5px dashed #c9b2cf; color:var(--mut); }
.wstat.c{ background:var(--mg); color:#fff; border:1.5px solid var(--mg); }
.qgrid{ display:grid; grid-template-columns:repeat(4,1fr); gap:1.5px; background:var(--line); }
.qc{ background:#fff; padding:11px 13px; border-top:3px solid; min-width:0; }
.qc-l{ font-family:var(--cond); font-weight:700; font-size:12px; letter-spacing:.03em; margin-bottom:5px; }
.qc-l em{ font-style:normal; color:var(--mut); font-weight:400; font-size:10px; display:block; margin-top:1px; }
.qc-t{ font-size:12.8px; color:var(--ink); overflow-wrap:anywhere; }
.qc-t .dash{ color:#c9bccd; }
.openq{ display:inline-block; background:#fff6e6; border:1.5px dashed #e6b04f; color:#7a5310; border-radius:7px; padding:2px 7px; font-size:12px; }
.wfoot{ display:grid; grid-template-columns:1fr 1fr; gap:1.5px; background:var(--line); }
.wf{ background:#fff; padding:11px 13px; font-size:12.8px; }
.wf-l{ display:block; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--mut); margin-bottom:3px; }
.wact{ display:flex; gap:6px; padding:8px 12px; border-top:1.5px solid var(--line); background:#fcfafc; flex-wrap:wrap; align-items:center; }
.wbtn{ border:1.5px solid var(--line); background:#fff; color:var(--pp); border-radius:7px; padding:5px 10px; font-size:12px; font-weight:700; cursor:pointer; }
.wbtn:hover:not(:disabled){ border-color:var(--pp); }
.wbtn.keep{ border-color:var(--mg); color:var(--mg); }
.wbtn.keep:hover:not(:disabled){ background:#fdeef6; }
.wbtn:disabled{ opacity:.5; cursor:not-allowed; }
.wbtn:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.wact .edited{ margin-left:auto; font-size:11px; color:var(--mut); font-style:italic; }
.wedit-top{ display:grid; grid-template-columns:auto 1fr; gap:10px; align-items:center; padding:12px 14px; background:var(--soft); border-bottom:1.5px solid var(--line); }
.wedit-sel{ display:grid; grid-template-columns:1fr 1fr; gap:10px; padding:10px 14px; background:var(--soft); border-bottom:1.5px solid var(--line); }
.wedit-sel .sel{ font-size:13px; padding:8px 10px; }

/* rhythm strip */
.rhythm-wrap{ display:flex; gap:8px; align-items:stretch; }
.rlab{ display:flex; flex-direction:column; gap:3px; padding-top:0; flex:none; }
.rlab span{ height:12px; font-size:9.5px; font-weight:700; line-height:12px; color:var(--mut); }
.rhythm{ display:flex; gap:4px; overflow-x:auto; padding-bottom:4px; flex:1; }
.rcol{ flex:1 0 24px; display:flex; flex-direction:column; align-items:stretch; gap:3px; background:none; border:0; cursor:pointer; padding:0; border-radius:5px; }
.rcol:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.rcol:hover .rnum{ color:var(--mg); }
.rcell{ height:12px; border-radius:3px; background:var(--soft2); }
.rph{ height:5px; border-radius:3px; margin-top:2px; }
.rnum{ font-size:11px; font-weight:700; color:var(--mut); text-align:center; line-height:1.2; }
.rdot{ width:9px; height:9px; border-radius:50%; border:1.5px solid #bfa8c4; margin:0 auto; }
.rdot.c{ background:var(--mg); border-color:var(--mg); }
.rleg{ display:flex; flex-wrap:wrap; gap:14px; margin-top:10px; font-size:11.5px; color:var(--mut); align-items:center; }
.rleg i{ display:inline-block; width:10px; height:10px; border-radius:3px; margin-right:5px; vertical-align:-1px; }
.rleg .grad{ width:54px; height:6px; border-radius:3px; display:inline-block; margin:0 6px; vertical-align:1px; background:linear-gradient(90deg,#EADCEC,#5A2C61); }
.rleg .dot{ display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:5px; vertical-align:-1px; }
.progress{ display:inline-flex; align-items:center; gap:10px; font-size:12.5px; color:var(--mut); }
.progress b{ color:var(--pp); font-family:var(--cond); font-size:16px; }
.pbar{ width:120px; height:7px; background:var(--soft2); border-radius:9px; overflow:hidden; }
.pbar span{ display:block; height:100%; background:var(--mg); border-radius:9px; transition:width .4s ease; }
.cardhead{ display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px; }
.cardhead .stitle{ margin:0; }

/* mix editor */
.mixed{ display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin:14px 0; }
.mxr{ background:var(--soft); border-radius:11px; padding:10px; display:flex; flex-direction:column; gap:6px; align-items:center; border-top:3px solid; }
.mxr .ml{ font-size:12px; font-weight:700; text-align:center; line-height:1.25; }
.mxr .mv{ font-family:var(--cond); font-weight:700; font-size:20px; }
.mxr .mb{ display:flex; gap:6px; }
.mxr .mb button{ width:32px; height:32px; border-radius:8px; border:1.5px solid var(--line); background:#fff; color:var(--pp); font-weight:700; font-size:16px; cursor:pointer; }
.mxr .mb button:disabled{ opacity:.4; cursor:not-allowed; }
.takes{ margin-top:16px; }
.target{ display:flex; flex-wrap:wrap; gap:6px 12px; align-items:center; font-size:12.5px; color:var(--mut); margin-top:10px; }
.target b{ font-family:var(--cond); font-size:13.5px; }
.takechips{ display:flex; flex-wrap:wrap; gap:7px; margin-top:8px; }
.tk{ background:var(--soft); border:1.5px solid var(--line); border-radius:20px; padding:5px 11px; font-size:12.5px; color:var(--ink); }
.tk b{ color:var(--mg); }

/* sources */
.sources{ font-size:12px; color:var(--mut); margin:0; }
.sources li{ margin-bottom:7px; line-height:1.4; }
.sources a{ color:var(--pp); word-break:break-all; }
.srclink{ color:var(--pp); font-size:12.5px; font-weight:700; }

/* layout for explore / refine */
.split{ display:grid; grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); gap:16px; align-items:start; }
.split > div > .card + .card{ margin-top:16px; }
.split + .card, .card + .split{ margin-top:16px; }

/* chat */
.chat{ display:flex; flex-direction:column; gap:12px; max-height:470px; min-height:120px; overflow-y:auto; padding:14px 12px; background:#fcfafc; border:1.5px solid var(--line); border-radius:12px; }
.mrow{ display:flex; gap:9px; align-items:flex-start; }
.mrow.u{ justify-content:flex-end; }
.av{ width:30px; height:30px; border-radius:50%; background:var(--pp); color:#fff; display:grid; place-items:center; flex:none; margin-top:2px; }
.msg{ max-width:86%; padding:11px 14px; border-radius:13px; font-size:13.5px; line-height:1.55; overflow-wrap:anywhere; }
.msg.u{ background:var(--pp); color:#fff; border-bottom-right-radius:4px; white-space:pre-wrap; }
.msg.a{ background:var(--soft); color:var(--ink); border-bottom-left-radius:4px; border:1.5px solid var(--line); }
.msg.local{ background:#fff8ec; border-color:#f0d29a; }
.ctext p{ margin:0 0 8px; } .ctext p:last-child{ margin-bottom:0; }
.ctext ul{ margin:4px 0 8px; padding-left:18px; } .ctext li{ margin-bottom:3px; }
.ctext strong{ color:var(--pp); }
.divider{ display:flex; align-items:center; gap:10px; color:var(--mut); font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; margin:4px 0; }
.divider::before,.divider::after{ content:""; flex:1; height:1.5px; background:var(--line); }
.typing{ display:inline-flex; gap:4px; align-items:center; margin-right:6px; }
.typing i{ width:6px; height:6px; border-radius:50%; background:var(--pp); opacity:.3; animation:blink 1.2s infinite; }
.typing i:nth-child(2){ animation-delay:.2s; } .typing i:nth-child(3){ animation-delay:.4s; }
@keyframes blink{ 50%{ opacity:1; } }
.busyl{ color:var(--mut); font-size:12.8px; }
.notes{ display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; align-items:center; }
.notes-l{ font-size:11px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; margin-right:2px; }
.nchip{ border:1.5px dashed #cfb3d5; background:#fff; color:var(--pp); border-radius:16px; padding:4px 10px; font-size:12px; font-weight:500; cursor:pointer; text-align:left; line-height:1.35; }
.nchip b{ color:var(--mg); font-weight:700; }
.nchip:hover:not(:disabled){ border-color:var(--mg); background:#fdeef6; }
.nchip.added{ border-style:solid; border-color:var(--line); background:var(--soft2); color:var(--mut); cursor:default; }
.nchip.added b{ color:var(--mut); }
.nchip:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.opts{ display:grid; gap:8px; margin-top:12px; }
.opts-l{ font-size:11px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; }
.opt{ background:#fff; border:1.5px solid var(--line); border-left:4px solid var(--mg); border-radius:11px; padding:11px 13px; }
.opt h4{ margin:0 0 3px; font-size:13.5px; color:var(--pp); }
.opt p{ margin:0; font-size:12.8px; color:var(--mut); }
.opt .ow{ font-size:11.5px; color:var(--mut); margin-top:6px; font-weight:700; }
.opt .oa{ display:flex; gap:8px; margin-top:9px; flex-wrap:wrap; align-items:center; }
.opt.applied{ border-left-color:var(--ok); background:#f4fbf6; }
.opt.dismissed{ opacity:.6; }
.okl{ color:var(--ok); font-weight:700; font-size:12.5px; }
.mutl{ color:var(--mut); font-size:12.5px; }
.chatbar{ display:flex; gap:10px; margin-top:12px; align-items:stretch; }
.chatbar .ta{ min-height:50px; }
.lensrow{ margin:14px 0 10px; }
.lenslbl{ display:block; font-size:11.5px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; margin-bottom:7px; }
.chips{ display:flex; flex-wrap:wrap; gap:7px; }
.chip{ border:1.5px solid var(--line); background:#fff; color:var(--pp); border-radius:20px; padding:6px 12px; font-size:12.5px; font-weight:600; cursor:pointer; transition:.15s; }
.chip:hover:not(:disabled){ border-color:var(--mg); background:#fdeef6; }
.chip.on{ border-color:var(--mg); background:var(--mg); color:#fff; }
.chip:disabled{ opacity:.5; cursor:not-allowed; }
.chip:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.wkpick{ display:flex; flex-wrap:wrap; gap:6px; margin:4px 0 12px; padding:12px; background:var(--soft); border-radius:11px; align-items:center; }
.wkpick .wl{ font-size:12.5px; font-weight:700; color:var(--pp); margin-right:4px; }
.wkpick .wb{ min-width:38px; height:38px; padding:0 6px; border-radius:9px; border:1.5px solid var(--line); background:#fff; color:var(--pp); font-weight:700; font-size:13px; cursor:pointer; }
.wkpick .wb:hover{ border-color:var(--mg); background:#fdeef6; }
.wkpick .wb:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }

/* compass */
.compass .stitle{ font-size:17px; }
.basics{ background:var(--soft); border-radius:11px; padding:10px 12px; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.basics .bl{ flex:1; min-width:0; font-size:12.8px; color:var(--ink); }
.basics .bl small{ display:block; font-size:10.5px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; }
.csec{ border-top:1.5px solid var(--line); padding-top:12px; margin-top:12px; }
.csec-h{ display:flex; align-items:center; gap:8px; font-family:var(--cond); font-weight:700; text-transform:uppercase; letter-spacing:.03em; font-size:13.5px; color:var(--pp); }
.csec-h .ci{ width:22px; height:22px; border-radius:7px; display:grid; place-items:center; background:var(--soft2); color:var(--pp); }
.csec.decisions .csec-h .ci{ background:var(--mg); color:#fff; }
.csec-h .cnt{ margin-left:auto; background:var(--soft2); color:var(--pp); border-radius:10px; padding:1px 8px; font-size:11px; font-family:'Roboto',system-ui,sans-serif; }
.csec-sub{ font-size:11.5px; color:var(--mut); margin-top:2px; }
.citems{ display:flex; flex-direction:column; gap:6px; margin-top:8px; }
.citem{ display:flex; gap:8px; align-items:flex-start; background:var(--soft); border-radius:9px; padding:7px 8px 7px 10px; font-size:12.8px; line-height:1.4; }
.citem.decisions{ background:#fdeef6; border-left:3px solid var(--mg); }
.citem.questions{ background:#fff8ec; border-left:3px solid #e6b04f; }
.citem .ct{ flex:1; min-width:0; overflow-wrap:anywhere; }
.cbtns{ display:flex; gap:4px; flex:none; }
.mini{ width:24px; height:24px; border-radius:7px; border:1.5px solid var(--line); background:#fff; color:var(--pp); font-weight:700; font-size:12px; cursor:pointer; display:grid; place-items:center; padding:0; line-height:1; }
.mini:hover{ border-color:var(--mg); color:var(--mg); }
.mini:focus-visible{ outline:3px solid var(--ring); outline-offset:1px; }
.mini.add{ width:34px; height:auto; font-size:15px; }
.cadd{ display:flex; gap:6px; margin-top:8px; }
.cadd .inp{ padding:7px 10px; font-size:12.8px; }
.ready{ border-top:1.5px solid var(--line); padding-top:12px; margin-top:14px; }
.ready-h{ font-size:11.5px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.05em; }
.rds{ display:flex; flex-wrap:wrap; gap:6px; margin:8px 0 12px; }
.rd{ display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--mut); background:#fff; border:1.5px solid var(--line); border-radius:16px; padding:4px 10px 4px 5px; cursor:pointer; }
.rd i{ width:16px; height:16px; border-radius:50%; border:1.5px solid #cbbfcf; display:grid; place-items:center; font-style:normal; font-size:10px; }
.rd.ok{ color:var(--ink); cursor:default; }
.rd.ok i{ background:var(--mg); border-color:var(--mg); color:#fff; }
.rd:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.ready .btn{ width:100%; justify-content:center; }
.ready small{ display:block; text-align:center; font-size:11.5px; color:var(--mut); margin-top:6px; }

/* building blocks */
.qmodel{ display:flex; flex-direction:column; gap:6px; }
.qaxis{ font-size:10.5px; font-weight:700; color:var(--mut); text-transform:uppercase; letter-spacing:.06em; text-align:center; }
.q2x2{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.qt{ background:var(--soft); border-radius:9px; padding:9px 10px; border-top:3px solid; display:flex; flex-direction:column; gap:1px; }
.qt b{ font-family:var(--cond); font-size:13px; }
.qt span{ font-size:12px; font-weight:700; color:var(--ink); line-height:1.25; }
.qt em{ font-style:normal; font-size:10.5px; color:var(--mut); line-height:1.3; }
.six{ list-style:none; margin:6px 0 0; padding:0; display:flex; flex-direction:column; gap:5px; }
.six li{ display:flex; align-items:center; gap:8px; font-size:12.5px; }
.six li span{ width:20px; height:20px; border-radius:50%; display:grid; place-items:center; font-size:11px; font-weight:700; flex:none; }
.src-mini{ font-size:11px; color:var(--mut); margin-top:10px; }
.dflow{ list-style:none; margin:6px 0 0; padding:0; display:flex; flex-direction:column; gap:6px; counter-reset:df; }
.dflow li{ display:flex; flex-direction:column; gap:3px; background:var(--soft); border-radius:9px; padding:8px 10px; font-size:12.5px; }
.dflow .dq{ color:var(--ink); line-height:1.35; }
.dflow .da{ display:flex; align-items:center; gap:6px; font-weight:700; color:var(--pp); }
.dflow .da i{ width:10px; height:10px; border-radius:3px; flex:none; }
.dnote{ font-size:11.5px; color:var(--mut); line-height:1.45; margin:7px 0 0; }
.rolelist{ list-style:none; margin:6px 0 0; padding:0; display:flex; flex-direction:column; gap:6px; }
.rolelist li{ display:grid; grid-template-columns:10px auto; column-gap:8px; align-items:baseline; font-size:12.5px; }
.rolelist li i{ width:10px; height:10px; border-radius:3px; align-self:center; }
.rolelist li b{ color:var(--ink); }
.rolelist li span{ grid-column:2; color:var(--mut); font-size:11.5px; line-height:1.35; }
.seg.sizes button{ font-size:12.5px; padding:9px 10px; }
.sizenote{ display:block; color:var(--mut); font-size:11.5px; margin-top:6px; }
.lensgrp + .lensgrp{ margin-top:10px; }
.lensgl{ display:block; font-size:11px; font-weight:700; color:var(--mg); text-transform:uppercase; letter-spacing:.05em; margin-bottom:5px; }
.srcgrp + .srcgrp{ margin-top:12px; }
.srcgrp h4{ margin:0 0 6px; font-size:12.5px; color:var(--pp); }
.sources b{ color:var(--ink); font-weight:700; }
.helpbox .contact .mail{ color:var(--pp); font-weight:700; user-select:all; -webkit-user-select:all; }
.helpbox .contact .linkbtn{ font-size:12px; }

/* progress + error + banner */
.prog{ display:flex; align-items:center; gap:12px; background:#fff; border:1.5px solid var(--line); border-radius:12px; padding:16px 18px; font-size:14px; color:var(--pp); }
.prog .sp{ width:20px; height:20px; border:3px solid var(--soft2); border-top-color:var(--mg); border-radius:50%; animation:spin .8s linear infinite; flex:none; }
.prog .pn{ margin-left:auto; font-weight:700; }
@keyframes spin{ to{ transform:rotate(360deg); } }
.err{ background:#fdecec; border:1.5px solid #f3b7b7; color:#9a2b2b; border-radius:10px; padding:12px 15px; font-size:13.5px; margin-top:14px; }
.banner{ background:#fff6e9; border:1.5px solid #f0d29a; color:#8a5a12; border-radius:10px; padding:10px 14px; font-size:13px; margin-bottom:14px; }
.hint{ font-size:12.5px; color:var(--mut); background:var(--soft); border:1.5px solid var(--line); border-radius:9px; padding:10px 13px; margin:12px 0 0; display:flex; gap:9px; align-items:flex-start; line-height:1.45; }
.hint b{ color:var(--pp); }
.confirmbox{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; background:#fff8ec; border:1.5px solid #f0d29a; border-radius:11px; padding:12px 14px; font-size:13px; color:#7a5310; margin-top:12px; }

/* first look + closing */
.lookcard{ border-color:#f4c9e0; background:linear-gradient(180deg,#fff,#fff8fb); }
.look-h{ display:flex; gap:12px; align-items:center; margin-bottom:10px; }
.look-h .av{ width:38px; height:38px; }
.look-h b{ display:block; color:var(--pp); font-size:15px; }
.look-h span{ font-size:12.5px; color:var(--mut); }
.look-body{ font-size:14px; }

/* export + capture */
.exp{ display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
.expbtn{ display:flex; flex-direction:column; align-items:flex-start; gap:8px; text-align:left; background:#fff; border:1.5px solid var(--line); border-radius:13px; padding:18px; cursor:pointer; transition:.15s; font-family:inherit; }
.expbtn:hover{ border-color:var(--pp); background:var(--soft); }
.expbtn:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.expbtn .ei{ color:var(--mg); }
.expbtn b{ color:var(--pp); font-size:14px; }
.expbtn span{ font-size:12px; color:var(--mut); }
.summ{ background:var(--soft); border-radius:12px; padding:16px 18px; font-size:14px; line-height:1.55; border-left:3px solid var(--mg); margin-top:12px; }
.owner{ font-size:13px; color:var(--mut); font-style:italic; }
.basicsline{ font-size:13px; font-weight:700; color:var(--pp); margin-top:10px; }
.cap3{ display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:16px; }
.capcol{ border-radius:12px; padding:13px 14px; border:1.5px solid var(--line); background:#fff; }
.capcol.decisions{ border-top:4px solid var(--mg); }
.capcol.questions{ border-top:4px solid #e6b04f; }
.capcol.ideas{ border-top:4px solid var(--pp); }
.capcol h4{ margin:0 0 8px; font-size:13px; color:var(--pp); text-transform:uppercase; letter-spacing:.04em; font-family:var(--cond); }
.capcol ul{ margin:0; padding-left:17px; font-size:12.8px; } .capcol li{ margin-bottom:4px; }
.capcol .none{ font-size:12.5px; color:var(--mut); font-style:italic; }
.bigwarn{ display:flex; gap:12px; background:#fff6e9; border:1.5px solid #f0d29a; border-radius:12px; padding:13px 16px; font-size:13.5px; color:#7a5310; margin-bottom:16px; }
.bigwarn svg{ flex:none; }
.bigwarn b{ color:#6b470b; }
.fbcard{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:linear-gradient(90deg,#fdeef6,#fff); border:1.5px solid #f4c9e0; border-radius:13px; padding:16px 18px; }
.fbcard .fbi{ width:42px; height:42px; border-radius:11px; background:var(--mg); color:#fff; display:grid; place-items:center; flex:none; }
.fbcard .fbt{ min-width:180px; flex:1; }
.fbcard .fbt b{ color:var(--pp); font-size:14.5px; display:block; }
.fbcard .fbt span{ font-size:12.5px; color:var(--mut); }

.footnote{ text-align:center; font-size:11.5px; color:var(--mut); padding:26px 20px 10px; }
.collapse-h{ display:flex; align-items:center; justify-content:space-between; width:100%; gap:10px; background:var(--soft); border:1.5px solid var(--line); border-radius:11px; padding:12px 16px; cursor:pointer; font-family:var(--cond); font-weight:700; text-transform:uppercase; letter-spacing:.03em; color:var(--pp); font-size:14px; text-align:left; }
.collapse-h:hover{ border-color:var(--pp); }
.collapse-h:focus-visible{ outline:3px solid var(--ring); outline-offset:2px; }
.caret{ transition:transform .2s ease; color:var(--mg); font-size:15px; line-height:1; }
.caret.up{ transform:rotate(180deg); }

/* modal + toast */
.modal-bg{ position:fixed; inset:0; background:rgba(38,25,43,.45); display:grid; place-items:center; z-index:50; padding:16px; }
.modal{ background:#fff; border-radius:14px; max-width:600px; width:100%; padding:20px 22px; max-height:88vh; overflow:auto; box-shadow:0 12px 40px rgba(0,0,0,.25); }
.modal-h{ display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px; }
.modal-h b{ font-family:var(--cond); text-transform:uppercase; letter-spacing:.03em; color:var(--pp); font-size:17px; }
.xbtn{ border:0; background:var(--soft2); color:var(--pp); width:30px; height:30px; border-radius:50%; font-size:17px; font-weight:700; cursor:pointer; }
.mono{ font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:11.5px; min-height:180px; }
.pastebox{ margin-top:14px; font-size:13px; }
.pastebox summary{ cursor:pointer; color:var(--pp); font-weight:700; }
.toast{ position:fixed; left:50%; bottom:18px; transform:translateX(-50%); background:var(--pp); color:#fff; padding:11px 18px; border-radius:10px; font-size:13px; z-index:60; box-shadow:0 6px 20px rgba(0,0,0,.2); max-width:min(92vw,560px); text-align:center; }

@media (max-width:900px){
  .split{ grid-template-columns:1fr; }
}
@media (max-width:820px){
  .grid2,.choices,.choices.three,.exp,.expect,.cap3{ grid-template-columns:1fr; }
  .steps4{ grid-template-columns:1fr 1fr; }
  .qgrid{ grid-template-columns:1fr 1fr; }
  .qlegend{ grid-template-columns:1fr 1fr; }
  .ftitle{ font-size:20px; } .hero h2{ font-size:24px; }
  .sessbar{ margin-left:0; }
}
@media (max-width:560px){
  .fwrap{ padding:16px; }
  .fhead-in{ padding:14px 16px; }
  .qgrid,.wfoot{ grid-template-columns:1fr; }
  .cqrow{ grid-template-columns:1fr 1fr; }
  .qlegend{ grid-template-columns:1fr; }
  .steps4{ grid-template-columns:1fr; }
  .mixed{ grid-template-columns:1fr 1fr; }
  .hero::after{ width:110px; }
  .hero{ padding:24px 20px; }
  .card{ padding:18px 16px; }
  .step{ padding:8px 10px; font-size:12px; }
  .msg{ max-width:92%; }
  .wedit-sel{ grid-template-columns:1fr; }
  .chatbar{ flex-direction:column; }
  .sessbar{ gap:5px; }
  .schip{ padding:5px 9px; font-size:11.5px; }
  .sessbar .btn-sm{ padding:6px 10px; font-size:12px; }
}
@media (prefers-reduced-motion:reduce){
  .fapp *{ transition:none !important; animation:none !important; }
}
@media print{
  .no-print{ display:none !important; }
  .fapp{ background:#fff; }
  .fwrap{ max-width:none; padding:0; }
  .card{ border:none; padding:0; }
  .weekcard{ break-inside:avoid; }
}
`;

/* ---------- icons ---------- */
function Chevron({ s = 12 }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4l8 8-8 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
const sv = (children, size = 20) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">{children}</svg>;
const I = {
  existing: sv(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" strokeWidth="1.8"/><path d="M14 3v6h6M8 14l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></>, 22),
  newdoc: sv(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" strokeWidth="1.8"/><path d="M14 3v6h6M12 12v6M9 15h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>, 22),
  related: sv(<><circle cx="6" cy="7" r="3" stroke="currentColor" strokeWidth="1.8"/><circle cx="18" cy="7" r="3" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="18" r="3" stroke="currentColor" strokeWidth="1.8"/><path d="M8.5 9l2.2 6.3M15.5 9l-2.2 6.3M9 7h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>, 22),
  up: sv(<><path d="M12 16V4m0 0L7 9m5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>, 26),
  warn: sv(<><path d="M12 3 2 20h20L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M12 10v4m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>),
  doc: sv(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" strokeWidth="1.8"/><path d="M14 3v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>, 24),
  ext: sv(<path d="M14 4h6v6M20 4l-9 9M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>, 18),
  compass: sv(<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><path d="M15.5 8.5l-2 5-5 2 2-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></>, 18),
  compassL: sv(<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></>, 18),
  check: sv(<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>, 14),
  q: sv(<><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.2-1.5 2.2v.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M12 18h.01" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></>, 14),
  bulb: sv(<><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></>, 14),
  save: sv(<><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8 3v5h7V3M8 21v-7h8v7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></>, 16),
  saveL: sv(<><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8 3v5h7V3M8 21v-7h8v7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></>, 24),
  open: sv(<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></>, 16),
  copy: sv(<><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.8"/></>, 24),
  undo: sv(<path d="M9 7H5V3M5.5 7.5A8 8 0 1 1 4 14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>, 15),
  info: sv(<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><path d="M12 11v6M12 7.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></>, 14),
};

/* ---------- small components ---------- */
function QuadrantBar({ mix, lang, title, delta }) {
  const cells = blocks20(mix);
  return (
    <div className="qbar">
      {title && <div className="qbar-title">{title}</div>}
      <div className="qblocks" role="img" aria-label={QK.map((k) => `${TR(lang, Q[k].nl, Q[k].en)} ${mix[k]} ${TR(lang, "procent", "percent")}`).join(", ")}>
        {cells.map((k, i) => <span key={i} className="qcell" style={{ background: Q[k].c }} />)}
      </div>
      <div className="qlegend">
        {QK.map((k) => (
          <div key={k} className="qchip">
            <span className="dot" style={{ background: Q[k].c }} />
            <b>{Q[k].abbr}</b>
            <span className="qpct">{mix[k]}%{delta && delta[k] !== 0 ? <em className={delta[k] > 0 ? "up" : "down"}>{delta[k] > 0 ? "▲" : "▼"}{Math.abs(delta[k])}</em> : null}</span>
            <span className="qname">{TR(lang, Q[k].nl, Q[k].en)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function RoleBar({ roles, lang }) {
  const total = ROLES.reduce((a, r) => a + (Number(roles[r.key]) || 0), 0) || 1;
  return (
    <div className="rolewrap">
      <div className="rolebar">
        {ROLES.map((r) => {
          const pct = ((Number(roles[r.key]) || 0) / total) * 100;
          return pct > 0 ? <span key={r.key} style={{ width: pct + "%", background: r.c }} title={TR(lang, r.nl, r.en) + " " + Math.round(pct) + "%"} /> : null;
        })}
      </div>
      <div className="rolelegend">
        {ROLES.map((r) => (
          <span key={r.key} className="rl"><i style={{ background: r.c }} />{TR(lang, r.nl, r.en)} {Math.round(((Number(roles[r.key]) || 0) / total) * 100)}%</span>
        ))}
      </div>
    </div>
  );
}
function PhasePill({ phase, lang }) {
  const idx = phaseIndexOf(phase);
  const label = idx >= 0 ? TR(lang, PHASES[idx].nl, PHASES[idx].en) : clean(phase);
  if (!label) return null;
  return <span className="phase">{idx >= 0 && <b>{idx + 1}</b>}{label}</span>;
}
function CoachText({ text }) {
  const blocks = String(text || "").replace(/\r/g, "").split(/\n{2,}/);
  const inline = (s, k) => s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (/^\*\*[^*]+\*\*$/.test(p) ? <strong key={k + "-" + i}>{p.slice(2, -2)}</strong> : <React.Fragment key={k + "-" + i}>{p}</React.Fragment>));
  return (
    <div className="ctext">
      {blocks.map((b, bi) => {
        const lines = b.split("\n").filter((l) => l.trim());
        if (!lines.length) return null;
        if (lines.every((l) => /^\s*([-•*]|\d+[.)])\s+/.test(l))) {
          return <ul key={bi}>{lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*([-•*]|\d+[.)])\s+/, ""), bi + "-" + li)}</li>)}</ul>;
        }
        return <p key={bi}>{lines.map((l, li) => <React.Fragment key={li}>{li > 0 && <br />}{inline(l, bi + "-" + li)}</React.Fragment>)}</p>;
      })}
    </div>
  );
}
function CoachAvatar() { return <span className="av" aria-hidden="true">{I.compassL}</span>; }
function noteLabel(n, lang) {
  if (n.type === "decision") return TR(lang, "Besluit", "Decision");
  if (n.type === "question") return TR(lang, "Open vraag", "Open question");
  if (n.type === "fact") { const f = FACT_LABEL[n.field] || ["Basis", "Basics"]; return TR(lang, "Basis · " + f[0], "Basics · " + f[1]); }
  return TR(lang, "Idee", "Idea");
}
function NoteChips({ m, lang, onNote, disabled }) {
  if (!m.notes || !m.notes.length) return null;
  return (
    <div className="notes">
      <span className="notes-l">{TR(lang, "Bewaren in je kompas?", "Keep in your compass?")}</span>
      {m.notes.map((n) => (
        <button key={n.id} className={"nchip" + (n.added ? " added" : "")} disabled={n.added || disabled} onClick={() => onNote(m.id, n.id)} title={n.added ? TR(lang, "Staat in je kompas", "In your compass") : TR(lang, "Klik om te bewaren", "Click to keep")}>
          {n.added ? "✓ " : "+ "}<b>{noteLabel(n, lang)}:</b> {n.text}
        </button>
      ))}
    </div>
  );
}
function ChatPanel({ chat, busy, busyLabel, lang, unit, onNote, onApply, onDismiss, onRetry, chatRef, emptyText, canApply }) {
  const tr = (nl, en) => TR(lang, nl, en);
  let retryIdx = -1;
  for (let i = chat.length - 1; i >= 0; i--) { if (!chat[i].local) break; if (chat[i].retry) { retryIdx = i; break; } }
  const affected = (o) => {
    const nums = [...new Set(o.updates.map((u) => Number(u.week)).filter((n) => n > 0))].sort((a, b) => a - b);
    return nums.length ? unitName(unit, lang, nums.length > 1) + " " + nums.join(", ") : "";
  };
  return (
    <div className="chat" ref={chatRef} role="log" aria-live="polite" aria-label={tr("Gesprek met de coach", "Conversation with the coach")}>
      {chat.length === 0 && !busy && <div className="mrow a"><CoachAvatar /><div className="msg a"><CoachText text={emptyText} /></div></div>}
      {chat.map((m, idx) => {
        if (m.kind === "divider") return <div key={m.id} className="divider"><span>{m.text}</span></div>;
        const isU = m.role === "user";
        return (
          <div key={m.id} className={"mrow " + (isU ? "u" : "a")}>
            {!isU && <CoachAvatar />}
            <div className={"msg " + (isU ? "u" : "a") + (m.local ? " local" : "")}>
              {isU ? m.text : <CoachText text={m.text} />}
              {!isU && <NoteChips m={m} lang={lang} onNote={onNote} />}
              {!isU && m.options && m.options.length > 0 && (
                <div className="opts">
                  <div className="opts-l">{tr("Mogelijkheden – jij kiest", "Possibilities – you choose")}</div>
                  {m.options.map((o) => (
                    <div key={o.id} className={"opt" + (o.applied ? " applied" : "") + (o.dismissed ? " dismissed" : "")}>
                      <h4>{o.title}</h4>
                      {o.why && <p>{o.why}</p>}
                      {affected(o) && <div className="ow">{tr("Raakt: ", "Affects: ")}{affected(o)}</div>}
                      <div className="oa">
                        {o.applied ? <span className="okl">{"✓ "}{tr("Toegepast in je schets (als suggestie)", "Applied to your sketch (as a suggestion)")}</span>
                          : o.dismissed ? <span className="mutl">{tr("Niet gekozen", "Not chosen")}</span>
                          : <>
                              {o.updates.length > 0 && canApply && <button className="btn btn-sm btn-primary" disabled={busy} onClick={() => onApply(m.id, o.id)}>{tr("Pas toe in schets", "Apply to sketch")}</button>}
                              <button className="btn btn-sm btn-ghost" disabled={busy} onClick={() => onDismiss(m.id, o.id)}>{tr("Niet nu", "Not now")}</button>
                            </>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {m.local && m.retry && idx === retryIdx && <div style={{ marginTop: 8 }}><button className="linkbtn" onClick={onRetry} disabled={busy}>{tr("Opnieuw proberen", "Try again")}</button></div>}
            </div>
          </div>
        );
      })}
      {busy && <div className="mrow a"><CoachAvatar /><div className="msg a"><span className="typing" aria-hidden="true"><i /><i /><i /></span><span className="busyl">{busyLabel}</span></div></div>}
    </div>
  );
}
function ChatInput({ lang, value, setValue, onSend, disabled, placeholder }) {
  const send = () => { if (!disabled && value.trim()) onSend(value); };
  return (
    <div className="chatbar">
      <textarea className="ta" rows={2} value={value} placeholder={placeholder} disabled={disabled} aria-label={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
      <button className="btn btn-purple" disabled={disabled || !value.trim()} onClick={send}>{TR(lang, "Stuur", "Send")}</button>
    </div>
  );
}
function RhythmStrip({ weeks, count, unit, lang, onJump }) {
  const byNo = new Map((weeks || []).map((w) => [w.week, w]));
  const cols = Array.from({ length: count }, (_, i) => i + 1);
  return (
    <div>
      <div className="rhythm-wrap">
        <div className="rlab" aria-hidden="true">{QK.map((k) => <span key={k} style={{ color: Q[k].c }}>{k}</span>)}</div>
        <div className="rhythm">
          {cols.map((n) => {
            const w = byNo.get(n);
            const pi = w ? phaseIndexOf(w.phase) : -1;
            const used = w ? QK.filter((k) => filled(w[k])) : [];
            const label = `${unitName(unit, lang, false)} ${n}: ` + (used.length ? used.join(", ") : TR(lang, "nog leeg", "empty")) + (w && w.status === "chosen" ? " · " + TR(lang, "gekozen", "kept") : " · " + TR(lang, "suggestie", "suggestion"));
            return (
              <button key={n} className="rcol" title={label} aria-label={label} onClick={() => onJump && onJump(n)}>
                {QK.map((k) => <span key={k} className="rcell" style={{ background: w && filled(w[k]) ? Q[k].c : undefined }} />)}
                <span className="rph" style={{ background: pi >= 0 ? PHASE_C[pi] : "var(--soft2)" }} />
                <span className="rnum">{n}</span>
                <span className={"rdot" + (w && w.status === "chosen" ? " c" : "")} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="rleg">
        {QK.map((k) => <span key={k}><i style={{ background: Q[k].c }} />{TR(lang, Q[k].nl, Q[k].en)}</span>)}
        <span>{TR(lang, "Leerproces: stap 1", "Learning process: step 1")}<span className="grad" />6</span>
        <span><span className="dot" style={{ background: "var(--mg)" }} />{TR(lang, "gekozen", "kept")}</span>
        <span><span className="dot" style={{ border: "1.5px solid #bfa8c4" }} />{TR(lang, "suggestie", "suggestion")}</span>
      </div>
    </div>
  );
}
function WeekCard({ w, lang, unit, editing, onEdit, onCancel, onSave, onToggle, onDiscuss, flash, disabled }) {
  const [draft, setDraft] = useState(w);
  useEffect(() => { if (editing) setDraft(w); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  const tr = (nl, en) => TR(lang, nl, en);
  const chosen = w.status === "chosen";
  const uName = unitName(unit, lang, false);
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  if (editing) {
    const rk = roleKeyOf(draft.role) || "";
    const pi = phaseIndexOf(draft.phase);
    return (
      <div id={"wk-" + w.week} className="weekcard editing">
        <div className="wedit-top">
          <span className="wno">{uName} {w.week}</span>
          <input className="inp" value={draft.theme || ""} onChange={(e) => set("theme", e.target.value)} placeholder={tr("Thema", "Theme")} aria-label={tr("Thema", "Theme")} />
        </div>
        <div className="wedit-sel">
          <select className="sel" value={pi >= 0 ? String(pi) : ""} onChange={(e) => set("phase", e.target.value === "" ? "" : PHASES[Number(e.target.value)].key)} aria-label={tr("Leerproces-stap", "Learning-process step")}>
            <option value="">{tr("Leerproces-stap: geen", "Learning-process step: none")}</option>
            {PHASES.map((p, i) => <option key={i} value={String(i)}>{i + 1}. {tr(p.nl, p.en)}</option>)}
          </select>
          <select className="sel" value={rk} onChange={(e) => { const r = ROLES.find((x) => x.key === e.target.value); set("role", r ? r.nl : ""); }} aria-label={tr("Rol", "Role")}>
            <option value="">{tr("Rol: geen", "Role: none")}</option>
            {ROLES.map((r) => <option key={r.key} value={r.key}>{tr(r.nl, r.en)}</option>)}
          </select>
        </div>
        <div className="qgrid">
          {QK.map((k) => (
            <div className="qc" key={k} style={{ borderTopColor: Q[k].c }}>
              <div className="qc-l" style={{ color: Q[k].c }}>{Q[k].abbr}<em>{tr(Q[k].sub_nl, Q[k].sub_en)}</em></div>
              <textarea className="ta sm" value={draft[k] || ""} onChange={(e) => set(k, e.target.value)} aria-label={Q[k].abbr} placeholder={tr("leeg laten = geen activiteit", "leave empty = no activity")} />
            </div>
          ))}
        </div>
        <div className="wfoot">
          <div className="wf"><span className="wf-l">{tr("Feedback & waarderen", "Feedback & appraisal")}</span><textarea className="ta sm" value={draft.assessment || ""} onChange={(e) => set("assessment", e.target.value)} aria-label={tr("Feedback & waarderen", "Feedback & appraisal")} /></div>
          <div className="wf"><span className="wf-l">{tr("Beroepspraktijk", "Professional practice")}</span><textarea className="ta sm" value={draft.practice || ""} onChange={(e) => set("practice", e.target.value)} aria-label={tr("Beroepspraktijk", "Professional practice")} /></div>
        </div>
        <div className="wact">
          <button className="btn btn-sm btn-primary" onClick={() => onSave(draft, true)}>{"✓ "}{tr("Opslaan & kiezen", "Save & keep")}</button>
          <button className="btn btn-sm btn-ghost" onClick={() => onSave(draft, false)}>{tr("Opslaan", "Save")}</button>
          <button className="btn btn-sm btn-ghost" onClick={onCancel}>{tr("Annuleren", "Cancel")}</button>
        </div>
      </div>
    );
  }
  const cell = (v) => {
    const c = clean(v);
    if (!c) return <span className="dash">{"–"}</span>;
    if (isOpenCell(c)) return <span className="openq">{c}</span>;
    return c;
  };
  return (
    <div id={"wk-" + w.week} className={"weekcard " + (chosen ? "chosen" : "sugg") + (flash ? " flash" : "")}>
      <div className="wtop">
        <div className="wtl"><span className="wno">{uName} {w.week}</span><span className="wtheme">{clean(w.theme)}</span></div>
        <div className="wtr">
          <PhasePill phase={w.phase} lang={lang} />
          {clean(w.role) ? <span className="roletag">{roleLabel(w.role, lang)}</span> : null}
          <span className={"wstat " + (chosen ? "c" : "s")}>{chosen ? "✓ " + tr("Gekozen", "Kept") : tr("Suggestie", "Suggestion")}</span>
        </div>
      </div>
      <div className="qgrid">
        {QK.map((k) => (
          <div className="qc" key={k} style={{ borderTopColor: Q[k].c }}>
            <div className="qc-l" style={{ color: Q[k].c }}>{Q[k].abbr}<em>{tr(Q[k].sub_nl, Q[k].sub_en)}</em></div>
            <div className="qc-t">{cell(w[k])}</div>
          </div>
        ))}
      </div>
      <div className="wfoot">
        <div className="wf"><span className="wf-l">{tr("Feedback & waarderen", "Feedback & appraisal")}</span><div>{cell(w.assessment)}</div></div>
        <div className="wf"><span className="wf-l">{tr("Beroepspraktijk", "Professional practice")}</span><div>{cell(w.practice)}</div></div>
      </div>
      <div className="wact no-print">
        <button className={"wbtn" + (chosen ? "" : " keep")} onClick={onToggle} disabled={disabled} aria-pressed={chosen}>{chosen ? tr("Terug naar suggestie", "Back to suggestion") : "✓ " + tr("Kies deze", "Keep this")}</button>
        <button className="wbtn" onClick={onEdit} disabled={disabled}>{"✎ "}{tr("Bewerk", "Edit")}</button>
        <button className="wbtn" onClick={onDiscuss} disabled={disabled}>{tr("Bespreek met de coach", "Discuss with the coach")}</button>
        {w.edited && <span className="edited">{tr("door jou aangepast", "edited by you")}</span>}
      </div>
    </div>
  );
}
function MixEditor({ mix, onChange, lang }) {
  const step = (k, dir) => {
    const m = { ...mix };
    if (dir > 0) {
      if (m[k] >= 100) return;
      const other = QK.filter((x) => x !== k && m[x] >= 5).sort((a, b) => m[b] - m[a])[0];
      if (!other) return;
      m[other] -= 5; m[k] += 5;
    } else {
      if (m[k] < 5) return;
      const other = QK.filter((x) => x !== k).sort((a, b) => m[a] - m[b])[0];
      m[other] += 5; m[k] -= 5;
    }
    onChange(m);
  };
  return (
    <div>
      <div className="mixed">
        {QK.map((k) => (
          <div className="mxr" key={k} style={{ borderTopColor: Q[k].c }}>
            <span className="ml" style={{ color: Q[k].c }}>{Q[k].abbr}<br /><span style={{ color: "var(--mut)", fontWeight: 500 }}>{TR(lang, Q[k].nl, Q[k].en)}</span></span>
            <span className="mv" style={{ color: Q[k].c }}>{mix[k]}%</span>
            <span className="mb">
              <button onClick={() => step(k, -1)} disabled={mix[k] < 5} aria-label={TR(lang, "Minder ", "Less ") + k}>{"−"}</button>
              <button onClick={() => step(k, 1)} disabled={mix[k] >= 100} aria-label={TR(lang, "Meer ", "More ") + k}>+</button>
            </span>
          </div>
        ))}
      </div>
      <QuadrantBar mix={mix} lang={lang} title={TR(lang, "Jouw accenten", "Your emphasis")} />
    </div>
  );
}
function SizePicker({ lang, ctx, setC }) {
  const cur = sizeOf(ctx);
  return (
    <div>
      <div className="seg sizes">
        {SIZES.map((z) => {
          const on = z === cur;
          return <button key={z.ects + "-" + z.weeks} className={on ? "on" : ""} aria-pressed={on} onClick={() => { setC("ects", z.ects); setC("weeks", z.weeks); }}>{TR(lang, z.nl, z.en)}</button>;
        })}
      </div>
      {cur.only_nl && <small className="sizenote">{TR(lang, "Let op: ", "Note: ")}{TR(lang, cur.only_nl, cur.only_en)} (Kader TGO, 2026)</small>}
      <small className="sizenote">{TR(lang, "Deeltijd met 30 ECTS over een studiejaar? Schets dan per semester – een schets heeft maximaal 20 weken.", "Part-time with 30 ECTS over a study year? Sketch per semester – a sketch has at most 20 weeks.")}</small>
    </div>
  );
}
function Field({ id, label, value, onChange, ta, placeholder }) {
  return (
    <div className="field">
      <label className="lbl" htmlFor={"f-" + id}>{label}</label>
      {ta
        ? <textarea id={"f-" + id} className="ta sm" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        : <input id={"f-" + id} className="inp" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />}
    </div>
  );
}
function ContextForm({ lang, ctx, setC, setCQ, mode }) {
  const tr = (nl, en) => TR(lang, nl, en);
  const isEvL = mode !== "related";
  return (
    <div className="ctxform">
      <div className="note">{tr("Alles is optioneel – vul in wat je al weet. De coach kan er ook naar vragen, en je kunt voorstellen uit het gesprek hier laten landen.", "Everything is optional – fill in what you already know. The coach may also ask, and you can let suggestions from the conversation land here.")}</div>
      <div className="grid1">
        {!isEvL && <Field id="relDesc" label={tr("Je ontwerpvraag", "Your design question")} value={ctx.relDesc} onChange={(v) => setC("relDesc", v)} placeholder={tr("bv. een projectweek rond een echte opdrachtgever", "e.g. a project week around a real client")} />}
        <Field id="programme" label={tr("Opleiding", "Programme")} value={ctx.programme} onChange={(v) => setC("programme", v)} placeholder={tr("bv. International Business", "e.g. International Business")} />
        {isEvL && <Field id="name" label={tr("Naam EvL", "EvL name")} value={ctx.name} onChange={(v) => setC("name", v)} placeholder={tr("bv. Financieel Management", "e.g. Financial Management")} />}
        {isEvL && (
          <div className="field"><span className="lbl">{tr("Fase", "Phase")}</span>
            <div className="seg">
              {STUDY_PHASES.map((p) => <button key={p.key} className={ctx.phase === p.key ? "on" : ""} onClick={() => setC("phase", p.key)} aria-pressed={ctx.phase === p.key}>{tr(p.nl, p.en)}</button>)}
            </div>
          </div>
        )}
        {isEvL && (
          <div className="field"><span className="lbl">{tr("Omvang", "Size")}</span>
            <SizePicker lang={lang} ctx={ctx} setC={setC} />
          </div>
        )}
        <Field id="outcomes" ta label={isEvL ? tr("(Beoogde) leeruitkomsten", "(Intended) learning outcomes") : tr("Doelen of leeruitkomsten", "Goals or learning outcomes")} value={ctx.outcomes} onChange={(v) => setC("outcomes", v)} placeholder={tr("Wat moeten studenten aan het eind kennen, kunnen en laten zien?", "What must students know, be able to do and show at the end?")} />
        <Field id="topics" ta label={tr("Onderwerpen, thema's en kennisgebieden", "Topics, themes and knowledge areas")} value={ctx.topics} onChange={(v) => setC("topics", v)} placeholder={tr("Scheid met komma's of nieuwe regels", "Separate with commas or new lines")} />
        <Field id="prior" label={tr("Studenten & voorkennis", "Students & prior knowledge")} value={ctx.prior} onChange={(v) => setC("prior", v)} placeholder={tr("bv. basiskennis, ~120 studenten", "e.g. basic knowledge, ~120 students")} />
        <Field id="relation" label={tr("Samenhang met andere onderdelen", "Relation to other units")} value={ctx.relation} onChange={(v) => setC("relation", v)} placeholder={tr("Wat komt ervoor en erna?", "What comes before and after?")} />
        <Field id="practice" ta label={tr("Rol van beroepspraktijk / werkveld", "Role of professional practice / field")} value={ctx.practice} onChange={(v) => setC("practice", v)} placeholder={tr("Authentieke opdrachten, externe partners, gastexperts…", "Authentic assignments, external partners, guest experts…")} />
        <Field id="constraints" ta label={tr("Eisen, randvoorwaarden of aandachtspunten", "Requirements, constraints or points of attention")} value={ctx.constraints} onChange={(v) => setC("constraints", v)} placeholder={tr("bv. roosters, lokalen, teamgrootte, toetsregels", "e.g. timetables, rooms, team size, assessment rules")} />
        {mode === "existing" && (
          <>
            <Field id="currentStructure" ta label={tr("Huidige structuur", "Current structure")} value={ctx.currentStructure} onChange={(v) => setC("currentStructure", v)} placeholder={tr("Weken, contacturen vs. zelfstudie, toetsvormen en timing…", "Weeks, contact hours vs. self-study, assessment forms and timing…")} />
            <div className="field">
              <span className="lbl">{tr("Huidige vier-kwadranten verdeling (schatting)", "Current four-quadrant split (estimate)")}</span>
              <div className="cqrow">
                {QK.map((k) => (
                  <div className="cqbox" key={k}><label htmlFor={"cq-" + k} style={{ color: Q[k].c }}>{k}</label><input id={"cq-" + k} className="inp" type="number" min="0" max="100" value={ctx.cq[k]} onChange={(e) => setCQ(k, Number(e.target.value))} /></div>
                ))}
              </div>
              <small style={{ color: "var(--mut)", fontSize: 11.5 }}>{tr("Wordt omgerekend naar 100%. Nu: ", "Normalised to 100%. Now: ")}{QK.map((k) => normalizeMix(ctx.cq)[k] + "%").join(" / ")}</small>
            </div>
            <Field id="materials" ta label={tr("Materialen & tools", "Materials & tools")} value={ctx.materials} onChange={(v) => setC("materials", v)} placeholder={tr("Handboeken, platforms, apps, simulaties…", "Textbooks, platforms, apps, simulations…")} />
            <Field id="issues" ta label={tr("Sterke punten, knelpunten & verbeterwensen", "Strengths, bottlenecks & improvement wishes")} value={ctx.issues} onChange={(v) => setC("issues", v)} />
          </>
        )}
      </div>
    </div>
  );
}
function CompassPanel({ lang, compass, onAdd, onRemove, onPromote, onReopen, top, footer }) {
  const tr = (nl, en) => TR(lang, nl, en);
  const [drafts, setDrafts] = useState({ decisions: "", questions: "", ideas: "" });
  const SECS = [
    { key: "decisions", nl: "Besluiten", en: "Decisions", hnl: "Wat jíj hebt besloten – de coach houdt zich hieraan", hen: "What you have decided – the coach respects this", icon: I.check },
    { key: "questions", nl: "Open vragen", en: "Open questions", hnl: "Nog niet besloten – mag gerust open blijven", hen: "Not decided yet – fine to leave open", icon: I.q },
    { key: "ideas", nl: "Ideeën", en: "Ideas", hnl: "Mogelijkheden om te onthouden", hen: "Possibilities to remember", icon: I.bulb },
  ];
  const add = (k) => { const t = drafts[k].trim(); if (!t) return; onAdd(k, t); setDrafts((d) => ({ ...d, [k]: "" })); };
  return (
    <div className="card compass">
      <h3 className="stitle"><span className="chev">{I.compass}</span>{tr("Ontwerpkompas", "Design compass")}</h3>
      <p className="lead sm">{tr("Wat staat vast, wat is nog open? Jij bepaalt wat hier komt.", "What is settled, what is still open? You decide what goes here.")}</p>
      {top}
      {SECS.map((s) => {
        const items = compass[s.key] || [];
        return (
          <div className={"csec " + s.key} key={s.key}>
            <div className="csec-h"><span className="ci">{s.icon}</span><span>{tr(s.nl, s.en)}</span><span className="cnt">{items.length}</span></div>
            <div className="csec-sub">{tr(s.hnl, s.hen)}</div>
            {items.length > 0 && (
              <div className="citems">
                {items.map((it) => (
                  <div className={"citem " + s.key} key={it.id}>
                    <span className="ct">{it.text}</span>
                    <span className="cbtns">
                      {s.key !== "decisions" && <button className="mini" title={tr("Maak hier een besluit van", "Make this a decision")} aria-label={tr("Maak hier een besluit van", "Make this a decision")} onClick={() => onPromote(s.key, it.id)}>{"✓"}</button>}
                      {s.key === "decisions" && <button className="mini" title={tr("Toch weer open", "Reopen")} aria-label={tr("Toch weer open", "Reopen")} onClick={() => onReopen(it.id)}>{"↺"}</button>}
                      <button className="mini" title={tr("Verwijderen", "Remove")} aria-label={tr("Verwijderen", "Remove")} onClick={() => onRemove(s.key, it.id)}>{"×"}</button>
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="cadd">
              <input className="inp" value={drafts[s.key]} onChange={(e) => { const v = e.target.value; setDrafts((d) => ({ ...d, [s.key]: v })); }}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(s.key); } }}
                placeholder={tr("Zelf toevoegen…", "Add your own…")} aria-label={tr(s.nl, s.en) + " – " + tr("toevoegen", "add")} />
              <button className="mini add" onClick={() => add(s.key)} aria-label={tr("Toevoegen", "Add")}>+</button>
            </div>
          </div>
        );
      })}
      {footer}
    </div>
  );
}
function SourcesCard({ lang }) {
  const [open, setOpen] = useState(false);
  const tr = (nl, en) => TR(lang, nl, en);
  const groups = [
    { key: "fontys", nl: "Fontys-kaders en handreikingen", en: "Fontys frameworks and guides" },
    { key: "ext", nl: "Blend en werkvormen", en: "Blend and work forms" },
  ];
  return (
    <div className="card no-print">
      <button className="collapse-h" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{tr("Bronnen van de coach", "The coach's sources")} ({SOURCES.length})</span>
        <span className={"caret " + (open ? "up" : "")}>{"▾"}</span>
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          <p className="lead sm">{tr("De coach verwijst alleen naar deze bronnen, met de korte verwijzing tussen haakjes. Voor wat jouw opleiding precies afspreekt, zijn de OER en het toetsbeleid leidend.", "The coach only refers to these sources, using the short reference in brackets. For what your programme agrees exactly, the OER (teaching and examination regulations) and assessment policy are leading.")}</p>
          {groups.map((g) => (
            <div key={g.key} className="srcgrp">
              <h4>{tr(g.nl, g.en)}</h4>
              <ol className="sources">{SOURCES.filter((x) => x.grp === g.key).map((x) => <li key={x.ref}><b>({x.ref})</b> {x.full}</li>)}</ol>
            </div>
          ))}
          <div className="srcgrp"><a className="srclink" href={SHAREPOINT} target="_blank" rel="noreferrer">{tr("Fontys-documenten op SharePoint", "Fontys documents on SharePoint")}</a></div>
        </div>
      )}
    </div>
  );
}
function BuildingBlocks({ lang }) {
  const [open, setOpen] = useState(false);
  const tr = (nl, en) => TR(lang, nl, en);
  const flow = [
    { q: tr("Vraagt de leeruitkomst om echte, directe ervaring?", "Does the outcome need real, direct experience?"), a: tr("Ja: Live Synchroon", "Yes: Live Synchronous"), k: "LSL" },
    { q: tr("Zo niet: vraagt het om actieve deelname of rollenspel?", "If not: does it need active participation or role-play?"), a: tr("Ja: Virtueel Synchroon", "Yes: Virtual Synchronous"), k: "VSL" },
    { q: tr("Zo niet:", "If not:"), a: tr("Asynchroon – zelfsturend of samen", "Asynchronous – self-directed or together"), k: "SAL", k2: "CAL" },
  ];
  return (
    <div className="card">
      <button className="collapse-h" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{tr("Bouwstenen: kwadranten, leerstappen & rollen", "Building blocks: quadrants, steps & roles")}</span>
        <span className={"caret " + (open ? "up" : "")}>{"▾"}</span>
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          <div className="qmodel">
            <div className="qaxis">{tr("Synchroon · zelfde tijd", "Synchronous · same time")}</div>
            <div className="q2x2">
              {QK.map((k) => (
                <div className="qt" key={k} style={{ borderTopColor: Q[k].c }}>
                  <b style={{ color: Q[k].c }}>{Q[k].abbr}</b>
                  <span>{TR(lang, Q[k].nl, Q[k].en)}</span>
                  <em>{TR(lang, Q[k].sub_nl, Q[k].sub_en)}</em>
                </div>
              ))}
            </div>
            <div className="qaxis">{tr("Asynchroon · eigen tijd", "Asynchronous · own time")}</div>
          </div>
          <div className="qbar-title" style={{ marginTop: 14 }}>{tr("Welk kwadrant past? Een denkhulp", "Which quadrant fits? A thinking aid")}</div>
          <ol className="dflow">
            {flow.map((f, i) => (
              <li key={i}><span className="dq">{f.q}</span><span className="da"><i style={{ background: Q[f.k].c }} />{f.k2 && <i style={{ background: Q[f.k2].c }} />}{f.a}</span></li>
            ))}
          </ol>
          <p className="dnote">{tr("Onthouden, begrijpen en analyseren passen vaak asynchroon; toepassen, evalueren en creëren vaak synchroon. Het model komt uit een andere context en kijkt alleen naar tijd en plaats – weeg het mee, maar het is geen regel.", "Remembering, understanding and analysing often fit asynchronous; applying, evaluating and creating often synchronous. The model comes from another context and only looks at time and place – weigh it, but it is not a rule.")}</p>
          <div className="qbar-title" style={{ marginTop: 14 }}>{tr("Zes stappen: navigeren door het leerproces", "Six steps: navigating the learning process")}</div>
          <ol className="six">
            {PHASES.map((p, i) => <li key={i}><span style={{ background: PHASE_C[i], color: i > 2 ? "#fff" : "var(--pp)" }}>{i + 1}</span>{TR(lang, p.nl, p.en)}</li>)}
          </ol>
          <p className="dnote">{tr("Feedback, waarderen en evalueren lopen door alle stappen; floreren is het tweede perspectief naast navigeren.", "Feedback, appraisal and evaluation run through all steps; flourishing is the second perspective next to navigating.")}</p>
          <div className="qbar-title" style={{ marginTop: 14 }}>{tr("Rollen", "Roles")}</div>
          <ul className="rolelist">
            {ROLES.map((r) => <li key={r.key}><i style={{ background: r.c }} /><b>{TR(lang, r.nl, r.en)}</b><span>{TR(lang, r.dnl, r.den)}</span></li>)}
          </ul>
          <div className="src-mini">Chaeruman et al. (2018) {"·"} {tr("Handreiking navigeren en floreren (2026)", "Handreiking navigeren en floreren (2026)")} {"·"} Kader Studentcoaching (2025) {"·"} Kader Toetskwaliteit (2026)</div>
        </div>
      )}
    </div>
  );
}

/* ---------- main component ---------- */
const AI_INFO = {
  unknown: { cls: "", nl: "Coach: nog niet actief", en: "Coach: not active yet" },
  ok: { cls: "ok", nl: "Coach verbonden", en: "Coach connected" },
  signin: { cls: "bad", nl: "Log in bij Claude", en: "Sign in to Claude" },
  limit: { cls: "warn", nl: "Limiet bereikt", en: "Limit reached" },
  busy: { cls: "warn", nl: "Claude is druk", en: "Claude is busy" },
  offline: { cls: "bad", nl: "Coach offline", en: "Coach offline" },
  error: { cls: "warn", nl: "Verbindingsfout", en: "Connection error" },
  denied: { cls: "bad", nl: "Geen toestemming", en: "No permission" },
  image: { cls: "warn", nl: "Afbeelding niet gelezen", en: "Image not read" },
  config: { cls: "bad", nl: "AI-koppeling werkt niet", en: "AI connection not working" },
  daily: { cls: "warn", nl: "Daglimiet bereikt", en: "Daily limit reached" },
  toolarge: { cls: "warn", nl: "Bijlage te groot", en: "Attachment too large" },
};
/* labels that differ in the Fontys web version */
const AI_INFO_SERVER = {
  signin: { cls: "bad", nl: "Opnieuw inloggen", en: "Sign in again" },
  busy: { cls: "warn", nl: "AI even niet bereikbaar", en: "AI briefly unavailable" },
  offline: { cls: "bad", nl: "Server niet bereikbaar", en: "Server unreachable" },
};
function localSummary(s) {
  return (s.ctx.name || s.ctx.relDesc || TR(s.lang, "Deze schets", "This sketch")) + (s.ctx.outcomes ? " – " + s.ctx.outcomes.slice(0, 160) : "");
}

function TGODesigncoach() {
  const [lang, setLang] = useState("nl");
  const tr = (nl, en) => TR(lang, nl, en);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState(null);
  const [relType, setRelType] = useState("lesson");
  const [files, setFiles] = useState([]);
  const [fileBusy, setFileBusy] = useState(0);
  const [hot, setHot] = useState(false);
  const [priorNotes, setPriorNotes] = useState("");
  const [showExtras, setShowExtras] = useState(false);
  const [ctx, setCtx] = useState(INIT_CTX);
  const [compass, setCompass] = useState(INIT_COMPASS);
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [coachBusy, setCoachBusy] = useState(false);
  const [busyLabel, setBusyLabel] = useState("");
  const [design, setDesign] = useState(null);
  const [sketchCfg, setSketchCfg] = useState(INIT_CFG);
  const [sketchBusy, setSketchBusy] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0, label: "" });
  const [firstLookId, setFirstLookId] = useState(null);
  const [lookPending, setLookPending] = useState(false);
  const [offline, setOffline] = useState(false);
  const [history, setHistory] = useState([]);
  const [editWeek, setEditWeek] = useState(null);
  const [flashWeeks, setFlashWeeks] = useState([]);
  const [weekPicker, setWeekPicker] = useState(false);
  const [showBasics, setShowBasics] = useState(false);
  const [resketchOpen, setResketchOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [aiStatus, setAiStatus] = useState("unknown");
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState(null);
  const [sessionId, setSessionId] = useState(uid);
  const [dirty, setDirty] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [storeState, setStoreState] = useState(canAutosave() ? "unknown" : "off");
  const [recent, setRecent] = useState([]);
  const [modal, setModal] = useState(null);
  const [pasteText, setPasteText] = useState("");
  const [toast, setToast] = useState(null);
  const [includeChat, setIncludeChat] = useState(true);
  const [weeksOpen, setWeeksOpen] = useState(true);

  const S = useRef({});
  S.current = { lang, mode, relType, ctx, compass, chat, design, files, priorNotes, sketchCfg, step, history, sessionId, firstLookId };
  const chatRef = useRef(null);
  const topRef = useRef(null);
  const fileRef = useRef(null);
  const sessFileRef = useRef(null);
  const skipDirty = useRef(false);
  const changeRef = useRef(0);
  const lastStoreRef = useRef(0);
  const recentRef = useRef([]);
  const toastTimer = useRef(null);
  const tipShown = useRef(false);

  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [chat, coachBusy, step]);
  useEffect(() => {
    try { if (topRef.current) topRef.current.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {}
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
  }, [step]);
  /* sessions saved automatically in Claude (published artifact, paid plans) */
  useEffect(() => {
    initRuntime();
    if (!canAutosave()) return undefined;
    let alive = true;
    (async () => {
      try {
        const v = await storeGet();
        if (!alive || !v) return;
        const b = JSON.parse(v);
        if (b && Array.isArray(b.sessions)) {
          recentRef.current = b.sessions;
          setRecent(b.sessions.map((x) => ({ id: x.id, title: x.title, savedAt: x.savedAt })));
        }
      } catch (e) { /* nothing saved yet, or storage not available here */ }
    })();
    return () => { alive = false; };
  }, []);
  /* track unsaved changes */
  useEffect(() => {
    if (!started) return;
    if (skipDirty.current) { skipDirty.current = false; return; }
    changeRef.current++;
    setDirty(true);
  }, [chat, compass, design, ctx, priorNotes, mode, relType, sketchCfg]); // eslint-disable-line react-hooks/exhaustive-deps
  /* autosave (throttled: storage allows a limited number of writes per hour) */
  useEffect(() => {
    if (!dirty || !started || storeState === "off" || !canAutosave()) return undefined;
    if (!chat.some((m) => !m.local) && !design && !(compass.decisions.length + compass.questions.length + compass.ideas.length)) return undefined;
    const wait = Math.max(4000, 40000 - (Date.now() - lastStoreRef.current));
    const t = setTimeout(() => { autosave(); }, wait);
    return () => clearTimeout(t);
  }, [dirty, started, storeState, chat, design, compass, ctx]); // eslint-disable-line react-hooks/exhaustive-deps

  function showToast(t) { setToast(t); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(null), 3800); }
  const setC = (k, v) => setCtx((c) => ({ ...c, [k]: v }));
  const setCQ = (k, v) => setCtx((c) => ({ ...c, cq: { ...c.cq, [k]: v } }));

  /* ---------- files ---------- */
  async function addFiles(list) {
    const picked = Array.from(list || []); /* copy now: the input is cleared right after this call */
    const pub = isPublishedHost() || isServerHost(); /* read PDFs as text in the browser */
    const rt = pub ? await initRuntime() : null;
    picked.forEach((f) => {
      if (f.size > 8 * 1024 * 1024) { setError(tr("Bestand te groot (max 8 MB): ", "File too large (max 8 MB): ") + f.name); return; }
      const isText = /text|json|csv|markdown/.test(f.type) || /\.(txt|md|csv)$/i.test(f.name);
      if (/\.docx?$/i.test(f.name)) { setError(tr("Word-bestanden kan de coach niet lezen. Sla het document op als PDF, of plak de tekst bij de aantekeningen hieronder.", "The coach cannot read Word files. Save the document as PDF, or paste the text into the notes below.")); return; }
      const isPdf = /pdf/.test(f.type) || /\.pdf$/i.test(f.name);
      if (pub && isPdf) {
        /* published page or web version: read the PDF's text here, so the coach gets it as text */
        setFileBusy((n) => n + 1);
        f.arrayBuffer().then((buf) => pdfToText(buf)).then((text) => {
          if (!text || text.length < 20) { setError(tr("In deze PDF staat geen leesbare tekst (bijvoorbeeld een scan): ", "This PDF has no readable text (for example a scan): ") + f.name + tr(". Plak de tekst bij de aantekeningen hieronder.", ". Paste the text into the notes below.")); return; }
          setFiles((p) => [...p, { name: f.name, kind: "text", text, fromPdf: true }]);
        }).catch(() => setError(tr("Deze PDF kon hier niet worden gelezen: ", "This PDF could not be read here: ") + f.name + tr(". Kopieer de tekst en plak hem bij de aantekeningen hieronder.", ". Copy the text and paste it into the notes below.")))
          .finally(() => setFileBusy((n) => Math.max(0, n - 1)));
        return;
      }
      if (isPublishedHost() && /^image\//.test(f.type) && !(rt && rt.images)) { setError(tr("Afbeeldingen kan de coach hier niet bekijken: ", "The coach cannot look at images here: ") + f.name + tr(". Gebruik een PDF of plak de tekst.", ". Use a PDF or paste the text.")); return; }
      const reader = new FileReader();
      reader.onload = () => {
        if (isText) { setFiles((p) => [...p, { name: f.name, kind: "text", text: String(reader.result).slice(0, 20000) }]); return; }
        const b64 = String(reader.result).split(",")[1];
        const kind = /pdf/.test(f.type) || /\.pdf$/i.test(f.name) ? "pdf" : (/^image\//.test(f.type) ? "image" : "other");
        if (kind === "other") { setError(tr("Dit bestandstype kan de coach niet lezen: ", "The coach cannot read this file type: ") + f.name); return; }
        setFiles((p) => [...p, { name: f.name, kind, mime: f.type || "application/octet-stream", b64 }]);
      };
      if (isText) reader.readAsText(f); else reader.readAsDataURL(f);
    });
  }

  /* ---------- start ---------- */
  function chooseMode(m) {
    setMode(m);
    if (m === "related") { const r = relTypeOf(relType); setSketchCfg((c) => ({ ...c, count: r.count, unit: r.unit })); }
  }
  function pickRel(key) { setRelType(key); const r = relTypeOf(key); setSketchCfg((c) => ({ ...c, count: r.count, unit: r.unit })); }
  function startSession() {
    if (!mode) return;
    setError(null);
    const first = !started;
    setStarted(true); setStep(1);
    if (first && !S.current.chat.length) openingTurn();
  }

  /* ---------- the coach ---------- */
  function aiErrorText(kind) {
    if (isServerHost()) {
      if (kind === "signin") return tr("Je Fontys-sessie is verlopen of je bent niet ingelogd. Sla je sessie op met ‘Opslaan’, herlaad de pagina en log opnieuw in.", "Your Fontys session has expired or you are not signed in. Save your session with ‘Save’, reload the page and sign in again.");
      if (kind === "limit") return tr("Je hebt in korte tijd veel vragen gesteld. Wacht een paar minuten en probeer het dan opnieuw – je werk blijft staan.", "You asked many questions in a short time. Wait a few minutes and try again – your work stays as it is.");
      if (kind === "daily") return tr("De Designcoach heeft zijn gebruikslimiet voor vandaag bereikt. Probeer het later opnieuw – of werk intussen zelf verder in je kompas en schets.", "The Designcoach has reached its usage limit for today. Try again later – or keep working on your compass and sketch yourself.");
      if (kind === "config") return tr("De koppeling met de AI-voorziening van Fontys werkt niet (sleutel, model of instelling). Meld dit bij de beheerder van de Designcoach of bij ICT.", "The connection to the Fontys AI service is not working (key, model or setting). Please tell the Designcoach administrator or ICT.");
      if (kind === "toolarge") return tr("Wat je meestuurt is te groot. Verwijder een grote afbeelding bij ‘Neem mee wat je al hebt’ en probeer het opnieuw.", "What you are sending is too large. Remove a large image under ‘Bring what you already have’ and try again.");
      if (kind === "busy") return tr("De AI-voorziening is even niet bereikbaar of overbelast. Probeer het over een minuutje opnieuw.", "The AI service is unavailable or overloaded right now. Try again in a minute.");
      if (kind === "offline") return tr("Er is geen verbinding met de Designcoach-server. Controleer je internetverbinding – of, als de Designcoach op je eigen laptop draait, of het programma nog openstaat.", "There is no connection to the Designcoach server. Check your internet connection – or, if the Designcoach runs on your own laptop, whether the program is still open.");
    }
    if (kind === "signin") return tr("De coach kan Claude niet bereiken. Ben je ingelogd bij claude.ai? De Designcoach werkt via jouw eigen Claude-account.", "The coach cannot reach Claude. Are you signed in at claude.ai? The Designcoach works through your own Claude account.");
    if (kind === "limit") return tr("Je gebruikslimiet bij Claude is (tijdelijk) bereikt. Sla je sessie op en ga later verder – of werk intussen zelf verder in je kompas en schets.", "Your Claude usage limit has been reached for now. Save your session and continue later – or keep working on your compass and sketch yourself.");
    if (kind === "busy") return tr("Claude is even overbelast. Probeer het over een minuutje opnieuw.", "Claude is overloaded right now. Try again in a minute.");
    if (kind === "offline") return tr("Er is geen verbinding met Claude – bijvoorbeeld omdat de Designcoach buiten claude.ai is geopend, of omdat je niet bent ingelogd.", "There is no connection to Claude – for example because the Designcoach was opened outside claude.ai, or because you are not signed in.");
    if (kind === "denied") return tr("De Designcoach mag Claude nu niet gebruiken: de toestemming is niet gegeven, of Claude is niet beschikbaar voor je account. Herlaad de pagina en kies ‘Toestaan’ als Claude om toestemming vraagt.", "The Designcoach cannot use Claude right now: permission was not given, or Claude is not available for your account. Reload the page and choose ‘Allow’ when Claude asks for permission.");
    if (kind === "image") return tr("De coach kon een toegevoegde afbeelding niet gebruiken. Verwijder de afbeelding bij ‘Neem mee wat je al hebt’ en probeer het opnieuw.", "The coach could not use an added image. Remove the image under ‘Bring what you already have’ and try again.");
    return tr("Er ging iets mis met de AI-verbinding. Probeer het opnieuw.", "Something went wrong with the AI connection. Please try again.");
  }
  function offlineMsg(kind) {
    const q = OFFLINE_Q[Math.floor(Math.random() * OFFLINE_Q.length)];
    return { id: uid(), role: "assistant", local: true, kind: "offline", retry: kind !== "denied" && kind !== "daily", ts: Date.now(),
      text: aiErrorText(kind) + "\n\n" + tr("Een denkvraag om intussen zelf mee verder te gaan:", "A question to keep thinking with in the meantime:") + " **" + tr(q[0], q[1]) + "**" };
  }
  async function openingTurn() {
    const s = S.current;
    setCoachBusy(true); setBusyLabel(tr("De coach leest je context…", "The coach is reading your context…"));
    const fb = fileBlocks(s.files);
    const instruction = `(Start of the session.) The user has just opened the Designcoach. Mode: ${modeLine(s.mode, s.relType, s.ctx.relDesc)}
Write your opening turn: one short sentence that welcomes the user and makes your role clear (you think along; they design and decide). Then ask one or two opening questions tailored to what you already know (mode, basic information, earlier notes${fb.length ? ", the attached documents" : ""}). Max 90 words.${fb.length ? '\nDocuments are attached: ALSO add "docSummary" to the JSON – a neutral summary (max 120 words, in the conversation language) of what the documents say that matters for this design.' : ""}

` + FORMAT_EXPLORE;
    try {
      const txt = await callClaude(coachSystem(s.lang, s, "explore", topicsFor(s, [], s.priorNotes)), [{ role: "user", content: fb.length ? [...fb, { type: "text", text: instruction }] : instruction }], 1200);
      setAiStatus("ok");
      const p = parseCoach(txt, "explore");
      if (fb.length) setCtx((c) => ({ ...c, docSummary: p.docSummary || c.docSummary, docNames: s.files.map((f) => f.name) }));
      setChat((c) => [...c, { id: uid(), role: "assistant", kind: "opening", text: p.reply, notes: p.notes, ts: Date.now() }]);
    } catch (e) {
      const kind = (e && e.kind) || "error";
      setAiStatus(kind);
      setChat((c) => [...c, offlineMsg(kind)]);
    } finally { setCoachBusy(false); }
  }
  async function runCoach(chatNow, phase, label) {
    const s = { ...S.current, chat: chatNow };
    setCoachBusy(true); setBusyLabel(label || tr("De coach denkt mee…", "The coach is thinking along…"));
    try {
      const msgs = toApiMessages(chatNow, phase);
      const names = s.files.map((f) => f.name).join("|");
      const docsChanged = s.files.length > 0 && names !== (s.ctx.docNames || []).join("|");
      if (docsChanged) {
        const last = msgs[msgs.length - 1];
        last.content = [...fileBlocks(s.files), { type: "text", text: last.content + '\n\n(Documents are attached, new or changed: also add "docSummary" to the JSON – a neutral summary of max 120 words of what they say that matters for this design.)' }];
      }
      const topics = topicsFor(s, lastUserTopics(chatNow), recentUserText(chatNow, 2));
      const txt = await callClaude(coachSystem(s.lang, s, phase, topics), msgs, phase === "refine" ? 3200 : 1200);
      setAiStatus("ok");
      const p = parseCoach(txt, phase);
      if (docsChanged) setCtx((c) => ({ ...c, docSummary: p.docSummary || c.docSummary, docNames: s.files.map((f) => f.name) }));
      setChat((c) => [...c, { id: uid(), role: "assistant", text: p.reply, notes: p.notes, options: p.options, ts: Date.now() }]);
    } catch (e) {
      const kind = (e && e.kind) || "error";
      setAiStatus(kind);
      setChat((c) => [...c, offlineMsg(kind)]);
    } finally { setCoachBusy(false); }
  }
  function coachTurn(prompt, label, topics) {
    if (coachBusy || sketchBusy || !prompt || !String(prompt).trim()) return;
    const s = S.current;
    const um = { id: uid(), role: "user", text: label || prompt, prompt, ts: Date.now(), topics: topics || [] };
    const next = [...s.chat, um];
    setChat(next);
    runCoach(next, s.design ? "refine" : "explore");
  }
  function sendInput(v) { setInput(""); coachTurn(v); }
  function retryLast() {
    if (coachBusy || sketchBusy) return;
    const c = [...S.current.chat];
    while (c.length && c[c.length - 1].local) c.pop();
    if (!c.some((m) => !m.local)) { setChat(c); openingTurn(); return; }
    setChat(c);
    if (c[c.length - 1].role === "user") runCoach(c, S.current.design ? "refine" : "explore");
  }
  async function firstLook(designObj) {
    const s = { ...S.current, design: designObj };
    setLookPending(true); setCoachBusy(true); setBusyLabel(tr("De coach bekijkt je schets…", "The coach is looking at your sketch…"));
    try {
      const extra = "(The user just made a sketch with the tool – see CURRENT SKETCH.) Look at it as a sparring partner. In max 90 words: name one or two things that stand out – a strength and/or a tension (for example the rhythm of the blend, workload peaks, the fit between outcomes, activities and evidence, the take-stock moments, or missing links with practice) – and ask ONE question that helps the user decide what to keep. Do not propose options yet.";
      const txt = await callClaude(coachSystem(s.lang, s, "refine", topicsFor(s, s.mode === "related" ? [] : ["assess"], recentUserText(s.chat, 2))), toApiMessages(s.chat, "explore", extra), 900);
      setAiStatus("ok");
      const p = parseCoach(txt, "explore");
      const msg = { id: uid(), role: "assistant", kind: "firstlook", text: p.reply, notes: p.notes, ts: Date.now() };
      setChat((c) => [...c, msg]);
      setFirstLookId(msg.id);
    } catch (e) { setAiStatus((e && e.kind) || "error"); }
    finally { setLookPending(false); setCoachBusy(false); }
  }
  async function closingReflection() {
    if (coachBusy || sketchBusy) return;
    const s = S.current;
    setCoachBusy(true); setBusyLabel(tr("De coach blikt terug…", "The coach is looking back…"));
    try {
      const extra = "(The user is wrapping up this session.) In max 120 words: reflect briefly on what the user has decided, what is still open, and suggest one or two possible next steps (for example testing the sketch with colleagues or students, calibrating expectations with the team, or checking workload). Make clear the design is theirs to keep refining. Notes may contain open questions worth keeping.";
      const txt = await callClaude(coachSystem(s.lang, s, "wrap", topicsFor(s, [], recentUserText(s.chat, 3))), toApiMessages(s.chat, "explore", extra), 900);
      setAiStatus("ok");
      const p = parseCoach(txt, "explore");
      setChat((c) => [...c, { id: uid(), role: "assistant", kind: "closing", text: p.reply, notes: p.notes, ts: Date.now() }]);
    } catch (e) { const kind = (e && e.kind) || "error"; setAiStatus(kind); showToast(aiErrorText(kind)); }
    finally { setCoachBusy(false); }
  }

  /* ---------- sketch ---------- */
  function pushHistory(d, optRef) { if (!d) return; setHistory((h) => [...h.slice(-24), { design: d, optRef: optRef || null }]); }
  async function makeSketch(keepChosen) {
    if (sketchBusy || coachBusy) return;
    const s = S.current;
    const isE = s.mode !== "related";
    const count = isE ? evlWeeks(s.ctx) : Math.max(1, Math.min(20, Number(s.sketchCfg.count) || 6));
    const unitKey = isE ? "week" : s.sketchCfg.unit;
    const prev = s.design;
    const chosen = keepChosen && prev ? prev.weeks.filter((w) => w.status === "chosen" && w.week <= count) : [];
    const chosenNums = new Set(chosen.map((w) => w.week));
    const need = []; for (let i = 1; i <= count; i++) if (!chosenNums.has(i)) need.push(i);
    if (prev) pushHistory(prev);
    setSketchBusy(true); setOffline(false); setError(null); setEditWeek(null); setResketchOpen(false); setConfirm(null); setFirstLookId(null);
    const total = 1 + Math.ceil(need.length / CHUNK);
    let done = 0, off = false, metaOk = false;
    const own = s.sketchCfg.mixMode === "own" ? normalizeMix(s.sketchCfg.ownMix) : null;
    let wmix = own || { LSL: 30, VSL: 15, CAL: 30, SAL: 25 };
    let summary = "", balance = "";
    setProgress({ done, total, label: tr("De coach bekijkt je context en besluiten…", "The coach reviews your context and decisions…") });
    try {
      try {
        const metaTxt = await callClaude(sketchSystem(s), [{ role: "user", content: [...fileBlocks(s.files), { type: "text", text: metaPrompt(s, count, unitKey, own, s.lang) }] }], 900);
        setAiStatus("ok");
        const meta = extractJSON(metaTxt);
        summary = String(meta.summary || ""); balance = String(meta.balance || "");
        if (!own && meta.quadrants && QK.every((k) => !isNaN(Number(meta.quadrants[k])))) wmix = normalizeMix(meta.quadrants);
        metaOk = true;
      } catch (e) {
        if (e && e.kind) setAiStatus(e.kind);
        off = true;
        summary = localSummary(s);
        balance = tr("Evenwichtige blend als startpunt – bespreek of dit past bij jouw leeruitkomsten.", "A balanced blend as a starting point – discuss whether it fits your learning outcomes.");
      }
      let cur = { summary, balance, targetMix: wmix, ownMix: own, unit: unitKey, count, weeks: [...chosen], createdAt: Date.now() };
      setDesign(cur);
      done++;
      for (let i = 0; i < need.length; i += CHUNK) {
        const nums = need.slice(i, i + CHUNK);
        setProgress({ done, total, label: tr("Schets opstellen: ", "Sketching: ") + unitName(unitKey, s.lang, nums.length > 1).toLowerCase() + " " + nums.join(", ") + "…" });
        let wk = null;
        if (metaOk) {
          try {
            const txt = await callClaude(sketchSystem(s), [{ role: "user", content: weeksPrompt(s, nums, count, unitKey, wmix, summary, chosen, s.lang) }], 1800);
            const j = extractJSON(txt);
            wk = (Array.isArray(j.weeks) ? j.weeks : []).filter((w) => w && nums.includes(Number(w.week))).map((w) => {
              const o = { week: Number(w.week), status: "suggestion" };
              FIELDS.forEach((f) => { o[f] = w[f] == null ? "" : String(w[f]); });
              return o;
            });
            const seen = new Set(); wk = wk.filter((w) => (seen.has(w.week) ? false : (seen.add(w.week), true)));
            if (!wk.length) wk = null;
          } catch (e) { wk = null; }
        }
        if (!wk) { wk = localWeeksFor(s, wmix, nums, count, s.lang); off = true; }
        const got = new Set(wk.map((w) => w.week));
        const missing = nums.filter((n) => !got.has(n));
        if (missing.length) { wk = [...wk, ...localWeeksFor(s, wmix, missing, count, s.lang)]; off = true; }
        cur = { ...cur, weeks: [...cur.weeks.filter((x) => !nums.includes(x.week)), ...wk].sort((a, b) => a.week - b.week) };
        setDesign(cur);
        done++;
      }
      setOffline(off);
      setChat((c) => [...c, { id: uid(), role: "system", local: true, kind: "divider", ts: Date.now(),
        text: (keepChosen ? tr("Nieuwe schets", "New sketch") : tr("Eerste schets gemaakt", "First sketch made")) + " · " + count + " " + unitName(unitKey, s.lang, true) }]);
      setSketchBusy(false);
      if (!tipShown.current && storeState !== "on") {
        tipShown.current = true;
        setTimeout(() => showToast(tr("Tip: sla je sessie op met ‘Opslaan’ bovenaan – dan kun je later verder.", "Tip: save your session with ‘Save’ at the top – so you can continue later.")), 900);
      }
      if (metaOk) await firstLook(cur);
    } finally { setSketchBusy(false); }
  }
  function undo() {
    const h = S.current.history; if (!h.length) return;
    const last = h[h.length - 1];
    setHistory(h.slice(0, -1));
    setDesign(last.design); setEditWeek(null);
    if (last.optRef) setChat((c) => c.map((m) => (m.id === last.optRef.msgId ? { ...m, options: (m.options || []).map((o) => (o.id === last.optRef.optId ? { ...o, applied: false } : o)) } : m)));
    showToast(tr("Laatste wijziging ongedaan gemaakt.", "Last change undone."));
  }
  function applyOption(msgId, optId) {
    const s = S.current; const d = s.design; if (!d) return;
    const m = s.chat.find((x) => x.id === msgId); const o = m && (m.options || []).find((x) => x.id === optId);
    if (!o || o.applied) return;
    const mapw = new Map(d.weeks.map((w) => [w.week, w]));
    const changed = [];
    o.updates.forEach((u) => {
      const n = Number(u.week); if (!n || n < 1 || n > d.count) return;
      const base = mapw.get(n) || { week: n, theme: "", LSL: "", VSL: "", CAL: "", SAL: "", phase: "", role: "", assessment: "", practice: "", status: "suggestion" };
      const merged = { ...base };
      let touched = false;
      FIELDS.forEach((f) => { if (u[f] !== undefined && u[f] !== null && String(u[f]) !== "") { merged[f] = clean(u[f]) ? String(u[f]) : ""; touched = true; } });
      if (!touched) return;
      merged.status = "suggestion"; merged.edited = false;
      mapw.set(n, merged); if (!changed.includes(n)) changed.push(n);
    });
    if (!changed.length) { showToast(tr("Deze mogelijkheid bevat geen concrete wijziging voor de schets.", "This possibility contains no concrete change to the sketch.")); return; }
    changed.sort((a, b) => a - b);
    pushHistory(d, { msgId, optId });
    setDesign({ ...d, weeks: [...mapw.values()].sort((a, b) => a.week - b.week) });
    setChat((c) => c.map((x) => (x.id === msgId ? { ...x, options: x.options.map((y) => (y.id === optId ? { ...y, applied: true } : y)) } : x)));
    setFlashWeeks(changed); setTimeout(() => setFlashWeeks([]), 1900);
    showToast(tr("Toegepast op ", "Applied to ") + unitName(d.unit, lang, changed.length > 1).toLowerCase() + " " + changed.join(", ") + tr(" – gemarkeerd als suggestie. Ongedaan maken kan bij de blend.", " – marked as a suggestion. You can undo it next to the blend."));
  }
  function dismissOption(msgId, optId) { setChat((c) => c.map((x) => (x.id === msgId ? { ...x, options: x.options.map((y) => (y.id === optId ? { ...y, dismissed: true } : y)) } : x))); }
  function toggleChosen(n) {
    const d = S.current.design; if (!d) return;
    pushHistory(d);
    setDesign({ ...d, weeks: d.weeks.map((w) => (w.week === n ? { ...w, status: w.status === "chosen" ? "suggestion" : "chosen" } : w)) });
  }
  function saveWeek(draft, choose) {
    const d = S.current.design; if (!d) return;
    pushHistory(d);
    setDesign({ ...d, weeks: d.weeks.map((w) => {
      if (w.week !== draft.week) return w;
      const o = { ...w }; FIELDS.forEach((f) => { o[f] = draft[f] == null ? "" : String(draft[f]); });
      o.edited = true; if (choose) o.status = "chosen";
      return o;
    }) });
    setEditWeek(null);
  }
  function discussWeek(n) {
    const d = S.current.design; const w = d && d.weeks.find((x) => x.week === n); if (!w) return;
    const u = unitName(d.unit, lang, false).toLowerCase();
    const th = clean(w.theme) ? " (" + clean(w.theme) + ")" : "";
    setStep(3);
    coachTurn(tr(`Kun je met me meedenken over ${u} ${n}${th}? Wat valt je op, en wat zou ik kunnen overwegen?`, `Can you think along with me about ${u} ${n}${th}? What stands out, and what could I consider?`), tr(`Bespreek ${u} ${n}`, `Discuss ${u} ${n}`) + th);
  }
  function detailWeek(n) {
    const d = S.current.design; if (!d) return;
    const u = unitName(d.unit, lang, false).toLowerCase();
    setWeekPicker(false);
    coachTurn(tr(`Denk met me mee over een mogelijke uitwerking van ${u} ${n}: per kwadrant een concrete werkvorm, wie welke rol heeft (docent als expert of coach, studentcoach, examinator), het moment van feedback of waarderen en de koppeling met de beroepspraktijk. Geef het als mogelijkheid die ik kan toepassen (cellen mogen hier tot ongeveer 30 woorden zijn), en stel me één vraag over wat voor mij belangrijk is in deze ${u}.`,
      `Think along with me about a possible elaboration of ${u} ${n}: per quadrant a concrete activity, who has which role (teacher as expert or coach, student coach, examiner), the moment of feedback or appraisal and the link with professional practice. Give it as a possibility I can apply (cells may be up to about 30 words here), and ask me one question about what matters to me in this ${u}.`),
      tr(`Werk ${u} ${n} uit`, `Work out ${u} ${n}`), ["assess"]);
  }
  function jumpTo(n) {
    if (!weeksOpen) setWeeksOpen(true);
    setTimeout(() => {
      const el = document.getElementById("wk-" + n);
      if (el) { try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { el.scrollIntoView(); } }
      setFlashWeeks([n]); setTimeout(() => setFlashWeeks([]), 1500);
    }, 80);
  }

  /* ---------- design compass ---------- */
  function addItem(key, text) {
    const t = String(text || "").trim(); if (!t) return;
    setCompass((c) => ((c[key] || []).some((x) => x.text.toLowerCase() === t.toLowerCase()) ? c : { ...c, [key]: [...(c[key] || []), { id: uid(), text: t }] }));
  }
  function removeItem(key, id) { setCompass((c) => ({ ...c, [key]: (c[key] || []).filter((x) => x.id !== id) })); }
  function promoteItem(key, id) { setCompass((c) => { const it = (c[key] || []).find((x) => x.id === id); if (!it) return c; return { ...c, [key]: c[key].filter((x) => x.id !== id), decisions: [...c.decisions, it] }; }); }
  function reopenItem(id) { setCompass((c) => { const it = c.decisions.find((x) => x.id === id); if (!it) return c; return { ...c, decisions: c.decisions.filter((x) => x.id !== id), questions: [...c.questions, it] }; }); }
  function acceptNote(msgId, noteId) {
    const m = S.current.chat.find((x) => x.id === msgId); const n = m && (m.notes || []).find((x) => x.id === noteId);
    if (!n || n.added) return;
    if (n.type === "fact" && n.field && FACT_FIELDS[n.field]) {
      const key = FACT_FIELDS[n.field];
      setCtx((c) => { const cur = String(c[key] || "").trim(); return { ...c, [key]: cur ? (cur.includes(n.text) ? cur : cur + "; " + n.text) : n.text }; });
      showToast(tr("Toegevoegd aan je basisgegevens.", "Added to your basic information."));
    } else addItem(n.type === "decision" ? "decisions" : n.type === "question" ? "questions" : "ideas", n.text);
    setChat((c) => c.map((x) => (x.id === msgId ? { ...x, notes: x.notes.map((y) => (y.id === noteId ? { ...y, added: true } : y)) } : x)));
  }
  function focusField(k) {
    setShowBasics(true);
    setTimeout(() => { const el = document.getElementById("f-" + k); if (el) { el.focus(); try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} } }, 90);
  }

  /* ---------- sessions: file + automatic ---------- */
  function sessionTitle() {
    const s = S.current;
    const firstUser = ((s.chat || []).find((m) => m.role === "user" && m.prompt === m.text) || {}).text || "";
    const t = (s.ctx.name || "").trim() || (s.mode === "related" ? (s.ctx.relDesc || "").trim() : "") || firstUser.trim();
    return t ? t.replace(/\s+/g, " ").slice(0, 60) : TR(s.lang, "Designcoach-sessie ", "Designcoach session ") + new Date().toLocaleDateString(s.lang === "nl" ? "nl-NL" : "en-GB");
  }
  function sessionObject() {
    const s = S.current;
    return {
      app: APP_ID, version: APP_VERSION, id: s.sessionId, title: sessionTitle(), savedAt: new Date().toISOString(), lang: s.lang, step: s.step,
      mode: s.mode, relType: s.relType, priorNotes: s.priorNotes, ctx: s.ctx, compass: s.compass, chat: s.chat.slice(-240), design: s.design,
      sketchCfg: s.sketchCfg, firstLookId: s.firstLookId,
      files: s.files.filter((f) => f.kind === "text").map((f) => ({ name: f.name, kind: "text", text: f.text, fromPdf: !!f.fromPdf })), fileNames: s.files.map((f) => f.name),
    };
  }
  async function autosave() {
    if (!canAutosave()) return;
    const v = changeRef.current;
    try {
      const obj = sessionObject();
      const sessions = [{ id: obj.id, title: obj.title, savedAt: obj.savedAt, data: obj }, ...recentRef.current.filter((x) => x.id !== obj.id)].slice(0, 3);
      await storeSet(JSON.stringify({ app: APP_ID, sessions }));
      lastStoreRef.current = Date.now();
      recentRef.current = sessions;
      setRecent(sessions.map((x) => ({ id: x.id, title: x.title, savedAt: x.savedAt })));
      setStoreState("on"); setLastSaved({ where: storeWhere(), at: Date.now() });
      if (changeRef.current === v) setDirty(false);
    } catch (e) { setStoreState("off"); }
  }
  async function saveFile() {
    const obj = sessionObject();
    const name = "TGO-Designcoach_" + slug(obj.title) + "_" + stamp() + ".json";
    const r = await offerDownload(name, JSON.stringify(obj), "application/json");
    if (r === "saved") { setLastSaved({ where: "file", at: Date.now() }); setDirty(false); showToast(tr("Sessiebestand opgeslagen: ", "Session file saved: ") + name); }
    else if (r === "declined") showToast(tr("Niet opgeslagen.", "Not saved."));
    else showSessionText();
  }
  function showSessionText() {
    setModal({ kind: "copy", title: tr("Sessietekst", "Session text"), text: JSON.stringify(sessionObject()),
      note: tr("Kopieer deze tekst en bewaar hem, bijvoorbeeld in een tekstbestand. Later ga je verder via ‘Openen’ → ‘Of plak de sessietekst’.", "Copy this text and keep it, for example in a text file. Later you continue via ‘Open’ → ‘Or paste the session text’.") });
  }
  function restoreSession(obj, where) {
    if (!obj || obj.app !== APP_ID) { setError(tr("Dit is geen geldig Designcoach-sessiebestand.", "This is not a valid Designcoach session file.")); return false; }
    const keptFiles = Array.isArray(obj.files) ? obj.files.filter((f) => f && f.kind === "text") : [];
    skipDirty.current = true;
    setLang(obj.lang === "en" ? "en" : "nl");
    setMode(obj.mode || "new"); setRelType(obj.relType || "lesson");
    const oc = obj.ctx || {};
    const ects = Number(oc.ects) === 30 ? 30 : 15;
    const weeks = ects === 30 ? 20 : (Number(oc.weeks) === 20 ? 20 : 10);
    const phaseKey = STUDY_PHASES.some((p) => p.key === oc.phase) ? oc.phase : "propedeuse";
    setCtx({ ...INIT_CTX, ...oc, ects, weeks, phase: phaseKey, cq: { ...INIT_CTX.cq, ...(oc.cq || {}) }, docNames: keptFiles.map((f) => f.name) });
    setCompass({ ...INIT_COMPASS, ...(obj.compass || {}) });
    setChat(Array.isArray(obj.chat) ? obj.chat : []);
    setDesign(obj.design && Array.isArray(obj.design.weeks) ? obj.design : null);
    setSketchCfg({ ...INIT_CFG, ...(obj.sketchCfg || {}) });
    setPriorNotes(obj.priorNotes || "");
    setFiles(keptFiles);
    setFirstLookId(obj.firstLookId || null);
    setSessionId(obj.id || uid());
    setHistory([]); setEditWeek(null); setError(null); setConfirm(null); setOffline(false);
    setStarted(true);
    const hasDesign = !!(obj.design && Array.isArray(obj.design.weeks));
    setStep(hasDesign ? (obj.step >= 2 ? Math.min(obj.step, 4) : 2) : (obj.step === 4 ? 4 : 1));
    setLastSaved({ where: where || "file", at: Date.parse(obj.savedAt) || Date.now() }); setDirty(false);
    const missing = (obj.fileNames || []).filter((n) => !keptFiles.some((f) => f.name === n));
    showToast(tr("Sessie geopend – je gaat verder waar je was.", "Session opened – you continue where you left off.") + (missing.length ? tr(" Voeg documenten opnieuw toe als de coach ze opnieuw moet lezen: ", " Re-add documents if the coach should read them again: ") + missing.join(", ") : ""));
    return true;
  }
  function onSessionFile(e) {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { if (restoreSession(JSON.parse(String(r.result)), "file")) setModal(null); } catch (err) { setError(tr("Dit bestand kon niet worden gelezen.", "This file could not be read.")); } };
    r.readAsText(f);
  }
  function openPasted() { try { if (restoreSession(JSON.parse(pasteText), "file")) { setModal(null); setPasteText(""); } } catch (e) { setError(tr("Deze tekst is geen geldige sessie.", "This text is not a valid session.")); } }
  function openRecent(id) { const it = recentRef.current.find((x) => x.id === id); if (it && it.data && restoreSession(it.data, storeWhere())) setModal(null); }
  async function removeRecent(id) {
    const sessions = recentRef.current.filter((x) => x.id !== id);
    try {
      await storeSet(JSON.stringify({ app: APP_ID, sessions }));
      recentRef.current = sessions; setRecent(sessions.map((x) => ({ id: x.id, title: x.title, savedAt: x.savedAt })));
    } catch (e) { showToast(tr("Verwijderen lukte niet.", "Could not remove.")); }
  }
  function openModal() { setError(null); setModal({ kind: "open", title: tr("Sessie openen", "Open session") }); }
  function resetAll() {
    skipDirty.current = true;
    setStep(0); setStarted(false); setMode(null); setRelType("lesson"); setFiles([]); setPriorNotes(""); setCtx(INIT_CTX); setCompass(INIT_COMPASS);
    setChat([]); setInput(""); setDesign(null); setSketchCfg(INIT_CFG); setFirstLookId(null); setOffline(false); setHistory([]); setEditWeek(null);
    setError(null); setConfirm(null); setSessionId(uid()); setDirty(false); setLastSaved(null); setShowBasics(false); setWeekPicker(false);
  }

  /* ---------- derived ---------- */
  const isEvL = mode !== "related";
  const structCount = isEvL ? evlWeeks(ctx) : Math.max(1, Math.min(20, Number(sketchCfg.count) || 6));
  const dUnit = design ? design.unit : (isEvL ? "week" : sketchCfg.unit);
  const mix = design ? mixFromWeeks(design.weeks) : null;
  const currentMix = mode === "existing" ? normalizeMix(ctx.cq) : null;
  const delta = currentMix && mix ? Object.fromEntries(QK.map((k) => [k, mix[k] - currentMix[k]])) : null;
  const chosenCount = design ? design.weeks.filter((w) => w.status === "chosen").length : 0;
  const busy = coachBusy || sketchBusy;
  const userTurns = chat.filter((m) => m.role === "user").length;
  const firstLookMsg = firstLookId ? chat.find((m) => m.id === firstLookId) : null;
  const closingMsg = [...chat].reverse().find((m) => m.kind === "closing");
  const canGo = (i) => i === 0 || (started && (i === 1 || i === 2 || i === 4)) || (i === 3 && !!design);
  const stepNames = lang === "nl" ? ["Start", "Verkennen", "Schetsen", "Aanscherpen", "Vastleggen"] : ["Start", "Explore", "Sketch", "Refine", "Save & share"];
  const basics = [
    { k: "outcomes", ok: filled(ctx.outcomes), nl: mode === "related" ? "Doelen" : "Leeruitkomsten", en: mode === "related" ? "Goals" : "Learning outcomes" },
    { k: "topics", ok: filled(ctx.topics), nl: "Onderwerpen", en: "Topics" },
    { k: "prior", ok: filled(ctx.prior), nl: "Studenten", en: "Students" },
    { k: "practice", ok: filled(ctx.practice), nl: "Beroepspraktijk", en: "Practice" },
    { k: "constraints", ok: filled(ctx.constraints), nl: "Randvoorwaarden", en: "Constraints" },
  ];
  const rt = relTypeOf(relType);
  const basicsLine = [ctx.programme, isEvL ? ctx.name : (ctx.relDesc || (mode ? tr(rt.nl, rt.en) : "")), isEvL && mode ? (Number(ctx.ects) === 30 ? 30 : 15) + " ECTS · " + evlWeeks(ctx) + " " + tr("weken", "weeks") : "", isEvL && mode ? studyPhaseLabel(ctx.phase, lang) : ""].filter((x) => x && String(x).trim()).join(" · ");
  const srvHost = isServerHost();
  const ai = (srvHost && AI_INFO_SERVER[aiStatus]) || AI_INFO[aiStatus] || AI_INFO.unknown;
  const pubHost = isPublishedHost();
  const hasContent = chat.some((m) => !m.local) || !!design || compass.decisions.length + compass.questions.length + compass.ideas.length > 0;
  const saveInfo = !started ? null
    : !hasContent && !lastSaved ? { cls: "", label: tr("Nog niets om op te slaan", "Nothing to save yet") }
    : dirty ? (canAutosave() && storeState !== "off" ? { cls: "pend", label: tr("Automatisch bewaren…", "Autosaving…") } : { cls: "warn", label: tr("Niet opgeslagen", "Not saved") })
    : lastSaved ? { cls: "ok", label: (lastSaved.where === "claude" ? tr("Bewaard in Claude", "Saved in Claude") : lastSaved.where === "browser" ? tr("Bewaard in deze browser", "Saved in this browser") : tr("Opgeslagen", "Saved")) + " · " + hhmm(lastSaved.at) }
    : { cls: "", label: tr("Nog niets opgeslagen", "Nothing saved yet") };
  const pct = design && design.weeks.length ? Math.round((chosenCount / design.weeks.length) * 100) : 0;
  const progressEl = design ? (
    <span className="progress"><b>{chosenCount}/{design.weeks.length}</b>{tr("gekozen", "kept")}<span className="pbar" aria-hidden="true"><span style={{ width: pct + "%" }} /></span></span>
  ) : null;

  /* ---------- export ---------- */
  function buildText() {
    const s = S.current; const L = []; const d = s.design;
    L.push("TGO DESIGNCOACH – " + tr("ONTWERP (CONCEPT)", "DESIGN (DRAFT)"));
    L.push(sessionTitle());
    L.push(tr("Gemaakt met de TGO Designcoach als sparringpartner. De keuzes zijn van de ontwerper.", "Made with the TGO Designcoach as a sparring partner. The choices are the designer's."));
    if (basicsLine) L.push(basicsLine);
    if (d && d.summary) { L.push(""); L.push(d.summary); }
    const sec = (title, arr) => { L.push(""); L.push(title); if (arr.length) arr.forEach((x) => L.push("- " + x.text)); else L.push("- " + tr("(nog niets)", "(nothing yet)")); };
    sec(tr("BESLUITEN", "DECISIONS"), s.compass.decisions); sec(tr("OPEN VRAGEN", "OPEN QUESTIONS"), s.compass.questions); sec(tr("IDEEËN", "IDEAS"), s.compass.ideas);
    if (d) {
      const mx = mixFromWeeks(d.weeks);
      L.push(""); L.push("BLEND: " + QK.map((k) => `${k} ${mx[k]}%`).join(" · "));
      if (d.balance) L.push(tr("Voorstel van de coach: ", "Coach's suggestion: ") + d.balance);
      L.push(""); L.push(tr("SCHETS", "SKETCH") + ` (${d.count} ${unitName(d.unit, lang, true)})`);
      d.weeks.forEach((w) => {
        const pi = phaseIndexOf(w.phase);
        L.push(`${unitName(d.unit, lang, false)} ${w.week} [${w.status === "chosen" ? tr("gekozen", "kept") : tr("suggestie", "suggestion")}] ${clean(w.theme)}`);
        QK.forEach((k) => { if (filled(w[k])) L.push(`  ${k}: ${clean(w[k])}`); });
        if (pi >= 0) L.push("  " + tr("Leerproces: ", "Learning process: ") + (pi + 1) + ". " + tr(PHASES[pi].nl, PHASES[pi].en));
        if (filled(w.role)) L.push("  " + tr("Rol: ", "Role: ") + roleLabel(w.role, lang));
        if (filled(w.assessment)) L.push("  " + tr("Feedback & waarderen: ", "Feedback & appraisal: ") + clean(w.assessment));
        if (filled(w.practice)) L.push("  " + tr("Beroepspraktijk: ", "Professional practice: ") + clean(w.practice));
      });
    }
    if (includeChat) {
      L.push(""); L.push(tr("GESPREK", "CONVERSATION"));
      s.chat.filter((m) => !m.local && (m.role === "user" || m.role === "assistant")).forEach((m) => L.push((m.role === "user" ? tr("Jij: ", "You: ") : "Coach: ") + String(m.text).replace(/\*\*/g, "")));
    }
    L.push(""); L.push(tr("BRONNEN", "SOURCES"));
    SOURCES.forEach((x) => L.push("- (" + x.ref + ") " + x.full));
    return L.join("\n");
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); showToast(tr("Gekopieerd naar het klembord.", "Copied to the clipboard.")); return; } catch (e) { /* try the fallback */ }
    try {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove();
      if (ok) { showToast(tr("Gekopieerd naar het klembord.", "Copied to the clipboard.")); return; }
    } catch (e) { /* show it instead */ }
    setModal({ kind: "copy", title: tr("Tekst kopiëren", "Copy text"), text, note: tr("Selecteer de tekst en kopieer hem (Ctrl/Cmd + C).", "Select the text and copy it (Ctrl/Cmd + C).") });
  }
  async function exportWord() {
    const s = S.current; const d = s.design;
    const title = sessionTitle();
    const plain = (x) => String(x == null ? "" : x).replace(/\*\*/g, "");
    const model = {
      label: tr("Concept – gemaakt met de TGO Designcoach", "Draft – made with the TGO Designcoach"),
      title, basicsLine,
      note: tr("De coach heeft meegedacht als sparringpartner; de keuzes en de verantwoordelijkheid liggen bij de ontwerper. Suggesties zijn als zodanig gemarkeerd.", "The coach thought along as a sparring partner; the choices and the responsibility lie with the designer. Suggestions are marked as such."),
      summary: d && d.summary ? d.summary : "",
      compassTitle: tr("Ontwerpkompas", "Design compass"), none: tr("Nog niets vastgelegd.", "Nothing recorded yet."),
      compass: [[tr("Besluiten", "Decisions"), s.compass.decisions], [tr("Open vragen", "Open questions"), s.compass.questions], [tr("Ideeën", "Ideas"), s.compass.ideas]].map(([t, arr]) => ({ title: t, items: (arr || []).map((x) => x.text) })),
      sketch: null,
      convoTitle: tr("Gespreksverslag", "Conversation"),
      convo: includeChat ? s.chat.filter((m) => !m.local && (m.role === "user" || m.role === "assistant")).map((m) => ({ who: m.role === "user" ? tr("Jij", "You") : "Coach", user: m.role === "user", text: plain(m.text) })) : [],
      sourcesTitle: tr("Bronnen", "Sources"), sources: SOURCES, link: tr("Fontys-documenten: ", "Fontys documents: ") + SHAREPOINT,
    };
    if (d) {
      const wmix = mixFromWeeks(d.weeks); const rolesW = rolesFromWeeks(d.weeks);
      model.sketch = {
        blendTitle: tr("Vier-kwadranten blend", "Four-quadrant blend"),
        mix: QK.map((k) => ({ label: k + " " + wmix[k] + "%", color: Q[k].c.replace("#", "").toUpperCase() })),
        balanceLabel: tr("Voorstel van de coach: ", "Coach's suggestion: "), balance: d.balance || "",
        rolesLabel: tr("Rollen in het team", "Roles in the team"),
        rolesLine: ROLES.map((r) => tr(r.nl, r.en) + " " + Math.round(rolesW[r.key]) + "%").join(" · "),
        planTitle: tr("Planning – schets", "Plan – sketch") + " (" + d.count + " " + unitName(d.unit, lang, true) + "; " + d.weeks.filter((w) => w.status === "chosen").length + " " + tr("gekozen", "kept") + ")",
        head: [unitName(d.unit, lang, false), tr("Thema", "Theme"), "LSL", "VSL", "CAL", "SAL", tr("Leerproces-stap", "Learning-process step"), tr("Rol", "Role"), tr("Feedback & waarderen", "Feedback & appraisal"), tr("Beroepspraktijk", "Professional practice"), "Status"],
        colPct: [4, 9, 11, 11, 11, 11, 9, 8, 10, 10, 6],
        rows: d.weeks.map((w) => {
          const pi = phaseIndexOf(w.phase);
          const ph = pi >= 0 ? (pi + 1) + ". " + tr(PHASES[pi].nl, PHASES[pi].en) : clean(w.phase);
          const chosen = w.status === "chosen";
          return { chosen, cells: [String(w.week), clean(w.theme), clean(w.LSL), clean(w.VSL), clean(w.CAL), clean(w.SAL), ph, roleLabel(w.role, lang), clean(w.assessment), clean(w.practice), chosen ? tr("Gekozen", "Kept") : tr("Suggestie", "Suggestion")] };
        }),
      };
    }
    let bytes;
    try { bytes = buildDocx(model); } catch (e) { showToast(tr("Het Word-document kon niet worden gemaakt. Gebruik ‘Tekst kopiëren’.", "The Word document could not be made. Use ‘Copy as text’.")); return; }
    const r = await offerDownload("Fontys_TGO_ontwerp_" + slug(title) + ".docx", bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    if (r === "saved") showToast(tr("Word-document opgeslagen.", "Word document saved."));
    else if (r === "declined") showToast(tr("Niet opgeslagen.", "Not saved."));
    else showToast(tr("Opslaan als bestand lukt hier niet. Gebruik ‘Tekst kopiëren’.", "Saving a file does not work here. Use ‘Copy as text’."));
  }

  /* ---------- reusable pieces ---------- */
  const targetEl = design && design.ownMix ? (
    <div className="target"><span>{tr("Jouw gekozen accenten bij het schetsen:", "Your chosen emphasis when sketching:")}</span>{QK.map((k) => <b key={k} style={{ color: Q[k].c }}>{k} {design.ownMix[k]}%</b>)}</div>
  ) : null;
  const blendBars = design && (mode === "existing"
    ? <><QuadrantBar mix={currentMix} lang={lang} title={tr("Huidig (jouw schatting)", "Current (your estimate)")} /><div style={{ height: 20 }} /><QuadrantBar mix={mix} lang={lang} title={tr("Schets", "Sketch")} delta={delta} />{targetEl}</>
    : <><QuadrantBar mix={mix} lang={lang} />{targetEl}</>);
  const weekCards = design ? design.weeks.map((w) => (
    <WeekCard key={w.week} w={w} lang={lang} unit={design.unit} editing={editWeek === w.week}
      onEdit={() => setEditWeek(w.week)} onCancel={() => setEditWeek(null)} onSave={saveWeek}
      onToggle={() => toggleChosen(w.week)} onDiscuss={() => discussWeek(w.week)}
      flash={flashWeeks.includes(w.week)} disabled={busy} />
  )) : null;
  const basicsTop = (
    <div>
      <div className="basics">
        <div className="bl"><small>{tr("Basisgegevens", "Basic information")}</small>{basicsLine || tr("Nog niets ingevuld", "Nothing filled in yet")}</div>
        <button className="btn btn-ghost btn-sm" onClick={() => setShowBasics((v) => !v)} aria-expanded={showBasics}>{showBasics ? tr("Inklappen", "Collapse") : tr("Bekijk & bewerk", "View & edit")}</button>
      </div>
      {showBasics && <ContextForm lang={lang} ctx={ctx} setC={setC} setCQ={setCQ} mode={mode} />}
    </div>
  );
  const readinessFooter = (
    <div className="ready">
      <div className="ready-h">{tr("Klaar voor een schets?", "Ready to sketch?")}</div>
      <div className="rds">
        {basics.map((b) => (
          <button key={b.k} className={"rd" + (b.ok ? " ok" : "")} onClick={() => { if (!b.ok) focusField(b.k); }} title={b.ok ? tr("Ingevuld", "Filled in") : tr("Klik om in te vullen", "Click to fill in")} aria-label={tr(b.nl, b.en) + (b.ok ? " – " + tr("ingevuld", "filled in") : " – " + tr("nog leeg", "still empty"))}>
            <i>{b.ok ? "✓" : ""}</i>{tr(b.nl, b.en)}
          </button>
        ))}
      </div>
      <button className="btn btn-primary" onClick={() => setStep(2)} disabled={busy}>{design ? tr("Naar je schets", "Go to your sketch") : tr("Maak een eerste schets", "Make a first sketch")}<Chevron /></button>
      <small>{tr("Jij bepaalt het moment. Je kunt altijd terug om verder te verkennen.", "You choose the moment. You can always come back to explore further.")}</small>
    </div>
  );
  const sketchSettings = (re) => (
    <div>
      <div className="grid2">
        <div className="field">
          <span className="lbl">{tr("Structuur", "Structure")}</span>
          {isEvL ? (
            <SizePicker lang={lang} ctx={ctx} setC={setC} />
          ) : (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <span className="counter">
                <button onClick={() => setSketchCfg((c) => ({ ...c, count: Math.max(1, (Number(c.count) || 1) - 1) }))} aria-label={tr("Minder", "Fewer")}>{"−"}</button>
                <b aria-live="polite">{structCount}</b>
                <button onClick={() => setSketchCfg((c) => ({ ...c, count: Math.min(20, (Number(c.count) || 1) + 1) }))} aria-label={tr("Meer", "More")}>+</button>
              </span>
              <div className="seg units" style={{ flex: 1 }}>
                {UK.map((u) => <button key={u} className={sketchCfg.unit === u ? "on" : ""} onClick={() => setSketchCfg((c) => ({ ...c, unit: u }))} aria-pressed={sketchCfg.unit === u}>{unitName(u, lang, true)}</button>)}
              </div>
            </div>
          )}
        </div>
        <div className="field">
          <span className="lbl">{tr("Accenten in de blend", "Emphasis in the blend")}</span>
          <div className="seg">
            <button className={sketchCfg.mixMode === "coach" ? "on" : ""} onClick={() => setSketchCfg((c) => ({ ...c, mixMode: "coach" }))} aria-pressed={sketchCfg.mixMode === "coach"}>{tr("Coach doet een voorstel", "Coach suggests")}</button>
            <button className={sketchCfg.mixMode === "own" ? "on" : ""} onClick={() => setSketchCfg((c) => ({ ...c, mixMode: "own" }))} aria-pressed={sketchCfg.mixMode === "own"}>{tr("Ik kies zelf", "I choose myself")}</button>
          </div>
        </div>
      </div>
      {sketchCfg.mixMode === "own" && <MixEditor mix={sketchCfg.ownMix} onChange={(m) => setSketchCfg((c) => ({ ...c, ownMix: m }))} lang={lang} />}
      <div className="takes">
        <span className="lbl">{tr("De schets neemt mee", "The sketch takes into account")}</span>
        <div className="takechips">
          <span className="tk"><b>{compass.decisions.length}</b> {tr("besluiten", "decisions")}</span>
          <span className="tk"><b>{compass.questions.length}</b> {tr("open vragen (blijven open)", "open questions (stay open)")}</span>
          <span className="tk"><b>{compass.ideas.length}</b> {tr("ideeën", "ideas")}</span>
          <span className="tk"><b>{basics.filter((b) => b.ok).length}/{basics.length}</b> {tr("basisgegevens", "basic items")}</span>
          <span className="tk"><b>{userTurns}</b> {tr("gespreksbeurten", "conversation turns")}</span>
          {files.length > 0 && <span className="tk"><b>{files.length}</b> {tr("documenten", "documents")}</span>}
          {re && <span className="tk"><b>{chosenCount}</b> {tr("gekozen – blijven staan", "kept – stay as they are")}</span>}
        </div>
        {!re && userTurns === 0 && !filled(ctx.outcomes) && (
          <div className="hint">{I.info}<div>{tr("Je hebt nog weinig verkend. De schets wordt dan algemener – prima als startpunt, maar een paar minuten verkennen levert vaak een schets op die meer van jou is.", "You have not explored much yet. The sketch will then be more general – fine as a starting point, but a few minutes of exploring often gives a sketch that is more your own.")}</div></div>
        )}
      </div>
    </div>
  );

  /* ---------- render ---------- */
  return (
    <div className="fapp">
      <style>{CSS}</style>
      {!srvHost && <link rel="stylesheet" href={GOOGLE_FONTS} />}
      <div ref={topRef} aria-hidden="true" />
      <input ref={sessFileRef} type="file" accept=".json,application/json" style={{ display: "none" }} onChange={onSessionFile} />

      <header className="fhead no-print">
        <div className="fhead-in">
          <div className="fbrand">
            <div className="flogo"><img src={LOGO} alt="Fontys" /></div>
            <div className="ftitles">
              <div className="ftitle">TGO Designcoach</div>
              <div className="fsub">{tr("Jouw sparringpartner voor talentgericht onderwijsontwerp – jij ontwerpt, de coach denkt mee", "Your sparring partner for talent-oriented education design – you design, the coach thinks along")}</div>
            </div>
          </div>
          <div className="flang" role="group" aria-label={tr("Taal", "Language")}>
            <button className={lang === "nl" ? "on" : ""} onClick={() => setLang("nl")} aria-pressed={lang === "nl"}>NL</button>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
          </div>
        </div>
      </header>

      <div className="fwrap">
        <div className="topbar no-print">
          <nav className="stepper" aria-label={tr("Stappen", "Steps")}>
            {stepNames.map((s, i) => (
              <button key={i} className={"step " + (step === i ? "on" : "") + (step > i && canGo(i) ? " done" : "") + (!canGo(i) ? " disabled" : "")}
                onClick={() => { if (canGo(i) && !sketchBusy) setStep(i); }} disabled={!canGo(i) || sketchBusy} aria-current={step === i ? "step" : undefined}>
                <span className="n">{step > i && canGo(i) ? "✓" : i + 1}</span>{s}
              </button>
            ))}
          </nav>
          <div className="sessbar">
            <button className={"schip " + (started ? ai.cls : "")} onClick={() => setShowHelp((v) => !v)} aria-expanded={showHelp} title={srvHost ? tr("Uitleg over de AI-koppeling en opslaan", "About the AI connection and saving") : tr("Uitleg over account, verbinding en opslaan", "About account, connection and saving")}>
              {started ? <span className="d" /> : I.info}{started ? tr(ai.nl, ai.en) : srvHost ? tr("Hulp & opslaan", "Help & saving") : tr("Account & opslaan", "Account & saving")}
            </button>
            {saveInfo && <span className={"schip static " + saveInfo.cls} role="status"><span className="d" />{saveInfo.label}</span>}
            {started && <button className="btn btn-ghost btn-sm" onClick={saveFile} disabled={sketchBusy}>{I.save}{tr("Opslaan", "Save")}</button>}
            <button className="btn btn-ghost btn-sm" onClick={openModal} disabled={busy}>{I.open}{tr("Openen", "Open")}</button>
          </div>
        </div>

        {showHelp && (
          <div className="helpbox no-print" role="note">
            <button className="xbtn hb-close" onClick={() => setShowHelp(false)} aria-label={tr("Sluiten", "Close")}>{"×"}</button>
            <h4>{srvHost ? tr("Zo werken de AI-koppeling en opslaan", "How the AI connection and saving work") : tr("Zo werken account, verbinding en opslaan", "How account, connection and saving work")}</h4>
            {srvHost ? (
            <ul>
              <li>{tr("De coach werkt via de AI-voorziening van Fontys ICT (Claude Sonnet). Je hebt geen eigen Claude-account nodig.", "The coach works through the Fontys ICT AI service (Claude Sonnet). You do not need your own Claude account.")}</li>
              <li>{tr("Voor elk antwoord gaat wat je typt of toevoegt naar de AI. Deel geen persoonsgegevens van studenten of collega’s en geen vertrouwelijke documenten.", "For every answer, what you type or add goes to the AI. Do not share personal data of students or colleagues, or confidential documents.")}</li>
              <li>{tr("Om het budget te bewaken geldt een limiet per persoon. Stel je in korte tijd veel vragen, wacht dan even.", "To protect the budget there is a limit per person. If you ask many questions in a short time, wait a moment.")}</li>
              <li>{tr("De Designcoach bewaart je laatste sessies automatisch in deze browser (alleen op dit apparaat). Klik op ‘Opslaan’ voor een sessiebestand om later of op een ander apparaat verder te gaan.", "The Designcoach keeps your latest sessions automatically in this browser (only on this device). Click ‘Save’ for a session file to continue later or on another device.")}</li>
              <li>{tr("Tip: zet de link naar de Designcoach in je bladwijzers.", "Tip: bookmark the link to the Designcoach.")}</li>
              <li className="contact">{tr("De coach kent de Fontys-kaders en handreikingen voor talentgericht onderwijs (2024–2026), maar jouw OER en toetsbeleid zijn leidend. Vragen over de kaders zelf? Mail Fontys Onderwijs & Onderzoek: ", "The coach knows the Fontys frameworks and guides for talent-oriented education (2024–2026), but your OER and assessment policy are leading. Questions about the frameworks themselves? Email Fontys Onderwijs & Onderzoek: ")}<span className="mail">{CONTACT}</span> <button className="linkbtn" onClick={() => copyText(CONTACT)}>{tr("kopieer adres", "copy address")}</button></li>
            </ul>
            ) : (
            <ul>
              <li>{pubHost ? tr("De coach gebruikt jouw eigen Claude-account. Log in op claude.ai. De eerste keer vraagt Claude of de Designcoach je account mag gebruiken – kies ‘Toestaan’.", "The coach uses your own Claude account. Sign in at claude.ai. The first time, Claude asks whether the Designcoach may use your account – choose ‘Allow’.") : tr("De coach gebruikt jouw eigen Claude-account. Log in op claude.ai – zonder inloggen kan de coach niet meedenken.", "The coach uses your own Claude account. Sign in at claude.ai – without signing in, the coach cannot think along.")}</li>
              <li>{tr("Elke reactie van de coach telt mee voor jouw gebruikslimiet bij Claude. Met een gratis account is die beperkt en wordt hij na een paar uur weer aangevuld.", "Every response from the coach counts towards your Claude usage limit. On a free account this is limited and refills after a few hours.")}</li>
              <li>{pubHost ? tr("Claude bewaart deze sessie niet vanzelf. Klik op ‘Opslaan’ voor een sessiebestand en open dat later via ‘Openen’. De Designcoach bewaart je laatste sessies ook automatisch in deze browser (alleen op dit apparaat).", "Claude does not keep this session by itself. Click ‘Save’ for a session file and open it later via ‘Open’. The Designcoach also keeps your latest sessions automatically in this browser (only on this device).") : tr("Claude bewaart deze sessie niet vanzelf. Klik op ‘Opslaan’ voor een sessiebestand en open dat later via ‘Openen’. In de gepubliceerde versie met een betaald Claude-abonnement bewaart de Designcoach je sessie ook automatisch (alleen voor jou).", "Claude does not keep this session by itself. Click ‘Save’ for a session file and open it later via ‘Open’. In the published version with a paid Claude plan, the Designcoach also saves your session automatically (only for you).")}</li>
              <li>{tr("Tip: zet de link naar de Designcoach in je bladwijzers.", "Tip: bookmark the link to the Designcoach.")}</li>
              <li className="contact">{tr("De coach kent de Fontys-kaders en handreikingen voor talentgericht onderwijs (2024–2026), maar jouw OER en toetsbeleid zijn leidend. Vragen over de kaders zelf? Mail Fontys Onderwijs & Onderzoek: ", "The coach knows the Fontys frameworks and guides for talent-oriented education (2024–2026), but your OER and assessment policy are leading. Questions about the frameworks themselves? Email Fontys Onderwijs & Onderzoek: ")}<span className="mail">{CONTACT}</span> <button className="linkbtn" onClick={() => copyText(CONTACT)}>{tr("kopieer adres", "copy address")}</button></li>
            </ul>
            )}
            {started && <div style={{ marginTop: 8, fontSize: 12.5, color: "var(--mut)" }}>{tr("Status nu: ", "Current status: ")}<b>{tr(ai.nl, ai.en)}</b>{aiStatus !== "ok" && aiStatus !== "unknown" ? " – " + aiErrorText(aiStatus) : ""}</div>}
          </div>
        )}

        {/* ---------------- STEP 0 : START ---------------- */}
        {step === 0 && (
          <div>
            <div className="hero">
              <div className="hero-in">
                <span className="eyebrow">{tr("Sparringpartner · geen invulformulier", "Sparring partner · not a form to fill in")}</span>
                <h2>{tr("Denk je ontwerp door met een sparringpartner", "Think your design through with a sparring partner")}</h2>
                <p>{tr("De Designcoach stelt vragen, daagt je uit, laat mogelijkheden zien en helpt je je eigen ideeën aan te scherpen – met de Fontys-kaders voor talentgericht onderwijs, het vier-kwadrantenmodel en de zes stappen van navigeren door het leerproces als bouwstenen.", "The Designcoach asks questions, challenges you, shows possibilities and helps you sharpen your own ideas – with the Fontys frameworks for talent-oriented education, the four-quadrant model and the six steps of navigating the learning process as building blocks.")}</p>
                <div className="motto">{tr("De Designcoach helpt je nadenken over je ontwerp; hij ontwerpt niet voor je. Jij bent de ontwerper en jij beslist.", "The Designcoach helps you think about your design; it does not design for you. You are the designer and you decide.")}</div>
              </div>
            </div>

            <div className="card" style={{ marginTop: 16 }}>
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Wat kun je verwachten?", "What can you expect?")}</h3>
              <div className="expect" style={{ marginTop: 12 }}>
                <div className="ex do"><h4>{tr("Wat de coach doet", "What the coach does")}</h4><ul>{DOES.map((d, i) => <li key={i}><i>{"✓"}</i>{tr(d.nl, d.en)}</li>)}</ul></div>
                <div className="ex dont"><h4>{tr("Wat de coach níet is", "What the coach is not")}</h4><ul>{DONTS.map((d, i) => <li key={i}><i>{"–"}</i>{tr(d.nl, d.en)}</li>)}</ul></div>
              </div>
              <div className="steps4">
                {HOW.map((h, i) => <div className="s4" key={i}><span className="num">{i + 1}</span><b>{tr(h.nl, h.en)}</b><span>{tr(h.dnl, h.den)}</span></div>)}
              </div>
            </div>

            <div className="card">
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Waar werk je aan?", "What are you working on?")}</h3>
              <div className="choices three">
                <button className={"choice " + (mode === "existing" ? "on" : "")} onClick={() => chooseMode("existing")} aria-pressed={mode === "existing"}>
                  <div className="ic">{I.existing}</div>
                  <h3>{tr("Bestaande EvL verbeteren", "Improve an existing EvL")}</h3>
                  <p>{tr("Kijk kritisch naar je huidige opzet en verken wat sterker kan.", "Take a critical look at your current setup and explore what could be stronger.")}</p>
                </button>
                <button className={"choice " + (mode === "new" ? "on" : "")} onClick={() => chooseMode("new")} aria-pressed={mode === "new"}>
                  <div className="ic">{I.newdoc}</div>
                  <h3>{tr("Nieuwe EvL ontwerpen", "Design a new EvL")}</h3>
                  <p>{tr("Denk vanaf het begin na over leeruitkomsten, blend en ritme.", "Think from the start about learning outcomes, blend and rhythm.")}</p>
                </button>
                <button className={"choice " + (mode === "related" ? "on" : "")} onClick={() => chooseMode("related")} aria-pressed={mode === "related"}>
                  <div className="ic">{I.related}</div>
                  <h3>{tr("Aanverwante ontwerpvraag", "Related design question")}</h3>
                  <p>{tr("Bijvoorbeeld een les of workshop, toetsing, een projectweek of een coachingstraject.", "For example a lesson or workshop, assessment, a project week or a coaching trajectory.")}</p>
                </button>
              </div>
              {mode === "related" && (
                <div className="relbox">
                  <span className="lbl">{tr("Wat voor ontwerpvraag?", "What kind of design question?")}</span>
                  <div className="chips">
                    {REL_TYPES.map((r) => <button key={r.key} className={"chip" + (relType === r.key ? " on" : "")} onClick={() => pickRel(r.key)} aria-pressed={relType === r.key}>{tr(r.nl, r.en)}</button>)}
                  </div>
                  <input className="inp" value={ctx.relDesc} onChange={(e) => setC("relDesc", e.target.value)} placeholder={tr("Beschrijf je vraag in één zin (optioneel)", "Describe your question in one sentence (optional)")} aria-label={tr("Je ontwerpvraag", "Your design question")} />
                </div>
              )}
            </div>

            <div className="card">
              <button className="collapse-h" onClick={() => setShowExtras((v) => !v)} aria-expanded={showExtras}>
                <span>{tr("Neem mee wat je al hebt (optioneel)", "Bring what you already have (optional)")}{files.length || priorNotes.trim() ? " · " + (files.length + (priorNotes.trim() ? 1 : 0)) + " " + tr("toegevoegd", "added") : ""}</span>
                <span className={"caret " + (showExtras ? "up" : "")}>{"▾"}</span>
              </button>
              {showExtras && (
                <div style={{ marginTop: 14 }}>
                  <div className="lbl" style={{ marginBottom: 8 }}>{tr("Documenten als context", "Documents as context")} <span className="opt">(PDF, {tr("afbeelding", "image")}, TXT)</span></div>
                  <div className={"drop " + (hot ? "hot" : "")} tabIndex={0} role="button"
                    onClick={() => fileRef.current && fileRef.current.click()}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (fileRef.current) fileRef.current.click(); } }}
                    onDragOver={(e) => { e.preventDefault(); setHot(true); }} onDragLeave={() => setHot(false)}
                    onDrop={(e) => { e.preventDefault(); setHot(false); addFiles(e.dataTransfer.files); }}>
                    <div className="di">{I.up}</div>
                    <div><b>{tr("Klik of sleep bestanden hierheen", "Click or drag files here")}</b></div>
                    <small>{tr("Bijv. de EvL-beschrijving, leeruitkomsten of studiehandleiding", "E.g. the EvL description, learning outcomes or study guide")}</small>
                  </div>
                  <input ref={fileRef} type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" style={{ display: "none" }} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
                  {fileBusy > 0 && <div className="hint">{I.info}<div>{tr("PDF wordt gelezen…", "Reading the PDF…")}</div></div>}
                  {files.length > 0 && <div className="filelist">{files.map((f, i) => <span key={i} className="filepill">{f.name}<button onClick={() => setFiles((p) => p.filter((_, j) => j !== i))} aria-label={tr("Verwijder ", "Remove ") + f.name}>{"×"}</button></span>)}</div>}
                  <div className="field" style={{ marginTop: 16 }}>
                    <label className="lbl" htmlFor="priornotes">{tr("Aantekeningen uit een eerdere verkenning", "Notes from an earlier exploration")} <span className="opt">({tr("bijv. uit ChatGPT of een teamoverleg", "e.g. from ChatGPT or a team meeting")})</span></label>
                    <textarea id="priornotes" className="ta" value={priorNotes} onChange={(e) => setPriorNotes(e.target.value)} placeholder={tr("Plak hier wat je al hebt uitgezocht of besproken – de coach bouwt daarop voort.", "Paste what you have already explored or discussed – the coach builds on it.")} />
                  </div>
                </div>
              )}
            </div>

            <div className="card">
              <div className="resume-in">
                <div><b>{tr("Verder met een eerdere sessie?", "Continue an earlier session?")}</b><span>{tr("Open je opgeslagen sessiebestand – gesprek, kompas en schets komen terug.", "Open your saved session file – conversation, compass and sketch come back.")}</span></div>
                <button className="btn btn-ghost" onClick={openModal}>{I.open}{tr("Sessie openen", "Open session")}</button>
              </div>
              {recent.length > 0 && (
                <div className="recent">
                  <div className="rl">{storeWhere() === "browser" ? tr("Automatisch bewaard in deze browser", "Saved automatically in this browser") : tr("Automatisch bewaard in Claude", "Saved automatically in Claude")}</div>
                  {recent.map((r) => <div key={r.id} className="ritem"><span>{r.title}</span><small>{r.savedAt ? new Date(r.savedAt).toLocaleString(lang === "nl" ? "nl-NL" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}</small><button className="btn btn-sm btn-ghost" onClick={() => openRecent(r.id)}>{tr("Openen", "Open")}</button></div>)}
                </div>
              )}
            </div>

            <div className="disc">{I.warn}<div><b>{tr("Belangrijk: ", "Important: ")}</b>{srvHost ? tr("Sla je werk tussentijds op met ‘Opslaan’ (bovenaan) – automatisch bewaren gebeurt alleen in deze browser. De coach werkt via de AI-voorziening van Fontys: wat je typt of toevoegt, gaat naar de AI. Deel geen persoonsgegevens van studenten of collega’s en geen vertrouwelijke of auteursrechtelijk beschermde documenten.", "Save your work along the way with ‘Save’ (at the top) – autosave only happens in this browser. The coach works through the Fontys AI service: what you type or add goes to the AI. Do not share personal data of students or colleagues, or confidential or copyrighted documents.") : tr("Claude bewaart deze sessie niet vanzelf – sla je werk tussentijds op met ‘Opslaan’ (bovenaan), dan kun je later verder. De coach werkt via je eigen Claude-account; log in op claude.ai. Deel geen vertrouwelijke, privacygevoelige of auteursrechtelijk beschermde informatie.", "Claude does not keep this session by itself – save your work along the way with ‘Save’ (at the top), so you can continue later. The coach works through your own Claude account; sign in at claude.ai. Do not share confidential, privacy-sensitive or copyrighted information.")}</div></div>

            {error && <div className="err">{error}</div>}
            <div className="rowbtns"><div className="spacer" /><button className="btn btn-primary" disabled={!mode || busy} onClick={startSession}>{started ? tr("Terug naar het gesprek", "Back to the conversation") : tr("Start het gesprek", "Start the conversation")}<Chevron /></button></div>
            {!mode && <div className="needhint">{tr("Kies eerst waar je aan werkt.", "First choose what you are working on.")}</div>}
          </div>
        )}

        {/* ---------------- STEP 1 : EXPLORE ---------------- */}
        {step === 1 && (
          <div>
            <div className="split">
              <div>
                <div className="card">
                  <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Verkennen", "Explore")}</h3>
                  <p className="lead">{tr("Denk hardop. De coach stelt vragen, daagt je uit en denkt mee – jij bepaalt wat je bewaart.", "Think out loud. The coach asks questions, challenges you and thinks along – you decide what to keep.")}</p>
                  <ChatPanel chat={chat} busy={coachBusy} busyLabel={busyLabel} lang={lang} unit={dUnit} onNote={acceptNote} onApply={applyOption} onDismiss={dismissOption} onRetry={retryLast} chatRef={chatRef} canApply={!!design}
                    emptyText={tr("Waar denk je over na? Vertel wat je wilt ontwerpen of verbeteren – ik denk mee.", "What are you thinking about? Tell me what you want to design or improve – I will think along.")} />
                  <div className="lensrow">
                    <span className="lenslbl">{tr("Kies een denkrichting", "Pick a direction")}</span>
                    <div className="chips">{EXPLORE_LENSES.map((l, i) => <button key={i} className="chip" disabled={busy} onClick={() => coachTurn(tr(l.pnl, l.pen), tr(l.nl, l.en), l.topics)}>{tr(l.nl, l.en)}</button>)}</div>
                  </div>
                  <ChatInput lang={lang} value={input} setValue={setInput} onSend={sendInput} disabled={busy} placeholder={tr("Typ je gedachte, vraag of idee…", "Type your thought, question or idea…")} />
                  <div className="hint">{I.info}<div>{tr("Voorstellen van de coach komen pas in je kompas als jíj erop klikt. Je kunt ook zelf besluiten, vragen en ideeën toevoegen.", "Suggestions from the coach only go into your compass when you click them. You can also add decisions, questions and ideas yourself.")}</div></div>
                </div>
              </div>
              <div>
                <CompassPanel lang={lang} compass={compass} onAdd={addItem} onRemove={removeItem} onPromote={promoteItem} onReopen={reopenItem} top={basicsTop} footer={readinessFooter} />
                <BuildingBlocks lang={lang} />
              </div>
            </div>
            <div className="rowbtns">
              <button className="btn btn-ghost" onClick={() => setStep(0)}>{tr("Terug", "Back")}</button>
              <div className="spacer" />
              <button className="btn btn-primary" onClick={() => setStep(design ? 3 : 2)} disabled={busy}>{design ? tr("Naar aanscherpen", "Go to refine") : tr("Naar schetsen", "Go to sketch")}<Chevron /></button>
            </div>
          </div>
        )}

        {/* ---------------- STEP 2 : SKETCH ---------------- */}
        {step === 2 && (
          <div>
            {offline && design && !sketchBusy && <div className="banner">{tr("Offline voorbeeld: de AI-verbinding was niet (volledig) beschikbaar, dus (een deel van) deze schets is lokaal opgebouwd uit de bronwerkvormen – zonder jouw context. Bewerken, kiezen en exporteren werken volledig.", "Offline example: the AI connection was not (fully) available, so (part of) this sketch was built locally from the source work forms – without your context. Editing, keeping and exporting work fully.")}</div>}

            {sketchBusy && (
              <div className="card">
                <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Schets in de maak", "Sketch in progress")}</h3>
                <p className="lead">{tr("De coach zet een eerste versie neer op basis van jouw gesprek, besluiten en basisgegevens. Daarna kies jij wat je houdt.", "The coach drafts a first version based on your conversation, decisions and basic information. Afterwards you choose what to keep.")}</p>
                <div className="prog"><span className="sp" />{progress.label}{progress.total > 1 && <span className="pn">{progress.done}/{progress.total}</span>}</div>
                {design && design.weeks.length > 0 && <div className="weeks" style={{ marginTop: 14 }}>{design.weeks.map((w) => <WeekCard key={w.week} w={w} lang={lang} unit={design.unit} disabled />)}</div>}
              </div>
            )}

            {!sketchBusy && !design && (
              <div className="card">
                <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Eerste schets", "First sketch")}</h3>
                <p className="lead">{tr("Een schets is een startpunt om over na te denken – geen eindproduct. Jouw besluiten gaan mee en open vragen blijven open. Daarna kies jij per onderdeel wat je houdt.", "A sketch is a starting point for thinking – not a final product. Your decisions are included and open questions stay open. Afterwards you choose, part by part, what to keep.")}</p>
                {sketchSettings(false)}
                <div className="rowbtns">
                  <button className="btn btn-ghost" onClick={() => setStep(1)}>{tr("Eerst verder verkennen", "Explore further first")}</button>
                  <div className="spacer" />
                  <button className="btn btn-primary" onClick={() => makeSketch(false)} disabled={busy}>{tr("Maak schets", "Make sketch")}<Chevron /></button>
                </div>
              </div>
            )}

            {!sketchBusy && design && (
              <>
                {(firstLookMsg || lookPending) && (
                  <div className="card lookcard">
                    <div className="look-h"><CoachAvatar /><div><b>{tr("Eerste blik van de coach", "The coach's first look")}</b><span>{tr("Een reactie om over na te denken – geen oordeel.", "A reaction to think about – not a verdict.")}</span></div></div>
                    {!firstLookMsg
                      ? <div className="msg a" style={{ maxWidth: "100%" }}><span className="typing" aria-hidden="true"><i /><i /><i /></span><span className="busyl">{tr("De coach bekijkt je schets…", "The coach is looking at your sketch…")}</span></div>
                      : <div className="look-body"><CoachText text={firstLookMsg.text} /><NoteChips m={firstLookMsg} lang={lang} onNote={acceptNote} /></div>}
                    {firstLookMsg && <div className="rowbtns tight"><button className="btn btn-purple btn-sm" onClick={() => setStep(3)}>{tr("Reageer & scherp aan", "Respond & refine")}<Chevron /></button></div>}
                  </div>
                )}

                <div className="card">
                  <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Blend van je schets", "Blend of your sketch")}</h3>
                  <p className="lead">{tr("De verdeling over Live Synchroon, Virtueel Synchroon, Collaboratief Asynchroon en Zelfsturend Asynchroon leren (Chaeruman et al., 2018). Elk blokje staat voor 5%. De balk beweegt mee met jouw keuzes.", "The distribution across Live Synchronous, Virtual Synchronous, Collaborative Asynchronous and Self-directed Asynchronous learning (Chaeruman et al., 2018). Each block is 5%. The bar moves with your choices.")}</p>
                  {blendBars}
                  {design.balance && <div className="balance"><b>{tr("Voorstel van de coach: ", "Coach's suggestion: ")}</b>{design.balance}</div>}
                  <div style={{ marginTop: 20 }}><div className="qbar-title">{tr("Rollen in het team", "Roles in the team")}</div><RoleBar roles={rolesFromWeeks(design.weeks)} lang={lang} /></div>
                </div>

                <div className="card">
                  <div className="cardhead">
                    <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Ritme per ", "Rhythm per ") + unitName(design.unit, lang, false).toLowerCase()}</h3>
                    {progressEl}
                  </div>
                  <RhythmStrip weeks={design.weeks} count={design.count} unit={design.unit} lang={lang} onJump={jumpTo} />
                </div>

                <div className="card">
                  <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Planning – schets", "Plan – sketch")} <span className="aside">{"·"} {design.count} {unitName(design.unit, lang, true)} {"·"} {tr("geïntegreerd met de zes leerproces-stappen", "integrated with the six learning-process steps")}</span></h3>
                  <div className="hint">{I.info}<div>{tr("Alles is een suggestie tot jij ‘Kies deze’ klikt. Pas aan wat je wilt of bespreek een onderdeel met de coach. Gemarkeerde cellen (", "Everything is a suggestion until you click ‘Keep this’. Edit whatever you like or discuss a part with the coach. Marked cells (")}<span className="openq">Open: …</span>{tr(") zijn keuzes die nog bij jou liggen.", ") are choices that are still yours to make.")}</div></div>
                  <div className="weeks" style={{ marginTop: 14 }}>{weekCards}</div>
                </div>

                <div className="card no-print">
                  <button className="collapse-h" onClick={() => { setResketchOpen((o) => !o); setConfirm(null); }} aria-expanded={resketchOpen}>
                    <span>{tr("Opnieuw schetsen", "Sketch again")}</span><span className={"caret " + (resketchOpen ? "up" : "")}>{"▾"}</span>
                  </button>
                  {resketchOpen && (
                    <div style={{ marginTop: 14 }}>
                      <p className="lead sm">{tr("Een nieuwe schets vervangt alle suggesties. Wat jij hebt gekozen, blijft staan – en je kunt het altijd ongedaan maken.", "A new sketch replaces all suggestions. What you have kept stays as it is – and you can always undo it.")}</p>
                      {sketchSettings(true)}
                      {confirm === "resketch"
                        ? <div className="confirmbox">{tr("Nieuwe schets maken? De suggesties worden vervangen.", "Make a new sketch? The suggestions will be replaced.")}<div className="spacer" /><button className="btn btn-sm btn-primary" onClick={() => makeSketch(true)}>{tr("Ja, schets opnieuw", "Yes, sketch again")}</button><button className="btn btn-sm btn-ghost" onClick={() => setConfirm(null)}>{tr("Annuleren", "Cancel")}</button></div>
                        : <div className="rowbtns tight"><div className="spacer" /><button className="btn btn-purple" disabled={busy} onClick={() => setConfirm("resketch")}>{tr("Maak nieuwe schets", "Make new sketch")}</button></div>}
                    </div>
                  )}
                </div>

                <SourcesCard lang={lang} />

                <div className="rowbtns no-print">
                  <button className="btn btn-ghost" onClick={() => setStep(1)}>{tr("Terug naar verkennen", "Back to explore")}</button>
                  <div className="spacer" />
                  <button className="btn btn-primary" onClick={() => setStep(3)} disabled={busy}>{tr("Aanscherpen", "Refine")}<Chevron /></button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ---------------- STEP 3 : REFINE ---------------- */}
        {step === 3 && design && (
          <div>
            <div className="card">
              <div className="cardhead">
                <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Blend van je schets", "Blend of your sketch")} <span className="aside">{"·"} {tr("beweegt mee met je keuzes", "moves with your choices")}</span></h3>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  {progressEl}
                  <button className="btn btn-ghost btn-sm" onClick={undo} disabled={!history.length || busy}>{I.undo}{tr("Ongedaan maken", "Undo")}</button>
                </div>
              </div>
              {blendBars}
            </div>

            <div className="split">
              <div>
                <div className="card">
                  <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Aanscherpen", "Refine")}</h3>
                  <p className="lead">{tr("Kies een perspectief of stel je eigen vraag. De coach denkt mee en biedt mogelijkheden – jij kiest wat je toepast.", "Pick a perspective or ask your own question. The coach thinks along and offers possibilities – you choose what to apply.")}</p>
                  <div className="lensrow" style={{ marginTop: 0 }}>
                    <span className="lenslbl">{tr("Bekijk je schets vanuit…", "Look at your sketch from…")}</span>
                    {LENS_GROUPS.map((g) => (
                      <div key={g.key} className="lensgrp" role="group" aria-label={tr(g.nl, g.en)}>
                        <span className="lensgl">{tr(g.nl, g.en)}</span>
                        <div className="chips">
                          {REFINE_LENSES.filter((l) => l.grp === g.key).map((l) => <button key={l.nl} className="chip" disabled={busy} onClick={() => coachTurn(tr(l.pnl, l.pen) + LENS_TAIL[lang], tr("Perspectief: ", "Perspective: ") + tr(l.nl, l.en), l.topics)}>{tr(l.nl, l.en)}</button>)}
                          {g.key === "crit" && <button className={"chip" + (weekPicker ? " on" : "")} disabled={busy} onClick={() => setWeekPicker((v) => !v)} aria-expanded={weekPicker}>{tr("Werk één ", "Work out one ") + unitName(design.unit, lang, false).toLowerCase() + tr(" uit", "")}</button>}
                        </div>
                      </div>
                    ))}
                  </div>
                  {weekPicker && (
                    <div className="wkpick">
                      <span className="wl">{tr("Welke?", "Which one?")}</span>
                      {design.weeks.map((w) => <button key={w.week} className="wb" disabled={busy} onClick={() => detailWeek(w.week)}>{w.week}</button>)}
                    </div>
                  )}
                  <ChatPanel chat={chat} busy={coachBusy} busyLabel={busyLabel} lang={lang} unit={design.unit} onNote={acceptNote} onApply={applyOption} onDismiss={dismissOption} onRetry={retryLast} chatRef={chatRef} canApply
                    emptyText={tr("Kies een perspectief hierboven of stel je eigen vraag over je schets.", "Pick a perspective above or ask your own question about your sketch.")} />
                  <ChatInput lang={lang} value={input} setValue={setInput} onSend={sendInput} disabled={busy} placeholder={tr("Stel een vraag of deel een idee over je schets…", "Ask a question or share an idea about your sketch…")} />
                </div>
              </div>
              <div>
                <CompassPanel lang={lang} compass={compass} onAdd={addItem} onRemove={removeItem} onPromote={promoteItem} onReopen={reopenItem} top={basicsTop} footer={null} />
              </div>
            </div>

            <div className="card">
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Actuele schets", "Current sketch")}</h3>
              <div style={{ marginTop: 12 }}><RhythmStrip weeks={design.weeks} count={design.count} unit={design.unit} lang={lang} onJump={jumpTo} /></div>
              <button className="collapse-h" style={{ marginTop: 16 }} onClick={() => setWeeksOpen((o) => !o)} aria-expanded={weeksOpen}>
                <span>{tr("Planning", "Plan")} ({design.count} {unitName(design.unit, lang, true)} {"·"} {chosenCount} {tr("gekozen", "kept")})</span>
                <span className={"caret " + (weeksOpen ? "up" : "")}>{"▾"}</span>
              </button>
              {weeksOpen && <div className="weeks" style={{ marginTop: 12 }}>{weekCards}</div>}
            </div>

            <div className="rowbtns">
              <button className="btn btn-ghost" onClick={() => setStep(2)}>{tr("Terug", "Back")}</button>
              <div className="spacer" />
              <button className="btn btn-primary" onClick={() => setStep(4)} disabled={busy}>{tr("Vastleggen", "Save & share")}<Chevron /></button>
            </div>
          </div>
        )}

        {/* ---------------- STEP 4 : SAVE & SHARE ---------------- */}
        {step === 4 && (
          <div>
            <div className="card">
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Jouw ontwerp – concept", "Your design – draft")}</h3>
              <div className="owner">{tr("Dit concept is van jou. De coach heeft meegedacht; de keuzes en de verantwoordelijkheid liggen bij jou.", "This draft is yours. The coach thought along; the choices and the responsibility are yours.")}</div>
              {basicsLine && <div className="basicsline">{basicsLine}</div>}
              {design && design.summary && <div className="summ">{design.summary}</div>}
              <div className="cap3">
                {[["decisions", tr("Besluiten", "Decisions")], ["questions", tr("Open vragen", "Open questions")], ["ideas", tr("Ideeën", "Ideas")]].map(([k, label]) => (
                  <div key={k} className={"capcol " + k}>
                    <h4>{label} ({compass[k].length})</h4>
                    {compass[k].length ? <ul>{compass[k].map((x) => <li key={x.id}>{x.text}</li>)}</ul> : <div className="none">{tr("Nog niets vastgelegd.", "Nothing recorded yet.")}</div>}
                  </div>
                ))}
              </div>
            </div>

            {design && (
              <div className="card">
                <div className="cardhead">
                  <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Blend & ritme", "Blend & rhythm")}</h3>
                  {progressEl}
                </div>
                {blendBars}
                {design.balance && <div className="balance"><b>{tr("Voorstel van de coach: ", "Coach's suggestion: ")}</b>{design.balance}</div>}
                <div style={{ marginTop: 18 }}><RhythmStrip weeks={design.weeks} count={design.count} unit={design.unit} lang={lang} onJump={(n) => { setStep(2); setTimeout(() => jumpTo(n), 300); }} /></div>
              </div>
            )}

            <div className="card no-print">
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Bewaren & delen", "Save & share")}</h3>
              <div className="bigwarn" style={{ marginTop: 12 }}>{I.warn}<div><b>{srvHost ? tr("Bewaar je werk zelf. ", "Keep your own copy. ") : tr("Claude onthoudt niets vanzelf. ", "Claude does not remember anything by itself. ")}</b>{storeState === "on" ? (storeWhere() === "browser" ? tr("Deze sessie wordt ook automatisch in deze browser bewaard (alleen op dit apparaat). Sla voor de zekerheid ook een sessiebestand op.", "This session is also saved automatically in this browser (only on this device). To be safe, also save a session file.") : tr("Deze sessie wordt ook automatisch in Claude bewaard (alleen voor jou). Sla voor de zekerheid ook een sessiebestand op.", "This session is also saved automatically in Claude (only for you). To be safe, also save a session file.")) : tr("Sla je sessie op als bestand voordat je dit venster sluit – dan kun je later verder waar je was.", "Save your session as a file before you close this window – so you can continue later where you left off.")}</div></div>
              <div className="exp">
                <button className="expbtn" onClick={saveFile}><span className="ei">{I.saveL}</span><b>{tr("Sessiebestand (.json)", "Session file (.json)")}</b><span>{tr("Om later verder te werken: open het via ‘Openen’.", "To continue later: open it via ‘Open’.")}</span></button>
                <button className="expbtn" onClick={exportWord}><span className="ei">{I.doc}</span><b>Word (.docx)</b><span>{tr("Opgemaakt concept, liggend – om te delen met je team.", "Formatted draft, landscape – to share with your team.")}</span></button>
                <button className="expbtn" onClick={() => copyText(buildText())}><span className="ei">{I.copy}</span><b>{tr("Tekst kopiëren", "Copy as text")}</b><span>{tr("Plak in je aantekeningen, Teams of een andere AI-assistent.", "Paste into your notes, Teams or another AI assistant.")}</span></button>
              </div>
              <label className="check"><input type="checkbox" checked={includeChat} onChange={(e) => setIncludeChat(e.target.checked)} />{tr("Gespreksverslag toevoegen aan Word en tekst", "Include the conversation in Word and text")}</label>
              <div><button className="linkbtn" onClick={showSessionText}>{tr("Lukt downloaden niet? Toon de sessietekst om te kopiëren", "Download not working? Show the session text to copy")}</button></div>
            </div>

            <div className="card no-print">
              <h3 className="stitle"><span className="chev"><Chevron /></span>{tr("Afsluitende reflectie", "Closing reflection")}</h3>
              <p className="lead">{tr("Laat de coach terugblikken: wat staat er, wat is nog open, en wat zou een volgende stap kunnen zijn?", "Let the coach look back: what is in place, what is still open, and what could a next step be?")}</p>
              {closingMsg && <div className="summ" style={{ marginBottom: 14, marginTop: 0 }}><CoachText text={closingMsg.text} /><NoteChips m={closingMsg} lang={lang} onNote={acceptNote} /></div>}
              {coachBusy && <div className="prog" style={{ marginBottom: 14 }}><span className="sp" />{busyLabel}</div>}
              <button className="btn btn-purple" disabled={busy} onClick={closingReflection}>{closingMsg ? tr("Nieuwe reflectie", "New reflection") : tr("Vraag om een reflectie", "Ask for a reflection")}</button>
            </div>

            <SourcesCard lang={lang} />

            <div className="card no-print">
              <div className="fbcard">
                <span className="fbi">{I.ext}</span>
                <div className="fbt"><b>{tr("Denk je mee over deze tool?", "Help improve this tool?")}</b><span>{tr("Jouw feedback maakt de Designcoach beter voor alle teams.", "Your feedback makes the Designcoach better for every team.")}</span></div>
                <a className="btn btn-primary" href={FEEDBACK_URL} target="_blank" rel="noreferrer">{tr("Feedback geven", "Give feedback")}{I.ext}</a>
              </div>
            </div>

            {confirm === "reset" && <div className="confirmbox no-print">{tr("Opnieuw beginnen? Niet-opgeslagen werk gaat verloren.", "Start over? Unsaved work will be lost.")}<div className="spacer" /><button className="btn btn-sm btn-primary" onClick={resetAll}>{tr("Ja, opnieuw beginnen", "Yes, start over")}</button><button className="btn btn-sm btn-ghost" onClick={() => setConfirm(null)}>{tr("Annuleren", "Cancel")}</button></div>}
            <div className="rowbtns no-print">
              <button className="btn btn-ghost" onClick={() => setStep(design ? 3 : 1)}>{tr("Terug", "Back")}</button>
              <div className="spacer" />
              <button className="btn btn-purple" onClick={() => setConfirm("reset")}>{tr("Opnieuw beginnen", "Start over")}</button>
            </div>
          </div>
        )}
      </div>

      <div className="footnote no-print">{tr("Fontys TGO Designcoach · versie 3.1 · denkt mee, beslist niet · gebaseerd op de Fontys-kaders en handreikingen voor talentgericht onderwijs (2024–2026), Chaeruman et al. (2018), Yee (2024) en 40 Activerende Online Werkvormen (Fontys Blended, 2021).", "Fontys TGO Designcoach · version 3.1 · thinks along, does not decide · based on the Fontys frameworks and guides for talent-oriented education (2024–2026), Chaeruman et al. (2018), Yee (2024) and 40 Activerende Online Werkvormen (Fontys Blended, 2021).")}</div>

      {modal && (
        <div className="modal-bg" role="dialog" aria-modal="true" aria-label={modal.title} onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
          <div className="modal">
            <div className="modal-h"><b>{modal.title}</b><button className="xbtn" onClick={() => setModal(null)} aria-label={tr("Sluiten", "Close")}>{"×"}</button></div>
            {modal.kind === "open" && (
              <div>
                <p className="lead sm">{tr("Kies het sessiebestand (.json) dat je eerder hebt opgeslagen. Je gaat verder waar je was: gesprek, kompas en schets.", "Choose the session file (.json) you saved earlier. You continue where you left off: conversation, compass and sketch.")}</p>
                <button className="btn btn-primary" onClick={() => sessFileRef.current && sessFileRef.current.click()}>{I.open}{tr("Kies sessiebestand", "Choose session file")}</button>
                {recent.length > 0 && (
                  <div className="recent">
                    <div className="rl">{storeWhere() === "browser" ? tr("Automatisch bewaard in deze browser", "Saved automatically in this browser") : tr("Automatisch bewaard in Claude", "Saved automatically in Claude")}</div>
                    {recent.map((r) => (
                      <div key={r.id} className="ritem">
                        <span>{r.title}</span>
                        <small>{r.savedAt ? new Date(r.savedAt).toLocaleString(lang === "nl" ? "nl-NL" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}</small>
                        <button className="btn btn-sm btn-ghost" onClick={() => openRecent(r.id)}>{tr("Openen", "Open")}</button>
                        <button className="mini" onClick={() => removeRecent(r.id)} aria-label={tr("Verwijderen", "Remove")} title={tr("Verwijderen", "Remove")}>{"×"}</button>
                      </div>
                    ))}
                  </div>
                )}
                <details className="pastebox">
                  <summary>{tr("Of plak de sessietekst", "Or paste the session text")}</summary>
                  <textarea className="ta mono" value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder={'{"app":"tgo-designcoach", …}'} style={{ marginTop: 8 }} aria-label={tr("Sessietekst", "Session text")} />
                  <div className="rowbtns tight"><div className="spacer" /><button className="btn btn-sm btn-purple" disabled={!pasteText.trim()} onClick={openPasted}>{tr("Openen", "Open")}</button></div>
                </details>
                {started && <div className="hint">{I.info}<div>{tr("Let op: de huidige sessie wordt vervangen. Sla die eerst op als je hem wilt houden.", "Note: the current session will be replaced. Save it first if you want to keep it.")}</div></div>}
                {error && <div className="err">{error}</div>}
              </div>
            )}
            {modal.kind === "copy" && (
              <div>
                {modal.note && <p className="lead sm">{modal.note}</p>}
                <textarea className="ta mono" readOnly value={modal.text} onFocus={(e) => e.target.select()} aria-label={modal.title} />
                <div className="rowbtns tight"><div className="spacer" /><button className="btn btn-sm btn-purple" onClick={() => copyText(modal.text)}>{tr("Kopiëren", "Copy")}</button></div>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && <div className="toast no-print" role="status">{toast}</div>}
    </div>
  );
}

export default TGODesigncoach;
