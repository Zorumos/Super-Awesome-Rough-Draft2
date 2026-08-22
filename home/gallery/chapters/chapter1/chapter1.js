/* ALL STICKERS — each used once */
const stickerList = [
  "media/sticker1.png", // Page 2 - Chapter Intro
  "media/sticker2.webp", // Page 3 - First Hangout
  "media/sticker3.png", // Page 4 - The Mall
  "media/sticker4.png", // Page 5 - Picnic
  "media/sticker5.png", // Page 6 - Movies & Food
  "media/sticker6.gif", // Page 7 - Moment I'll Never Forget
  "media/sticker7.png", // Page 8 - First Date
  "media/sticker8.png", // Page 9 - Promotion
];

/* Sticker positions — SAFE, NON‑OVERLAPPING */
const stickerPositions = [
  { top: "40px", left: "40px" }, // Page 2 - Chapter Intro
  { top: "40px", right: "40px" }, // Page 3 - First Hangout
  { bottom: "60px", left: "40px" }, // Page 4 - The Mall (lower so no text overlap)
  { top: "40px", left: "40px" }, // Page 5 - Picnic (top-left as requested)
  { bottom: "40px", right: "40px" }, // Page 6 - Movies & Food
  { bottom: "40px", right: "40px" }, // Page 7 - Moment I'll Never Forget (moved here)
  { bottom: "40px", left: "40px" }, // Page 8 - First Date
  { bottom: "120px", left: "60px" }, // Page 9 - Promotion (bottom-left as requested)
];

function renderSticker(pageIndex) {
  // No stickers on Cover (0) or TOC (1)
  if (pageIndex === 0 || pageIndex === 1) return "";

  const sticker = stickerList[pageIndex - 2]; // shift because pages start at 2
  if (!sticker) return "";

  const pos = stickerPositions[pageIndex - 2];
  return `<img src="${sticker}" class="sticker" style="${Object.entries(pos)
    .map(([k, v]) => `${k}:${v}`)
    .join(";")}">`;
}

const pages = [
  /* PAGE 0 — COVER PAGE */
  {
    cover: true,
    image: "media/chapter1_Cover.png",
  },

  /* PAGE 1 — TABLE OF CONTENTS */
  {
    toc: true,
    image: "media/Table_Of_Contents_.png",
  },

  /* PAGE 2 — CHAPTER INTRO */
  {
    title: "Chapter 1",
    subtitle: "Our beginning — the story of us.",
    text: `
      The moment everything started, was on your instagram post, 'Coal for Christmas'.
      I meant it as a funny joke to comment on your post but then I thought you actually
      got mad at me :C.... ANYWAYS it was nice texting you again.
    `,
    images: [],
    firstPage: true,
  },

  {
    title: "Our First Hangout",
    text: `
      The moment I knew I wanted more time with you. CHEESY WHATEVER, we
      played card games, got drinks, and talked but mostly played cards, and
      then you hated me but yk :c
    `,
    images: [],
  },

  {
    title: "The Mall",
    text: `
      This was such an interesting day. We walked around, looked at random stuff,
      made jokes, and you kept bullying me (as usual). We didnt really do much this day BUT OHHH WE DID GET FOOD FIRST and
      we talked for a good bit. then you told me you had to leave early...... sad......
    `,
    images: [],
  },

  {
    title: "Our Picnic",
    text: `
      Ahhhhh our picnic, this was actually realy fun and I enjoyed the time
      we spent together here, We made clay thingies and my beautiful art,
      and uhmmm your chicken art or whatever, then some random people walked
      by and said we looked cute together and I said 'thank you' and you
      were like, what the heck why you say thank you, then i got sad.
      ANyways, this was also the day we got chiptole, and after I confessed
      that I liked you. And we hugged and yahhhhh then we had a couple of
      talks but uhmm... THATS FOR LATER.
    `,
    images: ["media/picnic.JPG", "media/picnic2.png"],
  },

  {
    title: "Movies & Food",
    text: `
      Ooohh super fun day, we watched 'Obesseion' very interesting first
      movie for both of us, I remember when you were like 'I can see why
      this is 18+' cause holy gore and uhmmmm Nikki kinda a stalker lowkey
      wtf. Anyways later we got food at Alley 51 we got the good eats and
      then yah.
    `,
    images: ["media/movies.PNG", "media/movies2.jpg"],
  },

  {
    title: "A Moment I'll Never Forget",
    text: `
      ahem, this was the night where we had our first argument where
      basicaly you told me everything that you felt was going on and how
      things werent going the way they should be going, I took some time to
      think about it and wanted to change for you, because I care about you
      and should have done these things sooner. We talked again and things
      have hopefully been going well after???.
    `,
    images: [],
  },

  {
    title: "Our First Date",
    text: `
      YESSSSSSS!!!! SHE SAID YESS!!!!! ahemmm sorry got excited. This was
      our first date and hopefully many more to come, we first went to Doans
      where we both got com thuc nung right right right or com tam MAN
      VIETNAMESE IS HARD RAHHHHHH. anyways food was pretty good ngl, then
      after you saw the flowers I made you, hopefully you liked it, cause
      fun fact I didnt know you disliked sunflowers ahahahahahaha....... :c
      jk i didnt know and this is a fun learning opportunity for me. You
      also were given 1 chicken per stop we did and I completely forgot all
      their names except, riley and honey i think. We also went to a thrift
      place, kohls, the micro center, and the mall where we took the photo
      you see now. SUPER FUNN DAY
    `,
    images: ["media/date.jpg", "media/thrifting.JPG"],
  },

  {
    title: "Your Promotion",
    text: `
      I was so proud of you this day. Never thought I would see you promote
      tbh, but after seeing you do all the hard work for registration
      committee and even being HEAD OF IT crazyyyyyy, I was really proud of
      all the hard work you put in. Despite you hating it supposedly, I
      think you had some sort of fun with your creative mind making these
      supa cool nametags. I honeslty liked them a lot and thought it was
      something completely different. And that different makes it really
      cool I feel like. Anyways I see all the hard work you put in and that
      inspires me to do the same, Imma be higher rank than you soon enough.
    `,
    images: ["media/promotion.JPG"],
  },

  {
    title: "Three Songs That Remind Me of You",
    text: "",
    songs: true,
  },
];

