/* Choche's Wrapped: the slides. Edit the words, add or remove slides, then push to GitHub.
   Every slide has a "type":
     cover : title, sub, hint
     big   : kicker (small line on top), number, unit, text, list (optional lines), icon, theme
     list  : title, items [{ main, sub }], icon, theme
     end   : title, text, sign, icon, theme
   icon  can be: star heart bell tree gift cane sock snowman paw note holly flake
   theme can be: lined green yellow red kraft
   big and list slides can also have  more: { label, title, items: ["..."] }  for a drop-down list.
   any slide can have  audio: "file.mp3"  (put the file in this folder); it plays when the slide shows and fades out when you leave.
   list slides can have  compact: true  to use smaller text.
   To add a moment of your own, copy one { main: "...", sub: "..." } line inside a list and change the words. */
var WRAPPED_YEAR = 2026;

var SLIDES = [
  { type: "cover", title: "Choche's Wrapped", sub: "Our " + WRAPPED_YEAR, hint: "Tap to start", icon: "star", theme: "red" },

  { type: "big", kicker: "This year we went on", number: "15", unit: "dates",
    text: "I don't know kung ano ba definition ng date e, pero binilang ko yung mga kumain tayo sa labas, where nag-plan tayo at nag-isip kung saan pupuntaaa. Excluded yung iba na kita natin (like swimming, bday celeb), kasi iba yun XD. Tell me if may na-forget ako!",
    more: { label: "See the list of dates", title: "The dates", items: [
      "Field Trip",
      "Double-date with Aldrin and Iya",
      "1st Actual Date - Mario Movie",
      "After your enrollment at BSU",
      "Quick date sa McDo",
      "Spider-man BND (FAILED)",
      "Spider-man BND (SUCCESS)",
      "Buying your School supplies",
      "My solo byahe to Bats",
      "1st date as BF and GF",
      "MY BIRTHDAY",
      "After school (U brought Lei's cookies)",
      "Date after our monthsary (Nov 24)",
      "Before your finals",
      "Avengers DOOMSDAY"
    ] },
    icon: "heart", theme: "yellow" },

  { type: "big", kicker: "Together we watched", number: "30", unit: "movies",
    text: "Not exactly sure if it's right, but I hope my calculation and memories are correct! Kasama dito yung online hehehe.",
    more: { label: "See the movies", title: "Movies we watched", items: [
      "Super Mario Galaxy",
      "BND (Spider-Man: Brand New Day)",
      "Doom (Avengers: Doomsday)",
      "Captain America",
      "ITSV (Spider-Man: Into the Spider-Verse)",
      "ATSV (Spider-Man: Across the Spider-Verse)",
      "Iron Man",
      "Iron Man 2",
      "Hulk",
      "Captain Marvel",
      "Thor",
      "The Avengers",
      "Iron Man 3",
      "Thor: The Dark World",
      "Captain America: The Winter Soldier",
      "Guardians of the Galaxy Vol. 1",
      "Avengers: Age of Ultron",
      "Spider-Man: Homecoming",
      "Spider-Man: Far From Home",
      "Spider-Man: No Way Home",
      "Spider-Man (1)",
      "Spider-Man 2",
      "The Amazing Spider-Man",
      "The Amazing Spider-Man 2",
      "Thor: Ragnarok",
      "Avengers: Infinity War",
      "Harry Potter 7 (Deathly Hallows, Part 1)",
      "Harry Potter 8 (Deathly Hallows, Part 2)",
      "Harry Potter 5 (Order of the Phoenix)",
      "Harry Potter 6 (Half-Blood Prince)"
    ] },
    icon: "gift", theme: "lined" },

  { type: "big", kicker: "I went to Batangas for you", number: "5", unit: "times",
    text: "And most of them, you definitely got pissed kasi naligaw ako or may stupid actions na ginawa ko (HUHU sorry ulit T-T).",
    more: { label: "See the trips", title: "My trips to Batangas", items: [
      "Your enrollment",
      "Your vaccination",
      "Your birthday",
      "Your 2nd vaccination - 1st date as BF and GF",
      "Swimming with your fam"
    ] },
    icon: "paw", theme: "red" },

  { type: "list", title: "Our firsts", compact: true,
    items: [
      { main: "First date", sub: "April 12, 2026, Mario Galaxy movie" },
      { main: "First holding hands", sub: "January 29, 2026, field trip bus" },
      { main: "First \"I love you\"", sub: "April 15, 2026" },
      { main: "First gift", sub: "Me, Feb 7: sunflower, chocolates, Nyota. You, Feb 13: sweater, Spider-Man figurine, torch" },
      { main: "First kiss", sub: "October 25, 2026, at Lei's house" }
    ], icon: "gift", theme: "lined" },

  { type: "list", title: "Our theme song",
    items: [
      { main: "Fade Into You, Mazzy Star" }
    ], audio: "fade-into-you.mp3", icon: "note", theme: "green" },

  { type: "list", title: "And the Clingiest Couple Award goes to",
    items: [
      { main: "CHOCHE", sub: "For sure tayo yun, di natin kaya wala physical touch e" }
    ], icon: "heart", theme: "yellow" },

  { type: "end", title: "Here's to " + (WRAPPED_YEAR + 1), text: "More dates, more movies, and more of your smile.", sign: "Merry Christmas, my Cheanellieee, mahal na mahal kitaaaa", icon: "tree", theme: "red" }
];