let currentPage = 0;

function renderPage() {
  const page = pages[currentPage];
  const pageDiv = document.getElementById("page");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  /* COVER PAGE */
  if (page.cover) {
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";

    pageDiv.innerHTML = `
      <img src="${page.image}" class="cover-img" />

      <div class="cover-buttons">
        <a class="cover-btn" id="openBtn">Open?</a>
        <a href="../../gallery.html" class="cover-btn">Back to Gallery</a>
      </div>
    `;

    document.getElementById("openBtn").onclick = () => {
      currentPage = 1;
      renderPage();
    };

    return;
  }

  /* TABLE OF CONTENTS PAGE */
  if (page.toc) {
    prevBtn.style.display = "inline-block";
    nextBtn.style.display = "inline-block";

    pageDiv.innerHTML = `
      <img src="${page.image}" class="toc-img" />

      <div class="toc-buttons">
        <a href="../../gallery.html" class="toc-btn">Back to Gallery</a>
      </div>
    `;

    return;
  }

  /* NORMAL PAGES */
  let html = `
    <h1>${page.title}</h1>
    ${page.subtitle ? `<p><i>${page.subtitle}</i></p>` : ""}
    ${page.text ? `<p>${page.text}</p>` : ""}
  `;

  if (page.images && page.images.length > 0) {
    html += `<div class="image-strip">`;
    page.images.forEach((src) => {
      html += `<img src="${src}" alt="">`;
    });
    html += `</div>`;
  }

  if (page.songs) {
    html += `
      <div class="music-row">
        <div class="spotify-card">
          <p class="disc-title">Song 1</p>
          <iframe src="https://open.spotify.com/embed/track/31VNCmwspR7nVJ6kruUuJt"
            width="100%" height="480"></iframe>
        </div>
        <div class="spotify-card">
          <p class="disc-title">Song 2</p>
          <iframe src="https://open.spotify.com/embed/track/2j32Q0EtMeEYhRfqVOlprO"
            width="100%" height="480"></iframe>
        </div>
        <div class="spotify-card">
          <p class="disc-title">Song 3</p>
          <iframe src="https://open.spotify.com/embed/track/29nNdiWubkjhujeV4ZImV9"
            width="100%" height="480"></iframe>
        </div>
      </div>
    `;
  }

  /* FIRST PAGE BACK BUTTON */
  if (page.firstPage) {
    html += `
      <a href="../../gallery.html" class="gallery-link">
        ← Back to Gallery
      </a>
    `;
    prevBtn.style.display = "inline-block";
  }

  /* SONGS PAGE REMOVES NEXT BUTTON */
  if (page.songs) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "inline-block";
  }

  html += renderSticker(currentPage);

  pageDiv.innerHTML = html;
}

document.getElementById("nextBtn").onclick = () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    renderPage();
  }
};

document.getElementById("prevBtn").onclick = () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage();
  }
};

renderPage();
